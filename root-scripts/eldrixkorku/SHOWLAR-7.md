# eldrixkorku.js — SHOWLAR (satır 2599)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 7/8 · [önceki](SHOWLAR-6.md) · [sonraki](SHOWLAR-8.md)

```javascript
                E("golge", { morf: "Gölge İnsan", skin: o.skin, yon: Y_SAG, mesafe: 7, sure: 20, bak: true, kaybol: true, duman: true, gec: 3 }),
                E("mesaj", { tur: MT_ACTIONBAR, mesaj: S + "8Biri buradaydı...", daktilo: true, sure: 3, gec: 3 }),
                E("ses", { ses: "Ayak Sesi (Ahşap)", yon: Y_SOL, hareket: HR_YAKLASAN, mesafe: 9, tekrar: 9, aralik: 0.5, gec: 6 }),
                E("mesaj", { tur: MT_FISILTI, isim: "???", mesaj: "Arkana bak.", gec: 5 }),
                E("golge", { morf: "Gölge İnsan", skin: o.skin, yon: Y_ARKA, mesafe: 2.5, sure: 5, bak: true, kaybol: true, gec: 3 })
            ];
        }
    },
    {
        ad: "Gerçeklik Çöküşü (Final)",
        acik: "Büyük final: glitch, sahte oda, bozuk mesajlar, kan, hayalet yüzü ve çatlayan ekran.",
        yap: function (c, h, o)
        {
            return [
                E("ses", { ses: "Portal", seviye: 1.5, mesafe: 0, gec: 0 }),
                E("etki", { etki: "Mide Bulantısı", sure: 12, gec: 0 }),
                E("ekran", { sahne: "Glitch", sure: 4, gec: 1 }),
                E("blok", { blok: "Bedrock", sekil: SK_ODA, mesafe: 0, genislik: 5, yukseklik: 3, sure: 8, gec: 3 }),
                E("mesaj", { tur: MT_SOHBET, isim: "???", mesaj: "Gerçek olan hangisi?", bozuk: true, gec: 1 }),
                E("golge", { morf: "Gölge İnsan", skin: o.skin, yon: Y_HALKA, mesafe: 4, adet: 5, hareket: HR_DONEN, sure: 10, bak: true, gec: 1 }),
                E("ekran", { sahne: "Kanlı Ekran", sure: 4, gec: 3 }),
                E("ses", { ses: "Yaşlı Muhafız Laneti", mesafe: 0, gec: 2 }),
                E("parcacik", { parcacik: "Hayalet Yüzü (Korku)", mesafe: 0, gec: 0 }),
```
