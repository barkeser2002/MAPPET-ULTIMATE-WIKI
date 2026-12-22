# evren.js — main() (satır 2477)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// Haritayı açar. Bir item / komut / tuşa bağla.
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (CFG.ADMINS.length === 0)
    {
        p.send(SS + "e[EVREN] " + SS + "fKurulum notu: scriptin ba\u015f\u0131ndaki CFG.ADMINS listesine y\u00f6netici oyuncu adlar\u0131n\u0131 yazman gerekiyor.");
    }

    deliverMessages(c, p);

    var old = getNav(p);
    var nav = { scr: "map", sel: old.sel === undefined ? -1 : old.sel, fr: old.fr || 75, page: 0, d: {}, a: {}, fields: [] };

    try { show(c, p, nav); }
    catch (err)
    {
        logError("main", err);
        p.send(SS + "c[EVREN] Harita a\u00e7\u0131l\u0131rken hata olu\u015ftu: " + err);
    }
}
```
