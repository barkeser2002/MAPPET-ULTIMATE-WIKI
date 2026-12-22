# athenarpmerkezi2.js — üst seviye kod

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
            { k: "kat", l: "Efsane tipi", t: "pick", o: ["Standart", "\u00d6zel (\u00fccretli)"] },
            { k: "ozellik", l: "\u00d6zellikler", t: "area", max: 400, req: true },
            { k: "ref", l: "Referans", t: "text", max: 120 }
        ]
    },
    build: {
        name: "\u0130n\u015fa Talebi", short: "\u0130n\u015fa", dept: "builder", color: TH.info,
        desc: "Code-Man yap\u0131s\u0131 ya da \u00f6zel efsane yap\u0131s\u0131 iste. Builder ekibi talebi \u00fcstlenir.",
        fields: [
            { k: "baslik", l: "Yap\u0131 ad\u0131", t: "text", max: 50, req: true, title: true },
            { k: "tur", l: "Yap\u0131 t\u00fcr\u00fc", t: "pick", o: ["Seri yap\u0131s\u0131", "\u00d6zel efsane yap\u0131s\u0131", "Genel / dekor"] },
            { k: "boyut", l: "Boyut", t: "pick", o: ["K\u00fc\u00e7\u00fck", "Orta", "B\u00fcy\u00fck", "Devasa"] },
            { k: "konum", l: "Konum", t: "coords", max: 40, req: true },
            { k: "aciklama", l: "A\u00e7\u0131klama", t: "area", max: 400, req: true },
            { k: "ref", l: "Referans", t: "text", max: 120 }
        ]
    },
    report: {
        name: "RP \u0130hlali \u015eikayeti", short: "\u015eikayet", dept: "mod", color: TH.bad,
        desc: "Low RP, meta ve benzeri RP kural ihlallerini RP Denetleyicilere bildir.",
        fields: [
            { k: "ihlal", l: "\u0130hlal t\u00fcr\u00fc", t: "pick", title: true, o: ["Low RP", "Meta Gaming", "Power Gaming", "Fail RP", "Karakter D\u0131\u015f\u0131 Konu\u015fma", "Kural D\u0131\u015f\u0131 Sava\u015f", "Taciz / Troll", "Di\u011fer"] },
            { k: "hedef", l: "Oyuncu", t: "player", max: 24, req: true, title: true },
```
