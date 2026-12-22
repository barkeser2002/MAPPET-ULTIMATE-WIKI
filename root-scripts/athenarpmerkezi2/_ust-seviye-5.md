# athenarpmerkezi2.js — üst seviye kod

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
// ---------------------------------------------------------------- yanit sablonlari
var TEMPLATES = {
    mod: [
        { n: "Kan\u0131t iste", x: "\u015eikayetini inceleyebilmem i\u00e7in ekran g\u00f6r\u00fcnt\u00fcs\u00fc, sohbet kayd\u0131 veya olay\u0131n ge\u00e7ti\u011fi saat gibi bir kan\u0131t payla\u015f\u0131r m\u0131s\u0131n?" },
        { n: "\u0130nceleniyor", x: "\u015eikayetin al\u0131nd\u0131 ve inceleniyor. Sonucu buradan bildirece\u011fiz." },
        { n: "Uyar\u0131 verildi", x: "\u0130nceleme sonucunda ilgili oyuncuya kurallar do\u011frultusunda gerekli i\u015flem uyguland\u0131. Bildirimin i\u00e7in te\u015fekk\u00fcrler." },
        { n: "\u0130hlal yok", x: "\u0130ncelemede RP kurallar\u0131na ayk\u0131r\u0131 bir durum tespit edilmedi. Farkl\u0131 bir sorun ya\u015farsan yeniden bildirebilirsin." }
    ],
    rp: [
        { n: "Bilgi iste", x: "Item talebini haz\u0131rlayabilmem i\u00e7in efsanenin \u00f6zelliklerini ve referans g\u00f6rselini biraz daha detayland\u0131r\u0131r m\u0131s\u0131n?" },
        { n: "\u00dcretimde", x: "Talebin onayland\u0131 ve item \u00fcretim a\u015famas\u0131nda. Haz\u0131r olunca buradan haber verece\u011fim." },
        { n: "Teslim edildi", x: "Itemin haz\u0131rland\u0131 ve envanterine teslim edildi. \u0130yi roller dilerim." },
        { n: "Uygun de\u011fil", x: "Bu talep efsanenin g\u00fc\u00e7 dengesine veya sunucu kurallar\u0131na uymad\u0131\u011f\u0131 i\u00e7in kabul edilemiyor." }
    ],
    builder: [
        { n: "Referans iste", x: "Yap\u0131y\u0131 do\u011fru in\u015fa edebilmem i\u00e7in referans g\u00f6rsel ya da daha ayr\u0131nt\u0131l\u0131 bir a\u00e7\u0131klama payla\u015f\u0131r m\u0131s\u0131n?" },
```
