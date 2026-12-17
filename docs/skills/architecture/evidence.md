# /architecture evidence

Writes a release's evidence record, the record the [Release Evidence Standard](../../../standards/standard-release-evidence.md) shapes: the release, then each catalogued control `C-NNN` of the pages it releases, with its evidence or `none yet`.

It reads the pages and writes only the record. A pipeline calls it at release time, with the pages it releases and what its own steps found. It needs Python 3.11 or later and no bindings.

## Run it

```bash
python <skills>/architecture/bin/evidence.py --release 1.4.0 --evidence-file found.json --out evidence.yaml SBB-004/index.md SA-101/index.md
```

| Option | Does |
|---|---|
| `--release` | Names the release the record belongs to. Required |
| `--evidence C-NNN=ID` | Gives the evidence a pipeline step found for one control. Repeat for more |
| `--evidence-file` | A JSON object of control id to evidence id, as a pipeline step writes it |
| `--register` | A register's `controls.csv`, such as the foundation's; every control in the record must be in it |
| `--out` | Writes the record to a file instead of standard output |
| `--require-evidence` | Exits 3 when a control is left at `none yet`, for a pipeline that should stop on a gap |
| `--json` | Prints the record with the notes, errors, gaps and the pages that named each control |

## What it reads

Each page's Controls and Guardrails table. The pipeline's evidence for a control wins over the page's Evidence cell, and a control with neither is `none yet`, a named gap. A control named on two pages is one entry. A local control id such as `C-01` is left out with a note, because the record cites only catalogued controls. An ABB or an architecture pattern has no Evidence column, so it adds no entry.

It never adds a control the pages do not name: evidence for such a control is an error, and the command exits 1.
