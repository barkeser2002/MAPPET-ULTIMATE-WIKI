# spatial_interference.js — panelAc() (satır 1390)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](panelAc-2.md) · [sonraki](panelAc-4.md)

```javascript
        dugme(ui, "b_merkez", S + "b◎ Merkezi Buraya Al", 162, 64, 118, 16, argb(0xFF, 0x0B3A4A), "Bölgenin merkezini bulunduğun konuma taşır");
        dugme(ui, "b_sinir", S + "d▣ Sınırı Göster", 284, 64, 80, 16, argb(0xFF, 0x3A0B3A), "Sınırı parçacıklarla gösterir (sadece sen görürsün)");
        dugme(ui, "b_test", S + "e⚡ Test Et", 368, 64, 60, 16, argb(0xFF, 0x4A3A0B), "Efektleri kendi üzerinde dene");

        etiket(ui, null, S + "7Merkez: " + S + "f" + z.x + ", " + z.y + ", " + z.z + S + "8  •  " + S + "7" + dimAdi(z.dim), 162, 84, 266, 10, 0xFFFFFF, 0);

        etiket(ui, null, S + "7" + (kutu ? "Yarı-X" : "Yarıçap"), 162, 98, 56, 14, 0xFFFFFF, 0);
        tpad(X, kutu ? "t_hx" : "t_r", 220, 98, 208, 14, 1, 120, true, kutu ? z.hx : z.r);

        if (kutu)
        {
            etiket(ui, null, S + "7Yarı-Y", 162, 114, 56, 14, 0xFFFFFF, 0);
            tpad(X, "t_hy", 220, 114, 208, 14, 1, 60, true, z.hy);
            etiket(ui, null, S + "7Yarı-Z", 162, 130, 56, 14, 0xFFFFFF, 0);
            tpad(X, "t_hz", 220, 130, 208, 14, 1, 120, true, z.hz);
        }
        else
        {
            etiket(ui, null, S + "8Küre: merkeze yaklaştıkça parazit şiddetlenir.", 162, 116, 266, 10, 0xFFFFFF, 0);
        }

        etiket(ui, null, S + "7Şiddet", 162, 148, 40, 14, 0xFFFFFF, 0);
        tpad(X, "t_sid", 204, 148, 84, 14, 1, 5, true, z.sid);
        etiket(ui, null, S + "7Sıklık", 294, 148, 40, 14, 0xFFFFFF, 0);
        tpad(X, "t_sik", 336, 148, 92, 14, 1, 5, true, z.sik);
```
