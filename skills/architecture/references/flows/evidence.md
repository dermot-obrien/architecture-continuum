# Evidence

A release shows the evidence for the design-stage controls of what it releases, as the [Release Evidence Standard](../standards/standard-release-evidence.md) says. This command writes that release's evidence record. A pipeline calls it at release time with the pages it releases and the evidence its own steps found. It reads the pages and writes only the record.

## Write the record

```bash
python <skills>/architecture/bin/evidence.py --release 1.4.0 path/to/SBB-004/index.md path/to/SA-101/index.md
python <skills>/architecture/bin/evidence.py --release 1.4.0 --evidence C-055=TEST-12 --out evidence.yaml path/to/SBB-004/index.md
python <skills>/architecture/bin/evidence.py --release 1.4.0 --evidence-file found.json --register examples/foundation/risks-and-controls/controls.csv path/to/SBB-004/index.md
```

It needs no bindings: the pipeline names the pages. `--evidence-file` is a JSON object of control id to evidence id, such as `{"C-055": "TEST-12"}`, the way a pipeline step writes what it found.

## How the record is made

| Part | From |
|---|---|
| The controls | The Controls and Guardrails table of each page named, in page order. A control named on two pages is one entry |
| Each control's evidence | The pipeline's evidence for it, when given. Otherwise the page's Evidence cell. Otherwise `none yet`, a named gap |
| What is left out | A control with a local id such as `C-01`, which the record cannot cite. A page with no Evidence column, an ABB or an architecture pattern, which designs its controls and has nothing built to evidence. Each is reported as a note |

## Exit codes

- 0: written. Named gaps are allowed, as the standard allows them.
- 1: a page could not be read, evidence was given for a control no page names (the record never invents a control), or a control is not in the `--register` given.
- 3: `--require-evidence` was given and a control is left at `none yet`. Use it where a pipeline should stop on a gap.

The record goes to standard output, or to `--out`. `--json` prints the record with the notes, errors, gaps and the pages that named each control.
