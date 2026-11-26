# Narrazione italiana e inglese

Ogni traccia usa il copione italiano della scena. La voce accompagna l’interpretazione del caso, dei dati e delle decisioni nel loro ordine didattico. Per i pacchetti precedenti il generatore usa ancora spiegazione ed esempio. La voce sintetica è **Paola medium** del progetto Piper. Il modello produce audio mono a 22 050 Hz. La distribuzione usa MP3 a 48 kbit/s. La scheda di Paola identifica il dataset di addestramento OHF-Voice con licenza CC0 e indica come base di fine-tuning il modello Hi-Fi TTS reader 92, voce di Cori Samuel. [Scheda del modello](https://huggingface.co/rhasspy/piper-voices/blob/main/it/it_IT/paola/medium/MODEL_CARD) · [Dataset OHF-Voice](https://github.com/OHF-Voice/voice-datasets) · [Piper](https://github.com/OHF-Voice/piper1-gpl)

Il modello di base della voce italiana utilizza *Hi-Fi Multi-Speaker English TTS Dataset*, di Evelina Bakhturina, Vitaly Lavrukhin, Boris Ginsburg e Yang Zhang (2021), con la voce di Cori Samuel, reader 92. Gli MP3 distribuiti contengono la sintesi dei copioni del corso. [Hi-Fi TTS, OpenSLR 109](https://www.openslr.org/109/) · [Licenza del dataset CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Per rigenerare l’audio, installare FFmpeg con libmp3lame e Piper in un ambiente Python dedicato. La versione usata è `piper-tts==1.8.0`. Scaricare [il modello ONNX](https://huggingface.co/rhasspy/piper-voices/resolve/main/it/it_IT/paola/medium/it_IT-paola-medium.onnx) e [la sua configurazione](https://huggingface.co/rhasspy/piper-voices/resolve/main/it/it_IT/paola/medium/it_IT-paola-medium.onnx.json) nella stessa directory. I file qui utilizzati hanno gli SHA-256 seguenti.

| File | SHA-256 |
| --- | --- |
| it_IT-paola-medium.onnx | f9b8658aa8c01f8280aa88488f6e7643a639b6225a81514c40440a01f6364a20 |
| it_IT-paola-medium.onnx.json | 10e46e8534dd2d4051f1534ba6542f189f854454acea44a6d45ff464a83260fa |

Lo script `generate_audio.py` accetta un file o più file di contenuto. Ogni traccia finita sostituisce atomicamente la versione precedente in `dist/audio`. Per riprendere una generazione interrotta sugli stessi contenuti usare `--skip-existing`. Dopo un cambio del testo, rigenerare senza questa opzione.

Dalla directory del progetto, con l’ambiente attivo e il modello nella directory corrente, eseguire:

```sh
python generate_audio.py --model it_IT-paola-medium.onnx dist/data-science.json
```

Per una nuova materia, passare un altro JSON con una chiave `lessons` e una directory `--out` dedicata. Il nome di ogni file include l’identificativo del blocco e gli indici di sezione e slide, entrambi a partire da zero.


## Narrazione inglese

Le schede inglesi usano la voce sintetica statunitense **Lessac medium** di Piper, mono a 22 050 Hz, e i copioni di `dist/data-science-en.json`. I due file del modello devono avere lo stesso nome base, con suffissi `.onnx` e `.onnx.json`. La scheda del modello identifica il corpus Lessac Blizzard 2013. Piper segnala restrizioni per gli impieghi commerciali della sintesi basata su Lessac. [Provenienza delle voci Piper](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md) · [Licenza del corpus](https://www.cstr.ed.ac.uk/projects/blizzard/2013/lessac_blizzard2013/license.html). [Scheda di Lessac](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/lessac/medium/MODEL_CARD) · [File del modello e configurazione](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/lessac/medium)

| File | SHA-256 |
| --- | --- |
| en_US-lessac-medium.onnx | 5efe09e69902187827af646e1a6e9d269dee769f9877d17b16b1b46eeaaf019f |
| en_US-lessac-medium.onnx.json | efe19c417bed055f2d69908248c6ba650fa135bc868b0e6abb3da181dab690a0 |

```sh
python generate_audio.py --language en --model en_US-lessac-medium.onnx --out dist/audio-en dist/data-science-en.json
```
