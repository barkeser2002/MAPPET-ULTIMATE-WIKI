# soldierboy.js — sarjBaslat() (satır 523)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function sarjBaslat(c, p, st)
{
    if (kuyrukOku(p).length > 0) { mesaj(p, "Patlama s\u00fcr\u00fcrken \u015farj edilemez."); return false; }

    var r = radOku(st);

    radYaz(st, r);

    if (r >= 100) { mesaj(p, "Depo dolu: " + SS + "c%100" + SS + "f \u2014 KR\u0130T\u0130K."); return false; }

    st.setNumber("sb_sarj", 1);

    var w = p.getWorld();
    var pos = p.getPosition();

    ses(w, "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 0.8, 0.6);
    mesaj(p, "Radyasyon depolan\u0131yor...");
    loopBaslat(c, p);

    return true;
}
```
