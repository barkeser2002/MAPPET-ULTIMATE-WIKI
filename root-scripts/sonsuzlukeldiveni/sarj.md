# sonsuzlukeldiveni.js — sarj() (satır 594)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- 1) \u015eARJ: ta\u015flar s\u0131rayla yan\u0131p dolar
function sarj(ps, ws, owner, seq, el, CH)
{
    var adim = CH / 7;
    var yanan = Math.min(6, Math.floor(el / adim));
    var i;

    if (yanan > seq.lit)
    {
        var t = TASLAR[seq.lit];

        cubukHerkese(ps, SS + "l\u25c6 " + t.ad.toUpperCase() + " " + SS + "r" + SS + "7[" + (seq.lit + 1) + "/6]");
        sesHerkese(ps, "minecraft:block.note.pling", 0.9, 0.5 + seq.lit * 0.15);
        sesHerkese(ps, "minecraft:entity.lightning.thunder", 0.35, 0.6 + seq.lit * 0.05);
        seq.lit++;
    }

    if (owner === null) return;

    var w = owner.getWorld();
    var pos = owner.getPosition();
    var tt = Number(w.getTotalTime());
    var gucF = clamp(el / CH, 0, 1);

    // d\u00f6nen ta\u015f k\u00fcreleri
    for (i = 0; i < seq.lit; i++)
    {
        var an = tt * (0.12 + gucF * 0.1) + i * Math.PI / 3;
        var r = 1.3 + gucF * 0.5;
        var y = pos.y + 1.0 + (i % 3) * 0.55 + Math.sin(tt * 0.15 + i) * 0.15;

        toz(w, pos.x + Math.cos(an) * r, y, pos.z + Math.sin(an) * r, TASLAR[i].c);
        toz(w, pos.x + Math.cos(an) * r * 0.9, y + 0.05, pos.z + Math.sin(an) * r * 0.9, TASLAR[i].c);

        // yukar\u0131 yükselen s\u00fctun
        if (tt % 3 === 0) toz(w, pos.x + Math.cos(an) * 0.6, pos.y + 0.2 + (tt % 30) * 0.12, pos.z + Math.sin(an) * 0.6, TASLAR[i].c);

        tasEfekti(i, w, pos, tt, gucF);
    }

    // yere yay\u0131lan halka
    var halkaR = 1 + gucF * 7;

    for (i = 0; i < 24; i++)
    {
        var a2 = i * Math.PI / 12 + tt * 0.05;

        toz(w, pos.x + Math.cos(a2) * halkaR, pos.y + 0.1, pos.z + Math.sin(a2) * halkaR, TASLAR[(i + Math.floor(tt / 4)) % 6].c);
    }

    if (tt % 5 === 0) par(w, "enchantmenttable", pos.x, pos.y + 1.5, pos.z, 14, 1.2, 1.0, 1.2, 0.6);
}
```
