# evren.js — üst seviye kod

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 10/17 · [önceki](_ust-seviye-9.md) · [sonraki](_ust-seviye-11.md)

```javascript
SCREENS.diplo = function (S, c, p, nav)
{
    var name = String(p.getName());
    var f = facOf(c, name);
    if (!f)
    {
        S.empty("Diplomasi i\u00e7in bir birli\u011fe \u00fcye olmal\u0131s\u0131n.", 130);
        return;
    }
    var leader = isLeader(f, name), i, y = CY;
    var map = mapState(c);
    // gelen teklifler
    var props = dget(c, "ev.prop", []), incoming = [];
    for (i = 0; i < props.length; i++) if (props[i].to === f.id) incoming.push(props[i]);
    if (incoming.length > 0)
    {
        S.text(SS + "lGelen Teklifler", LX, y + 2, TH.orange);
        for (i = 0; i < Math.min(2, incoming.length); i++)
        {
            var pr = incoming[i], from = facGet(c, pr.from), py = y + 14 + i * 24;
            if (!from) continue;
            S.card(LX, py, 500, 22, TH.orange);
            S.text(from.em + " " + SS + "l" + trunc(from.n, 18), LX + 10, py + 7, from.col);
            S.text((pr.k === "ally" ? "\u0130ttifak" : "Bar\u0131\u015f") + " teklif ediyor  \u2022  " + ago(pr.ts), LX + 150, py + 7, TH.dim);
            S.button(leader ? "dp:ans:" + pr.id + ":y" : "", "Kabul", LX + 500 - 110, py + 3, 50, 16, "success", "", !leader);
            S.button(leader ? "dp:ans:" + pr.id + ":n" : "", "Reddet", LX + 500 - 56, py + 3, 52, 16, "danger", "", !leader);
        }
        y += 14 + Math.min(2, incoming.length) * 24 + 4;
    }
    // diğer birlikler
    var others = facList(c).filter(function (o) { return o.id !== f.id; });
    others.sort(function (a, b) { return powerOf(b, map) - powerOf(a, map); });
    S.text(SS + "lD\u00fcnya Birlikleri (" + others.length + ")" + (leader ? "" : SS + "8  \u2014 diplomasiyi sadece lider yapar"), LX, y + 2, TH.text);
```
