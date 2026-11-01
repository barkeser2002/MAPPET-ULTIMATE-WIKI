# Grim2.js — openMenu() (satır 77)

[← Grim2.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](openMenu.md)

```javascript
    var status = active ? ("\u00a7eAktif \u00a78/ \u00a7f" + phase) : "\u00a7aHazir";
    ui.label("\u00a77Durum: " + status).x(14).y(138).wh(240, 12).anchor(0, 0);
    ui.label("\u00a78Yayilim 10 sn, normalde 3 dk sonra restore. Geri Cek aninda toplar.")
        .x(14).y(158).wh(360, 12).anchor(0, 0);

    p.openUI(ui, true);
}
```
