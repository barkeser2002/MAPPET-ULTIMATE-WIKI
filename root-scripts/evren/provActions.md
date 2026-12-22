# evren.js — provActions() (satır 1453)

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](provActions-2.md)

```javascript
// eylem listesi (panel düğmeleri ve tıklamalar için aynı hesap)
function provActions(c, p, nav)
{
    var out = [], i = nav.sel;

    if (i < 0) return out;

    var name = String(p.getName());
    var f = facOf(c, name), map = mapState(c), T = MD().tiles[i], E = map[i];

    if (!TERRAIN[T.t].land) return out;

    if (f) accrue(c, f, map);

    var leader = isLeader(f, name);

    if (!E)
    {
        if (!f) out.push({ k: "x", label: "\u00d6nce bir birli\u011fe kat\u0131l", style: "ghost", ok: false, tip: "Birlik sekmesinden birlik kur / kat\u0131l" });
        else
        {
            var chk = canClaim(c, f, i, map);
            var first = provCount(f, map) === 0;

            out.push({
                k: "claim", label: first ? "Ba\u015fkent Kur (\u00fccretsiz)" : "B\u00f6lgeyi Topla (" + CFG.CLAIM_COST + " GP)",
                style: "primary", ok: leader && chk.ok, tip: leader ? chk.msg : "Sadece birlik lideri yapabilir"
            });
        }
    }
    else if (f && E.o === f.id)
    {
        out.push({
            k: "recruit", label: "Asker Topla (+" + CFG.RECRUIT_AMOUNT + " \u2022 " + CFG.RECRUIT_COST + " GP)", style: "success",
            ok: leader && f.gp >= CFG.RECRUIT_COST && E.tr + CFG.RECRUIT_AMOUNT <= CFG.MAX_TROOPS, tip: leader ? "Bu b\u00f6lgeye asker ekle" : "Sadece birlik lideri"
        });

        var fc = E.fo >= 3 ? 0 : CFG.FORT_COST[E.fo];
```
