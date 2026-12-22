# spatial_interference.js — panelAc() (satır 1390)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](panelAc-3.md) · [sonraki](panelAc-5.md)

```javascript
        anahtar(X, "g_ekran", "Ekran parazit", 162, 166, 88, 14, "Tam ekran parazit kareleri");
        anahtar(X, "g_ses", "Ses", 254, 166, 84, 14, "Tuhaf sesler");
        anahtar(X, "g_kod", "Kod hatası", 342, 166, 86, 14, "Sahte hata mesajları");
        anahtar(X, "g_titre", "Titreme", 162, 182, 88, 14, "Kamera sarsıntısı");
        anahtar(X, "g_bulanti", "Bulantı", 254, 182, 84, 14, "Hafif bulantı efekti");
        anahtar(X, "g_parc", "Parçacık", 342, 182, 86, 14, "Etrafta kıvılcımlar");

        etiket(ui, null, S + "7Giriş başlığı", 162, 200, 62, 16, 0xFFFFFF, 0);
        girdi(X, "i_giris", 228, 200, 200, 16, 28);

        dugme(ui, "b_kaydet", S + "aKaydet", 162, 218, 90, 16, argb(0xFF, 0x0B5A2A), "Değişiklikler her düğmeye basışta otomatik kaydedilir");
        dugme(ui, "b_sil", nav.onay === "sil:" + z.id ? S + "cEmin misin? Tekrar bas" : S + "cBölgeyi Sil", 256, 218, 172, 16, nav.onay === "sil:" + z.id ? argb(0xFF, 0x7A1A1A) : argb(0xFF, 0x3A1218));
    }

    // ---- alt çubuk ----
    var msg = String(nav.mesaj || "");

    nav.mesaj = "";
```
