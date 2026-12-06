# doom.js — tkAdim() (satır 2309)

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tkAdim-2.md)

```javascript
function tkAdim(c, p, r, w)
{
    var tk = r.tk;

    if (!tk) return;

    r.magic = Math.max(0, r.magic - CFG.tkBedel / 20);
    r.sonM = r.t;

    if (r.magic <= 0)
    {
        tkBirak(p, r, w, false);
        bekle(r, yetBul("tk"));
        bildir(p, "\u00a7cMagic bitti: telekinezi birakti");

        return;
    }

    // Fare tekerlegi: tetikleyicisi olmadigi icin hotbar yuvasi degisiminden okunur
    var cur = tk.slot;

    try { cur = Number(p.getHotbarIndex()); } catch (err) {}

    if (cur !== tk.slot)
    {
        var fark = ((cur - tk.slot + 13) % 9) - 4;

        tk.mesafe = sinirla(tk.mesafe - fark * CFG.tkAdim, 2.5, CFG.tkMenzil);

        try { p.setHotbarIndex(tk.slot); } catch (e2) {}
    }

    // Olenleri listeden dus
    for (var i = tk.liste.length - 1; i >= 0; i--)
    {
        var k = tk.liste[i];
        var yasiyor = true;

        try { if (k.canli) yasiyor = Number(k.e.getHp()) > 0; } catch (e3) { yasiyor = false; }

        if (!yasiyor) tk.liste.splice(i, 1);
    }

    var n = tk.liste.length;

    if (n === 0)
    {
        tkBirak(p, r, w, false);
        bekle(r, yetBul("tk"));

        return;
    }

    var g = gozKonum(p), l = bakis(p);
    var uzak = tk.mesafe;
    var bt = blokIz(w, g, l, uzak + 0.8);

    if (bt) uzak = Math.max(1.5, bt.t - 0.8);

    var m = nokta(g.x + l.x * uzak, g.y + l.y * uzak, g.z + l.z * uzak);
    var s = sagVek(l), u = ustVek(l, s);
    var halka = n === 1 ? 0 : Math.min(2.2, 0.6 + 0.25 * n);

    for (var j = 0; j < n; j++)
    {
        var e = tk.liste[j].e;
        var a = j * 6.2832 / n + r.t * 0.03;
        var ca = Math.cos(a) * halka, sa = Math.sin(a) * halka;

        try
        {
```
