# kaosparcalama.js — temizle() (satır 1075)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function temizle(h, rec, bildir)
{
    try { h.unlockPosition(); h.unlockRotation(); } catch (e1) { }

    morphGeri(h);
    h.getStates().setNumber("zk_on", 0);

    efektAl(h, "invisibility");
    efektAl(h, "slowness");
    efektAl(h, "weakness");
    efektAl(h, "mining_fatigue");
    efektAl(h, "jump_boost");

    if (bildir && h.isPlayer() && rec && rec.notify)
    {
        try { h.sendTitleDurations(5, 40, 15); h.sendTitle(SS + "a" + SS + "lTOPARLANDIN"); h.sendSubtitle(SS + "7Par\u00e7alar\u0131n bir araya geldi"); } catch (e2) { }
    }
}
```
