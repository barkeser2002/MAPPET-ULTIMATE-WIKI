# guctasi.js — page_set() (satır 1388)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](page_set.md)

```javascript
    for (i = 0; i < Math.min(7, cf.auth.length); i++)
    {
        var y = 86 + i * 20;

        g.gradient(332, y, 166, 16, C(0xc0, 0x24183a), C(0xc0, 0x120b1e));
        edge(g, 332, y, 166, 16, 0x4a3466, 0x90);
        g.rect(336, y + 5, 6, 6, C(0xff, X.c.getServer().getPlayer(String(cf.auth[i])) ? 0x69f0ae : 0x4a3a5a));
        T(g, clip(cf.auth[i], 16), 346, y + 4, 0xffffff, 0);
        dbtn(g, ui, "cf.del." + i, 458, y + 2, 36, 12, "Kald\u0131r", 0xc0392b, true, "Yetkiyi kald\u0131r");
    }

    T(g, "Yeni yetkili:", 332, 236, 0xcdbfe3, 0);
    X.cur.push("aname");

    var tb = ui.textbox(inp(X, "aname")).id("in.aname").maxLength(24);

    A(tb, 332, 248, 120, 16);
    tb.tooltip("Yetki verilecek oyuncu ad\u0131");
    dbtn(g, ui, "cf.add", 458, 248, 40, 16, "EKLE", 0x2e9e5b, true, "Listeye ekle");
}
```
