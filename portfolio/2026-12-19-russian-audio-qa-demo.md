# Russian audio QA — synthetic format demonstration

**Status:** fictional, AI-assisted training sample. No real recording was supplied or assessed. This is a format example only, not paid client work or proof of prior transcription employment.

## Synthetic source utterance

Speaker A: «Ну, я э-э завтра отправлю файл».

Speaker B begins before Speaker A finishes: «Хорошо».

The wording and timestamps below are invented solely to demonstrate how a QA note can preserve disfluencies and overlap.

## Word-level annotation example

| Start | End | Speaker | Verbatim text | QA note |
|---:|---:|---|---|---|
| 0.20 | 0.42 | A | Ну, | Keep the discourse marker. |
| 0.42 | 0.58 | A | я | Do not merge with the next word. |
| 0.58 | 0.84 | A | э-э | Preserve the hesitation; do not delete it as “noise”. |
| 0.84 | 1.24 | A | завтра | Word-level boundary. |
| 1.24 | 1.63 | A | отправлю | Word-level boundary. |
| 1.63 | 1.96 | A | файл. | Speaker B overlaps from 1.78 s. |
| 1.78 | 2.16 | B | Хорошо. | Overlap with A from 1.78–1.96 s. |

## JSON-shaped example

```json
[
  {"start":0.20,"end":0.42,"speaker_id":"A","text":"Ну,"},
  {"start":0.42,"end":0.58,"speaker_id":"A","text":"я"},
  {"start":0.58,"end":0.84,"speaker_id":"A","text":"э-э"},
  {"start":0.84,"end":1.24,"speaker_id":"A","text":"завтра"},
  {"start":1.24,"end":1.63,"speaker_id":"A","text":"отправлю"},
  {"start":1.63,"end":1.96,"speaker_id":"A","text":"файл."},
  {"start":1.78,"end":2.16,"speaker_id":"B","text":"Хорошо."}
]
```

## QA checklist

1. **Verbatim fidelity:** retain fillers, repetitions, false starts and unfinished words when the project asks for strict verbatim.
2. **Speaker attribution:** keep speaker IDs stable; do not assign an overlapping word to the wrong speaker.
3. **Timing:** check word starts and ends against the actual audio, not against sentence rhythm or punctuation.
4. **Overlap:** allow overlapping timestamps where two speakers talk at once; do not force a false sequential order.
5. **Audio quality:** separately flag clipping, low gain, channel bleed, background noise and unintelligible spans.
6. **Uncertainty:** mark unclear audio using the client's exact convention; never guess names, numbers or email addresses.
7. **Privacy:** do not copy private audio, transcripts, names or contact details into a public portfolio.

## Scope limitation

A real task requires the supplied audio, annotation rules, timestamp tolerance, speaker-ID schema, delivery format and a paid qualification/calibration task. This synthetic example cannot establish real audio-QA accuracy.
