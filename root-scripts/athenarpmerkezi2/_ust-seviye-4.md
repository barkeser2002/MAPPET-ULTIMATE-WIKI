# athenarpmerkezi2.js — üst seviye kod

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
            { k: "zaman", l: "Zaman / b\u00f6lge", t: "text", max: 60 },
            { k: "olay", l: "Olay", t: "area", max: 400, req: true },
            { k: "kanit", l: "Kan\u0131t", t: "text", max: 120 }
        ]
    },
    support: {
        name: "Destek / \u0130tiraz", short: "Destek", dept: "admin", color: TH.violet,
        desc: "\u00d6neri, hata bildirimi, ceza itiraz\u0131 veya \u00f6deme konular\u0131nda y\u00f6neticilere ula\u015f.",
        fields: [
            { k: "konu", l: "Konu", t: "pick", title: true, o: ["\u00d6neri", "Hata bildirimi", "Ceza itiraz\u0131", "\u00d6deme / sat\u0131n alma", "Di\u011fer"] },
            { k: "baslik", l: "Ba\u015fl\u0131k", t: "text", max: 50, req: true, title: true },
            { k: "aciklama", l: "A\u00e7\u0131klama", t: "area", max: 400, req: true }
        ]
    }
};
// ---------------------------------------------------------------- durumlar, oncelikler
var STATUS = {
    open: { name: "A\u00e7\u0131k", color: TH.info },
    prog: { name: "\u0130nceleniyor", color: TH.warn },
    wait: { name: "Beklemede", color: TH.violet },
    done: { name: "\u00c7\u00f6z\u00fcld\u00fc", color: TH.ok },
    rej: { name: "Reddedildi", color: TH.bad },
    cancel: { name: "\u0130ptal", color: TH.dim }
};
var STATUS_KEYS = ["open", "prog", "wait", "done", "rej", "cancel"];
var PRIO_KEYS = ["low", "normal", "high", "urgent"];
var PRIO_INFO = {
    low: { name: "D\u00fc\u015f\u00fck", color: TH.dim, w: 0 },
    normal: { name: "Normal", color: TH.mute, w: 1 },
    high: { name: "Y\u00fcksek", color: TH.warn, w: 2 },
    urgent: { name: "Acil", color: TH.bad, w: 3 }
};
```
