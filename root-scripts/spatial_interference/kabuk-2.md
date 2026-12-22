# spatial_interference.js — kabuk() (satır 1259)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kabuk.md)

```javascript
    pikselYazi(g, bas, m + 11, m + 9, 2, argb(0xFF, 0xFF2BD6));
    pikselYazi(g, bas, m + 13, m + 9, 2, argb(0xFF, 0x00F5FF));
    pikselYazi(g, bas, m + 12, m + 9, 2, argb(0xFF, 0xFFFFFF));
    g.text("SCREEN", m + 258, m + 17, argb(0xFF, 0x00F5FF));

    // tarama çizgileri (gövde)
    for (i = m + 38; i < m + H - 6; i += 3) g.rect(m + 5, i, W - 10, 1, argb(0x0C, 0xFFFFFF));

    // sağ üst: durum
    var calisiyor = dongaCalisiyor();
    var aktifBolge = 0;

    for (i = 0; i < X.veri.zonlar.length; i++)
    {
        if (X.veri.zonlar[i].aktif) aktifBolge++;
    }

    etiket(ui, null, (calisiyor ? S + "a● ÇALIŞIYOR" : S + "c○ UYKUDA") + S + "8  •  " + S + "7Aktif bölge: " + S + "f" + aktifBolge + S + "8  •  " + S + "7İçeride: " + S + "e" + icerdekiSayisi(X.c), 262, 8, 172, 12, 0xFFFFFF, 1);
    dugme(ui, "b_kapat", "×", 410, 21, 22, 12, argb(0xFF, 0x4A1A24), "Paneli kapat").enabled(true);
}
```
