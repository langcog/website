# Research map

Builds the map on the homepage (`00-index.md`). `build.py` and `src/` are copied from
[xuyiqing/research-map](https://github.com/xuyiqing/research-map) (MIT, see `LICENSE`), with one change
marked `langcog` in `build.py`: the map view keeps its own height, so it has no empty space below it.

The map is rebuilt from `_bibliography/citations.bib` every time the site deploys (see `.github/workflows/jekyll.yml`).
To put a new paper on it:

1. Give the paper a `theme` in `citations.bib`, spelled as in `themes.yaml` (or add its key under `omit:` there).
   Until then it is left off the map, and the deploy shows a warning naming it.
2. Optionally add its abstract to `abstracts.yaml`. Without one, the paper is linked by its title alone.

To see the map when running the site locally, build it first. `js/research-map.js` is not committed.

```bash
pip install -r research-map/requirements.txt
python3 research-map/make_papers.py
python3 research-map/build.py --themes research-map/themes.generated.yaml --out research-map/site
cp research-map/site/research-map.js js/
```

Conference proceedings papers (`@inproceedings`) are left
off the map. Use `@conference` instead for conference papers that should appear on it, such as NeurIPS papers.
