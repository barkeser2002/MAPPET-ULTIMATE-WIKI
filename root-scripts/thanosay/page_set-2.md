# thanosay.js — page_set() (satır 1159)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](page_set.md)

```javascript
    for (i = 0; i < cf.auth.length; i++)
    {
        entry(col, {t1: cf.auth[i], c1: 0xffc857, t2: X.c.getServer().getPlayer(String(cf.auth[i])) ? "\u00e7evrimi\u00e7i" : "\u00e7evrimd\u0131\u015f\u0131", h: 22,
                    btn: [["Kald\u0131r", "cf.del." + i, BTN.bad, 52]]});
    }

    var r = col.row(3);

    r.getCurrent().h(16);
    X.cur.push("aname");
    r.textbox(inp(X, "aname")).id("in.aname").h(16).tooltip("Yetki verilecek oyuncu ad\u0131").maxLength(24);
    btn(r, "Ekle", "cf.add", BTN.ok, 50, 16);
}
```
