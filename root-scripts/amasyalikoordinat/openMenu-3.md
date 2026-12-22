# amasyalikoordinat.js — openMenu() (satır 245)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](openMenu-2.md)

```javascript
    lbl(ui, r1 === "" ? "§8Henüz sorgu yapılmadı" : r1, 0, 102, 280, 12);
    lbl(ui, r2, 0, 115, 280, 12);

    // --- Alt butonlar ---
    btn(ui, "§7Yenile", "btnRefresh", -62, 132, 120, 16, 0x23232B, "Oyuncu listesini güncelle");
    btn(ui, "§7Kapat", "btnClose", 62, 132, 120, 16, 0x23232B);

    p.openUI(ui, true);
}
```
