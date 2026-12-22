# zihintasi.js — sonrakiGuc() (satır 351)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function sonrakiGuc(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var st = p.getStates();
        var yeni = (ayarOku(st).sel + 1) % GUCLER.length;

        st.setNumber("zt_sel", yeni);

        var w = p.getWorld();
        var pos = p.getPosition();

        ses(w, "minecraft:block.note.pling", pos.x, pos.y, pos.z, 0.5, 1.3 + yeni * 0.08);
        mesaj(p, "Se\u00e7ili g\u00fc\u00e7: " + SS + "e" + GUCLER[yeni].ikon + " " + GUCLER[yeni].ad + SS + "7  (" + GUCLER[yeni].maliyet + " enerji)");
    }
    catch (err) { hataGoster(c, "sonraki", err); }
}
```
