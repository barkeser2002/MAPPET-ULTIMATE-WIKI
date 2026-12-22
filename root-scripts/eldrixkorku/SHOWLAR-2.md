# eldrixkorku.js — SHOWLAR (satır 2599)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/8 · [önceki](SHOWLAR.md) · [sonraki](SHOWLAR-3.md)

```javascript
        acik: "Çevrede dikilen Endermanlar, bakış sesleri ve karanlıkta açılan kızıl gözler.",
        yap: function (c, h, o)
        {
            return [
                E("golge", { morf: "Enderman", yon: Y_HALKA, mesafe: 16, adet: 8, sure: 22, bak: true, gec: 0 }),
                E("ses", { ses: "Enderman Bakışı", yon: Y_RAST, mesafe: 6, tekrar: 3, aralik: 4, gec: 1 }),
                E("ekran", { sahne: "Gözler", sure: 6, gec: 8 }),
                E("ses", { ses: "Enderman Çığlığı", yon: Y_ON, mesafe: 3, gec: 6 })
            ];
        }
    },
    {
        ad: "Sahte Arkadaş",
        acik: "Bir arkadaşı oyuna girmiş gibi gösterir; klonu belirir, konuşur, bozulur ve kaybolur. Skin: gösteri skini veya arkadaşın kendi skini.",
        yap: function (c, h, o)
        {
            var isim = kirp(o.dost) !== "" ? kirp(o.dost) : digerIsim(c, h);

            return [
                E("mesaj", { tur: MT_GIRDI, isim: isim, gec: 0 }),
                E("golge", { morf: "Oyuncu Klonu", nbt: isim, skin: o.skin, yon: Y_ON, mesafe: 9, sure: 16, bak: true, gec: 2 }),
                E("mesaj", { tur: MT_SOHBET, isim: isim, mesaj: "Hey, buraya gel.", gec: 3 }),
                E("mesaj", { tur: MT_SOHBET, isim: isim, mesaj: "Neden bana öyle bakıyorsun?", gec: 5 }),
                E("mesaj", { tur: MT_SOHBET, isim: isim, mesaj: "Sen gerçek misin?", gec: 4 }),
                E("ekran", { sahne: "Glitch", sure: 2, gec: 3 }),
                E("mesaj", { tur: MT_CIKTI, isim: isim, gec: 2 })
            ];
        }
    },
    {
        ad: "Aynadaki Sen",
        acik: "Hedefin kendi klonu karşısında belirir. 'Sen kimsin?' sorusu ve bozulma.",
```
