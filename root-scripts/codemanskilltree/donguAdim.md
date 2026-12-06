# codemanskilltree.js — donguAdim() (satır 690)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function donguAdim(c, id) {
    var aktif = "";
    try { aktif = String(mappet.get("ka_dongu_id")); } catch (e) {}
    if (aktif !== id) return;
    mappet.set("ka_dongu_t", simdi());

    var liste = null;
    try { liste = c.getServer().getAllPlayers(); } catch (e2) {}
    var n = liste ? liste.size() : 0;
    for (var i = 0; i < n; i++) {
        var p = liste.get(i);
        try { hazirla(c, p); bakimOyuncu(c, p, false); } catch (e3) {}
        try { bildirimTemizle(p, true); } catch (e4) {}
        try { ortamSesi(p, !!acikArayuz(p)); } catch (e5) {}
    }
    donguPlanla(c, id);
}
```
