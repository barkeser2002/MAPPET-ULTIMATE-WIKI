# soldierboy.js — bilesikVYak() (satır 386)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](bilesikVYak.md)

```javascript
    if (ayar.notify)
    {
        try
        {
            h.sendTitleDurations(10, 100, 40);
            h.sendTitle(SS + "9" + SS + "lB\u0130LE\u015e\u0130K V YANDI");
            h.sendSubtitle(SS + "7G\u00fcc\u00fcn kal\u0131c\u0131 olarak yok edildi. S\u0131radan bir insans\u0131n.");
            h.send(SS + "9[Bile\u015fik V] " + SS + "7Kan\u0131ndaki Bile\u015fik V yand\u0131. Art\u0131k s\u0131radan bir insans\u0131n.");
        }
        catch (e4) { }
    }

    var log = dget(c, "cv.log", []);

    log.unshift({ n: ad, u: String(h.getUniqueId()), ts: simdi(), by: String(owner.getName()) });

    if (log.length > 40) log.length = 40;

    dset(c, "cv.log", log);
    sayac.n++;
}
```
