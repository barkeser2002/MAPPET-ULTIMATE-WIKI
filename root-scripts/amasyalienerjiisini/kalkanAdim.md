# amasyalienerjiisini.js — kalkanAdim() (satır 875)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kalkanAdim-2.md)

```javascript
// ---------------------------------------------------------------------
//  KALKAN ADIMI
// ---------------------------------------------------------------------
function kalkanAdim(c, p, w, st, ayar, now, tt, pos)
{
    var dt = clamp((now - num(st, "eb_lt", now)) / 1000, 0, 1);
    var havuz = num(st, "eb_sp", 0);
    var e = num(st, "eb_e", 0) - AYAR.kalkanBakim * dt;
    var R = AYAR.kalkanYaricap;
    var cx = pos.x, cy = pos.y + 1.1, cz = pos.z;
    var i;

    st.setNumber("eb_lt", now);

    // koruma: Diren\u00e7 V (hasar tamamen s\u0131f\u0131rlan\u0131r)
    efektVer(p, "resistance", 40, 4);

    // vuru\u015f alg\u0131la (HurtTime y\u00fckselen kenar\u0131) + can d\u00fc\u015f\u00fc\u015f\u00fc geri alma
    var ht = 0;

    try { ht = Number(p.getFullData().getInt("HurtTime")); } catch (err) { }

    var son = num(st, "eb_hurt", 0);
    var hp = 0;

    try { hp = Number(p.getHp()); } catch (e2) { }

    var lastHp = num(st, "eb_lasthp", hp);
    var hpDus = hp < lastHp - 0.01;

    if (hpDus) { try { p.setHp(lastHp); hp = lastHp; } catch (e3) { } }

    st.setNumber("eb_lasthp", hp);
    st.setNumber("eb_hurt", ht);

    var vuruldu = (ht >= 8 && son < 8) || hpDus;

    if (vuruldu)
    {
        havuz -= AYAR.kalkanVurusBedeli;
        kalkanVurus(w, p, cx, cy, cz, R, ayar);
    }

    // mermileri yok et
    var yak = liste(w.getEntities(cx, cy, cz, R + 1.2));

    for (i = 0; i < yak.length; i++)
    {
        var en = yak[i];

        if (en === null || en === undefined || en.isSame(p)) continue;

        var living = false;

        try { living = en.isLivingBase(); } catch (e4) { }
```
