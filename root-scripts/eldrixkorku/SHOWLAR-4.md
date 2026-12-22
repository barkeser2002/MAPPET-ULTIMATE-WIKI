# eldrixkorku.js — SHOWLAR (satır 2599)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 4/8 · [önceki](SHOWLAR-3.md) · [sonraki](SHOWLAR-5.md)

```javascript
                E("ses", { ses: "Örs Düşüşü", yon: Y_ARKA, mesafe: 3, seviye: 1.2, gec: 0 }),
                E("ses", { ses: "Kalp Atışı (lub-dub)", tekrar: 10, aralik: 0.8, gec: 1 }),
                E("mesaj", { tur: MT_BASLIK, mesaj: S + "7Çıkış yok.", alt: "", sure: 3, gec: 1 })
            ];
        }
    },
    {
        ad: "Kâbus Ziyaretçileri",
        acik: "Zombiler hedefi çevreleyip yaklaşır; creeper tıslar ve (sahte) patlama olur.",
        yap: function (c, h, o)
        {
            return [
                E("golge", { morf: "Zombi", yon: Y_HALKA, mesafe: 8, adet: 6, hareket: HR_YAKLASAN, sure: 12, bak: true, gec: 0 }),
                E("ses", { ses: "Zombi İnlemesi", yon: Y_RAST, mesafe: 6, tekrar: 6, aralik: 1.5, gec: 0 }),
                E("ses", { ses: "Creeper Tıslaması", yon: Y_ARKA, mesafe: 2, gec: 8 }),
                E("parcacik", { parcacik: "Patlama", yon: Y_ARKA, mesafe: 3, yuk: 1, adet: 3, gec: 2 }),
                E("ses", { ses: "Patlama", yon: Y_ARKA, mesafe: 3, seviye: 1.5, gec: 0 })
            ];
        }
    },
    {
        ad: "Hayalet Yüzü (Korku)",
        acik: "Sessizlik, sonra ekrana fırlayan Yaşlı Muhafız hayaleti ve lanet sesi.",
        yap: function (c, h, o)
        {
            return [
                E("ses", { ses: "Fısıltı (Mağara)", yon: Y_ARKA, mesafe: 3, gec: 0 }),
                E("mesaj", { tur: MT_ACTIONBAR, mesaj: S + "8Bir şey var...", gec: 1 }),
                E("parcacik", { parcacik: "Hayalet Yüzü (Korku)", mesafe: 0, gec: 3 })
            ];
        }
    },
    {
        ad: "Sahte Ban",
```
