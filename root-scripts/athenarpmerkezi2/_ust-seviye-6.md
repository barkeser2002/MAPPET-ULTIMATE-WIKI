# athenarpmerkezi2.js — üst seviye kod

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](_ust-seviye-5.md)

```javascript
        { n: "Ba\u015fland\u0131", x: "Talebin al\u0131nd\u0131 ve in\u015fa \u00e7al\u0131\u015fmas\u0131na ba\u015fland\u0131. \u0130lerlemeyi buradan payla\u015faca\u011f\u0131m." },
        { n: "Tamamland\u0131", x: "Yap\u0131 tamamland\u0131. Belirtti\u011fin konumda inceleyebilirsin; de\u011fi\u015fiklik istersen yaz." },
        { n: "Alan uygun de\u011fil", x: "Belirtti\u011fin konum yap\u0131 i\u00e7in uygun de\u011fil. Yeni bir koordinat payla\u015f\u0131rsan yeniden de\u011ferlendirece\u011fim." }
    ],
    admin: [
        { n: "Bilgi iste", x: "Konuyu inceleyebilmemiz i\u00e7in biraz daha ayr\u0131nt\u0131 payla\u015f\u0131r m\u0131s\u0131n?" },
        { n: "\u0130nceleniyor", x: "Talebin y\u00f6netim ekibine ula\u015ft\u0131 ve inceleniyor." },
        { n: "\u00c7\u00f6z\u00fcld\u00fc", x: "Konu \u00e7\u00f6z\u00fcme kavu\u015fturuldu. Ba\u015fka bir sorun olursa yeniden yazabilirsin." },
        { n: "Reddedildi", x: "Talebin de\u011ferlendirildi ancak mevcut kurallar \u00e7er\u00e7evesinde kabul edilemedi." }
    ]
};
var HOUR = 3600000;
// ---------------------------------------------------------------- arayuz durumu
var PW = 500;
var PH = 320;
// ---------------------------------------------------------------- kuyruk (personel)
var SORT_NAMES = { prio: "\u00d6ncelik", "new": "G\u00fcncel", old: "Eski" };
var SORT_NEXT = { prio: "new", "new": "old", old: "prio" };
```
