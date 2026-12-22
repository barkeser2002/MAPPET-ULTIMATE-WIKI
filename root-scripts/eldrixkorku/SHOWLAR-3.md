# eldrixkorku.js — SHOWLAR (satır 2599)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 3/8 · [önceki](SHOWLAR-2.md) · [sonraki](SHOWLAR-4.md)

```javascript
        yap: function (c, h, o)
        {
            return [
                E("golge", { morf: "Hedefin Klonu", yon: Y_ON, mesafe: 4, sure: 14, bak: true, gec: 0 }),
                E("ses", { ses: "Kalp Atışı (lub-dub)", tekrar: 8, aralik: 1, gec: 1 }),
                E("mesaj", { tur: MT_BASLIK, mesaj: "Sen kimsin?", alt: S + "7Aynaya bak.", sure: 3, daktilo: true, gec: 2 }),
                E("ekran", { sahne: "Glitch", sure: 2, gec: 6 })
            ];
        }
    },
    {
        ad: "Zemin Lav Oluyor",
        acik: "Hedefin ayaklarının altındaki zemin lava dönüşmüş gibi görünür (gerçekte hiçbir şey değişmez).",
        yap: function (c, h, o)
        {
            return [
                E("blok", { blok: "Magma (Lav Görünümü)", sekil: SK_ZEMIN, mesafe: 0, genislik: 7, sure: 12, ses: false, gec: 0 }),
                E("ses", { ses: "Lav Uğultusu", yon: Y_ON, mesafe: 2, tekrar: 6, aralik: 1.5, gec: 0 }),
                E("parcacik", { parcacik: "Lav Damlaları", yon: Y_ALT, mesafe: 0, yuk: 0.3, adet: 20, tekrar: 10, gec: 0 }),
                E("mesaj", { tur: MT_ACTIONBAR, mesaj: S + "cZemin eriyor!", gec: 1 }),
                E("ses", { ses: "Lav Kabarcığı", yon: Y_ON, mesafe: 3, tekrar: 8, aralik: 0.6, gec: 1 })
            ];
        }
    },
    {
        ad: "Duvarlar Kapanıyor",
        acik: "Hedefin etrafında sahte taş bir oda belirir. Çıkış yok gibi görünür.",
        yap: function (c, h, o)
        {
            return [
                E("blok", { blok: "Taş Tuğla", sekil: SK_ODA, mesafe: 0, genislik: 5, yukseklik: 3, sure: 14, gec: 0 }),
```
