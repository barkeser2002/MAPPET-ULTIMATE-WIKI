# eldrixkorku.js — SHOWLAR (satır 2599)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 5/8 · [önceki](SHOWLAR-4.md) · [sonraki](SHOWLAR-6.md)

```javascript
        acik: "Hedef 'sunucudan yasaklandın' ekranını görür. ESC ve düğme çalışmaz; süre bitince kendiliğinden kapanır.",
        yap: function (c, h, o)
        {
            return [
                E("mesaj", { tur: MT_SISTEM, isim: "Server", mesaj: "Hile tespit edildi.", gec: 0 }),
                E("ekran", { sahne: "Sahte Ban", metin: "Hile kullanımı", sure: 7, gec: 2 })
            ];
        }
    },
    {
        ad: "Sahte Hazine",
        acik: "Uzakta parlak bir elmas bloğu belirir, ardından patlama ve flaş.",
        yap: function (c, h, o)
        {
            return [
                E("blok", { blok: "Elmas Bloğu", sekil: SK_TEK, yon: Y_ON, mesafe: 6, sure: 14, gec: 0 }),
                E("ses", { ses: "Zil (Not)", yon: Y_ON, mesafe: 6, gec: 0.5 }),
                E("mesaj", { tur: MT_ACTIONBAR, mesaj: S + "bParlak bir şey var...", gec: 1 }),
                E("ses", { ses: "Creeper Tıslaması", yon: Y_ARKA, mesafe: 2, gec: 7 }),
                E("ekran", { sahne: "Beyaz Flaş", gec: 2 }),
                E("ses", { ses: "Patlama", yon: Y_ON, mesafe: 3, seviye: 1.5, gec: 0 })
            ];
        }
    },
    {
        ad: "Karanlık Çöküyor",
        acik: "Görüş alanı daralır, kalp atışı hızlanır, fısıltılar başlar ve karanlığın içinde dev bir göz açılır.",
        yap: function (c, h, o)
        {
            return [
                E("ses", { ses: "Kalp Atışı (lub-dub)", tekrar: 14, aralik: 0.9, seviye: 1.4, gec: 0 }),
                E("etki", { etki: "Mide Bulantısı", sure: 14, gec: 0 }),
                E("ekran", { sahne: "Fener Karanlığı", sure: 10, gec: 1 }),
```
