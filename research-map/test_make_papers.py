"""Run with: python3 research-map/test_make_papers.py"""
from make_papers import group_by_theme

good, missing, typo = dict(key="a", theme="T"), dict(key="b", theme=""), dict(key="c", theme="t")
themes = dict(layout="bubbles", themes=[dict(name="T"), dict(name="Empty")])
papers, grouped, other = group_by_theme([good, missing, typo], themes)

assert papers == [good]
assert grouped == dict(layout="bubbles", themes=[dict(name="T", papers=["a"]), dict(name="Empty", papers=[])])
assert other == ["b", "c"]
print("ok")
