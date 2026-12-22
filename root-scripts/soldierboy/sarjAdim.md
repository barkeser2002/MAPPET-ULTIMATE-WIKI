# soldierboy.js — sarjAdim() (satır 698)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](sarjAdim-2.md)

```javascript
// ---------------------------------------------------------------------
//  SARJ: radyasyon birikir, Geiger sayaci hizlanir
// ---------------------------------------------------------------------
function sarjAdim(c, p, w, st, tt, dt, ayar)
{
    var r = num(st, "sb_rad", 0) + AYAR.sarjHizi * dt;
    var pos = p.getPosition();
    var f = clamp(r / 100, 0, 1);
    var i;

    if (r >= 100)
    {
        r = 100;
        st.setNumber("sb_sarj", 0);
        efektAl(p, "slowness");
        ses(w, "minecraft:entity.lightning.thunder", pos.x, pos.y, pos.z, 0.8, 1.2);
        ses(w, "minecraft:block.beacon.power_select", pos.x, pos.y, pos.z, 1.0, 1.8);
        mesaj(p, SS + "c\u2622 KR\u0130T\u0130K K\u00dcTLE: " + SS + "f%100 \u2014 sal\u0131n\u0131ma haz\u0131r.");
    }

    st.setNumber("sb_rad", r);
    st.setNumber("sb_rt", simdi());

    if (tt % 10 === 0) efektVer(p, "slowness", 30, 1);

    // gogus parlamasi: dolulukla buyur
    var gy = pos.y + 1.25;
    var yog = [0, 6, 10, 16][ayar.fx];

    for (i = 0; i < yog; i++)
    {
        var a = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1));
        var rr = 0.25 + f * 0.35;

        toz(w, pos.x + Math.sin(ph) * Math.cos(a) * rr, gy + Math.cos(ph) * rr, pos.z + Math.sin(ph) * Math.sin(a) * rr, i % 3 === 0 ? BEYAZ : (i % 2 ? SARI : YESIL));
    }

    // cevreden gogse ceken radyasyon (iceri akan cizgiler)
    for (i = 0; i < yog; i++)
    {
        var a2 = rnd(0, Math.PI * 2), ph2 = Math.acos(rnd(-1, 1)), d = rnd(2.5, 6);
        var sx = pos.x + Math.sin(ph2) * Math.cos(a2) * d, sy = gy + Math.cos(ph2) * d * 0.7, sz = pos.z + Math.sin(ph2) * Math.sin(a2) * d;
```
