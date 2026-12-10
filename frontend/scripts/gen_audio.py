"""Record every phrase in speech-texts.json with a neural French voice.

    python3 -m venv scripts/.venv && scripts/.venv/bin/pip install edge-tts
    node scripts/collect-speech.mjs
    scripts/.venv/bin/python scripts/gen_audio.py [--voice fr-FR-YvetteNeural] [--jobs 8]

Writes public/audio/<k[:2]>/<k>.mp3 (Vite copies public/ into the build).
Clips that already exist are skipped, so re-running after adding content only
records the new phrases. --prune deletes clips no longer referenced.
"""

import argparse
import asyncio
import json
import shutil
import subprocess
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
TEXTS = ROOT / "scripts" / "speech-texts.json"
OUT = ROOT / "public" / "audio"


def clip_path(key: str) -> Path:
    return OUT / key[:2] / f"{key}.mp3"


FFMPEG = shutil.which("ffmpeg")


async def shrink(src: Path, dest: Path) -> None:
    """Re-encode to 32 kbps mono (speech stays clear, files ~40% smaller)."""
    if not FFMPEG:
        src.replace(dest)
        return
    out = dest.with_suffix(".tmp.mp3")
    proc = await asyncio.create_subprocess_exec(
        FFMPEG, "-loglevel", "error", "-y", "-i", str(src), "-ac", "1", "-b:a", "32k", str(out),
        stdout=subprocess.DEVNULL,
    )
    if await proc.wait() == 0:
        out.replace(dest)
        src.unlink()
    else:
        out.unlink(missing_ok=True)
        src.replace(dest)


async def record(key: str, text: str, voice: str, rate: str, sem: asyncio.Semaphore) -> bool:
    dest = clip_path(key)
    async with sem:
        for attempt in range(4):
            try:
                dest.parent.mkdir(parents=True, exist_ok=True)
                tmp = dest.with_suffix(".part")
                await edge_tts.Communicate(text, voice, rate=rate).save(str(tmp))
                if tmp.stat().st_size < 500:
                    raise RuntimeError("empty audio")
                await shrink(tmp, dest)
                return True
            except Exception as e:  # network hiccups / throttling: back off and retry
                if attempt == 3:
                    print(f"\n  ✗ {key} {text!r}: {e}", file=sys.stderr)
                    return False
                await asyncio.sleep(2 * (attempt + 1))
    return False


async def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", default="fr-FR-YvetteNeural")
    ap.add_argument("--male-voice", default="fr-FR-YvesNeural", help="for entries marked voice: m")
    ap.add_argument("--rate", default="-5%", help="edge-tts rate, e.g. -10%%")
    ap.add_argument("--jobs", type=int, default=8)
    ap.add_argument("--limit", type=int, default=0, help="only record N clips (for a trial run)")
    ap.add_argument("--prune", action="store_true")
    args = ap.parse_args()

    # Values are a phrase (default voice) or {"text": ..., "voice": "m"}.
    texts: dict = json.loads(TEXTS.read_text())
    voices = {"f": args.voice, "m": args.male_voice}
    todo = [
        (k, t, args.voice) if isinstance(t, str) else (k, t["text"], voices[t.get("voice", "f")])
        for k, t in texts.items()
        if not clip_path(k).exists()
    ]
    print(f"{len(texts)} phrases, {len(texts) - len(todo)} already recorded, {len(todo)} to record")
    if args.limit:
        todo = todo[: args.limit]

    sem = asyncio.Semaphore(args.jobs)
    done = failed = 0
    tasks = [asyncio.create_task(record(k, t, v, args.rate, sem)) for k, t, v in todo]
    for fut in asyncio.as_completed(tasks):
        if await fut:
            done += 1
        else:
            failed += 1
        if (done + failed) % 100 == 0 or done + failed == len(todo):
            print(f"  {done + failed}/{len(todo)} ({failed} failed)", flush=True)

    if args.prune:
        keep = set(texts)
        removed = 0
        for f in OUT.glob("*/*.mp3"):
            if f.stem not in keep:
                f.unlink()
                removed += 1
        print(f"pruned {removed} unused clips")


if __name__ == "__main__":
    asyncio.run(main())
