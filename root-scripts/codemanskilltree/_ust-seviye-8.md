# codemanskilltree.js — üst seviye kod

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 8/11 · [önceki](_ust-seviye-7.md) · [sonraki](_ust-seviye-9.md)

```javascript
        ["Golge Muhafizi", "mask", "Golgen darbelere karsi kalkan olur.", 6, 4, 2, 3, 1, 1, 3],
        ["Golge Hukumdari", "skull", "Golgenin gucu tam oturdu.", 10, 5, 2, 4, 2, 1, 4],
        ["Gecenin Hayaleti", "ghost", "Adimlarin sadece sis ve golge birakir.", 14, 6, 2, 5, 2, 1, 6],
        ["Bosluk Efendisi", "moon", "Karanligin icinden dogan mutlak golge.", 20, 7, 3, 5, 2, 2, 7]
    ],
    rit: [
        ["Mum Isigi", "flame", "Rituel kivilcimi gucunu artirir.", 2, 1, 1, 0, 0, 0, 1],
        ["Kadim Semboller", "star", "Sembollerin gucu damarlarlarinda akar.", 2, 2, 1, 1, 0, 0, 1],
        ["Kurban Cemberi", "spiral", "Cember gucu canini ve vurusunu artirir.", 5, 2, 1, 1, 1, 0, 2],
        ["Kapi Acilisi", "door", "Kadim kapidan guc cekersin.", 6, 3, 2, 2, 1, 0, 2],
        ["Ruh Bagi", "key", "Ruhun bedenini ve gucunu besler.", 8, 3, 2, 2, 1, 1, 3],
        ["Kan Yemini", "drop", "Yemin bedenin dayanikliligini arttirir.", 11, 4, 2, 2, 2, 1, 3],
        ["Buyuk Rituel", "star", "Kadim rituel tamamlanir.", 16, 5, 3, 3, 2, 2, 4],
        ["Kizil Sunak", "door", "Sunaktaki kan ayini bedenini kutsar.", 24, 6, 3, 3, 2, 2, 6],
        ["Ebedi Lanet", "drop", "Lanetle gelen kadim guc hic sonmez.", 34, 8, 4, 4, 3, 2, 7]
    ]
};

// Ust yetenekler: [id, ad, ikon, aciklama, tur, ata, can, kuv, kaz, cev, dir, reg, maliyet]
var UST_VERI = [
    ["u1", "Demir & Kan", "bat", "Dayaniklilik ve Kuvvet tek bedende birlesir.", "ult", ["day9", "kuv9"], 24, 7, 3, 3, 3, 2, 6],
    ["u2", "Sonsuz Kazma", "star", "Kazma ve Korku gucu birlesir.", "ult", ["kaz9", "kor9"], 20, 6, 9, 4, 3, 2, 6],
    ["u3", "Kizil Rituel", "door", "Golge ve Rituel gucu birlesir.", "ult", ["gol9", "rit9"], 24, 7, 4, 4, 3, 2, 6],
```
