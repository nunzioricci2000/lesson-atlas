"""Generate English or Italian slide narration from JSON lesson arrays, using Piper and FFmpeg."""
import argparse
from concurrent.futures import ProcessPoolExecutor
from io import BytesIO
import json
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory
import wave

import onnxruntime as ort
from piper.config import PiperConfig
from piper.voice import PiperVoice


def load_voice(model):
    global voice
    options = ort.SessionOptions()
    options.intra_op_num_threads = 1
    options.inter_op_num_threads = 1
    model_config = json.loads(Path(str(model) + ".json").read_text())
    voice = PiperVoice(
        session=ort.InferenceSession(str(model), options, providers=["CPUExecutionProvider"]),
        config=PiperConfig.from_dict(model_config),
    )


def render(job):
    destination, text = job
    recording = BytesIO()
    with wave.open(recording, "wb") as stream:
        voice.synthesize_wav(text, stream)
    with TemporaryDirectory(dir=destination.parent) as temp_dir:
        encoded = Path(temp_dir) / "recording.mp3"
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", "pipe:0", "-threads", "1",
             "-c:a", "libmp3lame", "-b:a", "48k", "-f", "mp3", str(encoded)],
            input=recording.getvalue(), check=True,
        )
        encoded.replace(destination)
    return destination.name


def speech(slide, language):
    joiner = " For example. " if language == "en" else " Per esempio. "
    text = slide.get("scene", {}).get("narration") or (slide["body"] + joiner + slide["example"])
    words = {"→": " porta a ", "×": " per ", "≥": " maggiore o uguale a ",
             "≤": " minore o uguale a ", "€": " euro ", "OLTP": "o elle ti pi",
             "ETL": "e ti elle", "DBMS": "di bi emme esse", "SQL": "esse cu elle"}
    if language == "en":
        words = {"→": " leads to ", "×": " times ", "≥": " at least ", "≤": " at most ",
                 "€": " euros ", "OLTP": "O L T P", "OLAP": "O LAP", "ETL": "E T L",
                 "DBMS": "D B M S", "SQL": "sequel", "DBSCAN": "D B scan", "WAL": "wall"}
    for symbol, replacement in words.items():
        text = text.replace(symbol, replacement)
    return text


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model", required=True, type=Path)
    parser.add_argument("--out", type=Path, help="Defaults to dist/audio for Italian or dist/audio-en for English.")
    parser.add_argument("--language", choices=("it", "en"), default="it")
    parser.add_argument("--workers", type=int, default=3)
    parser.add_argument("--skip-existing", action="store_true", help="Resume an interrupted render of unchanged lessons.")
    parser.add_argument("files", nargs="+", type=Path)
    args = parser.parse_args()
    if args.out is None:
        folder = "audio-en" if args.language == "en" else "audio"
        args.out = Path(__file__).resolve().parent / "dist" / folder
    jobs = {}
    for path in args.files:
        data = json.loads(path.read_text(encoding="utf-8"))
        if isinstance(data, dict):
            data = data["lessons"]
        for lesson in data:
            if not re.fullmatch(r"[\w-]+", lesson["id"]):
                raise ValueError(f"Invalid lesson id: {lesson['id']}")
            for i, section in enumerate(lesson["sections"]):
                for j, slide in enumerate(section["slides"]):
                    dst = args.out / f"{lesson['id']}-{i}-{j}.mp3"
                    if dst in jobs:
                        raise ValueError(f"Duplicate slide: {dst}")
                    jobs[dst] = speech(slide, args.language)
    args.out.mkdir(parents=True, exist_ok=True)
    pending = [(dst, text) for dst, text in jobs.items() if not (args.skip_existing and dst.is_file())]
    with ProcessPoolExecutor(max_workers=args.workers, initializer=load_voice, initargs=(args.model,)) as pool:
        for i, name in enumerate(pool.map(render, pending), 1):
            print(f"{i}/{len(pending)} {name}", flush=True)
