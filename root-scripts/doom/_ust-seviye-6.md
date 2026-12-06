# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 6/9 · [önceki](_ust-seviye-5.md) · [sonraki](_ust-seviye-7.md)

```javascript
    { id: "tk",     fn: "telekinezi", harf: "", ad: "Telekinesis", kisa: "Telekin.", tur: "M",  bedel: 6,  bekleme: 10, acKapa: true,
      bilgi: "Baktigin varliklari imlecine hapseder. Fare tekerlegi: yaklastir / uzaklastir. Firlatma: firlat." },
    { id: "portal", fn: "portal",     harf: "", ad: "Portal",      kisa: "Portal",   tur: "M",  bedel: 10, bekleme: 6,
      bilgi: "1. cagri A, 2. cagri B, 3. cagri ikisini kapatir. Mermi ve isin de gecer." },
    { id: "bolt",   fn: "bolt",       harf: "", ad: "Mystic Bolt", kisa: "M. Bolt",  tur: "M",  bedel: 4,  bekleme: 3,  surekli: true,
      bilgi: "Acikken seri buyu mermisi atar. Cok Magic tuketir." },
    { id: "lanet",  fn: "lanet",      harf: "", ad: "Curse",       kisa: "Curse",    tur: "M",  bedel: 20, bekleme: 240,
      bilgi: "Baktigin zemine lanet cemberi cizer: icindekiler yavaslar, hasar alir." },
    { id: "isin",   fn: "isin",       harf: "", ad: "Death Ray",   kisa: "D. Ray",   tur: "TM", bedel: 6,  bekleme: 20, surekli: true,
      bilgi: "Acikken varliklarin icinden gecen, blok parcalayan isin atar." },
    { id: "ulti",   fn: "ulti",       harf: "", ad: "Judgment",    kisa: "Judgment", tur: "TM", bedel: 80, bekleme: 1200,
      bilgi: "Ulti: hedefi zincire vurur, botlar toplanir, hukum iner." }
];
// Renkler (reddust icin 0-1; kirmizi asla tam 0 olmaz)
var RENK = {
    yesil:   [0.05, 1.0, 0.45],
    acik:    [0.55, 1.0, 0.8],
    turkuaz: [0.01, 0.9, 0.85],
    mavi:    [0.15, 0.6, 1.0],
    beyaz:   [1.0, 1.0, 1.0],
    koyu:    [0.02, 0.4, 0.2],
    gri:     [0.55, 0.6, 0.6]
};
// Anlik durum: uuid -> nesne. Sunucu kapaninca silinir (enerji dolu baslar).
var RT = {};
var PT = {};
// ============================================================================
//  KUCUK YARDIMCILAR
```
