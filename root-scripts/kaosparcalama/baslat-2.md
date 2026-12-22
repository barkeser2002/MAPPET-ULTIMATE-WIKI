# kaosparcalama.js — baslat() (satır 429)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](baslat.md)

```javascript
    var rec = {
        u: String(h.getUniqueId()), n: String(h.getName()), t0: now, rf0: 0, dur: ayar.sure, zirh: ayar.zirh, son: ayar.son, tut: ayar.tut,
        fx: ayar.fx, gizle: ayar.gizle ? 1 : 0, aci: ayar.aci ? 1 : 0, poz: ayar.poz ? 1 : 0, notify: ayar.notify ? 1 : 0,
        x: pos.x, z: pos.z, y0: pos.y, gy: zemin(w, pos.x, pos.y + 0.5, pos.z), yaw: yaw, yTut: pos.y, seed: Math.floor(Math.random() * 100000),
        ab: 0, slam: 0, fr: null, olu: 0, sdmg: 0, ph: 0, pt: now
    };

    // geri d\u00f6n\u00fc\u015f i\u00e7in yedek
    try
    {
        h.getStates().setNumber("zk_on", 1);

        var om = h.getMorph();

        h.getStates().setString("zk_m0", om !== null && om !== undefined ? String(om.toNBT()) : "");
    }
    catch (e2) { }

    try { h.lockPosition(pos.x, pos.y, pos.z); } catch (e3) { }

    l.push(rec);
    kayitYaz(p, l);
    st.setNumber("zk_cd", now + AYAR.beklemeMs);
    st.setNumber("zk_st_adet", num(st, "zk_st_adet", 0) + 1);

    ses(w, "minecraft:entity.wither.spawn", pos.x, pos.y, pos.z, 0.6, 1.6);
    ses(w, "minecraft:entity.evocation_illager.cast_spell", pos.x, pos.y, pos.z, 1.0, 0.6);
    par(w, "explode", pos.x, pos.y + 1, pos.z, 1, 0, 0, 0, 0.0);

    if (rec.notify && h.isPlayer())
    {
        try { h.sendTitleDurations(5, 50, 20); h.sendTitle(SS + "4" + SS + "lKAOS B\u00dcY\u00dcS\u00dc"); h.sendSubtitle(SS + "7Bedenin par\u00e7alan\u0131yor..."); } catch (e4) { }
    }

    mesaj(p, h.getName() + " kaos enerjisine yakaland\u0131.");
    loopBaslat(c, p);

    return true;
}
```
