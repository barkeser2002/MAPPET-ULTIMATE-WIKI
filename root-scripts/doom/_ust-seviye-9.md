# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 9/26 · [önceki](_ust-seviye-8.md) · [sonraki](_ust-seviye-10.md)

```javascript
      bilgi: "Seri numarali kopyalarin 90 saniye boyunca senin icin savasir. Geri cagirma: botGeri." },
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
// LWJGL tus kodlari (Mappet tus tetikleyicisi c.getValue("key") ile bunu yollar)
var TUS_KOD = {
    A: 30, B: 48, C: 46, D: 32, E: 18, F: 33, G: 34, H: 35, I: 23, J: 36, K: 37, L: 38, M: 50,
    N: 49, O: 24, P: 25, Q: 16, R: 19, S: 31, T: 20, U: 22, V: 47, W: 17, X: 45, Y: 21, Z: 44,
    "1": 2, "2": 3, "3": 4, "4": 5, "5": 6, "6": 7, "7": 8, "8": 9, "9": 10, "0": 11,
```
