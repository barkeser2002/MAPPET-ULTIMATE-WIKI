# eldrixkorku.js — SHOWLAR (satır 2599)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 6/8 · [önceki](SHOWLAR-5.md) · [sonraki](SHOWLAR-7.md)

```javascript
                E("ses", { ses: "Fısıltı (Mağara)", yon: Y_ARKA, mesafe: 2, seviye: 1.6, gec: 3 }),
                E("ekran", { sahne: "Karanlık Fısıltı", metin: "Orada biri var...|Seni izliyor.|Kaçamazsın.", sure: 6, gec: 8 }),
                E("ekran", { sahne: "Büyük Göz", sure: 6, gec: 7 }),
                E("ses", { ses: "Yaşlı Muhafız Laneti", mesafe: 0, gec: 3 })
            ];
        }
    },
    {
        ad: "Yalan Dünya",
        acik: "Arazi yükleniyor gibi takılır, bağlantı kopar, sonra herkes oyuna 'yeniden' girer. Gerçeklik şüpheye düşer.",
        yap: function (c, h, o)
        {
            var isim = kirp(o.dost) !== "" ? kirp(o.dost) : digerIsim(c, h);

            return [
                E("mesaj", { tur: MT_SISTEM, isim: "Server", mesaj: "Sunucu yanıt vermiyor...", gec: 0 }),
                E("ekran", { sahne: "Arazi Yükleniyor", sure: 6, gec: 2 }),
                E("ekran", { sahne: "Bağlantı Koptu", metin: "Timed out|Sunucu ile bağlantı kesildi", sure: 5, gec: 7 }),
                E("mesaj", { tur: MT_GIRDI, isim: String(h), gec: 7 }),
                E("mesaj", { tur: MT_SOHBET, isim: isim, mesaj: "Hey, sen az önce çıkmamış mıydın?", gec: 2 }),
                E("golge", { morf: "Hedefin Klonu", yon: Y_ON, mesafe: 5, sure: 10, bak: true, kaybol: true, gec: 2 })
            ];
        }
    },
    {
        ad: "Hayalet Misafir",
        acik: "Gözün ucunda beliren, bakınca duman olan gölge; kapı sesleri ve yazılan fısıltılar.",
        yap: function (c, h, o)
        {
            return [
                E("ses", { ses: "Kapı Açılıyor", yon: Y_ARKA, mesafe: 7, gec: 0 }),
```
