# athenaarena.js — newBattle() (satır 415)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function newBattle(st, ch, mode, rated)
{
    var a = fighterOf(st, ch.from.uid, ch.from.n);
    var b = fighterOf(st, ch.to.uid, ch.to.n);
    var ra = rnd(1, 20) + a.spd, rb = rnd(1, 20) + b.spd;

    if (ra === rb) ra += rnd(0, 1) ? 1 : -1;

    var first = ra > rb ? "a" : "b";
    var B = {
        id: nid(st, "b"), mode: mode, rated: rated, a: a, b: b, first: first, turn: first, rd: 1,
        log: [], st: "live", win: "", why: "", t0: nowMs(), tl: nowMs(), v: 1, res: null
    };

    blog(B, "Ba\u015flang\u0131\u00e7 zar\u0131: " + a.cn + " " + ra + " \u2014 " + b.cn + " " + rb, "w");
    blog(B, B[first].cn + " ilk hamleyi yap\u0131yor!", "y");
    startTurn(B, first);
    B[first].en = Math.min(100, B[first].en);

    return B;
}
```
