# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 7/11 · [önceki](_ust-seviye-6.md) · [sonraki](_ust-seviye-8.md)

```javascript
    { id: "shock",  fn: "shock",      harf: "", ad: "Shock",       kisa: "Shock",    tur: "T",  bedel: 12, bekleme: 16,
      bilgi: "Baktigin hedefe elektrik verir, yakindakilere seker." },
    { id: "blast",  fn: "blast",      harf: "", ad: "Blast",       kisa: "Blast",    tur: "T",  bedel: 20, bekleme: 30, surekli: true,
      bilgi: "Ilk cagri: elinde enerji birikir. Ikinci cagri ya da tusu birakmak: patlayan top firlar." },
    { id: "kalkan", fn: "kalkan",     harf: "", ad: "Force Field", kisa: "F. Field", tur: "T",  bedel: 5,  bekleme: 10, acKapa: true,
      bilgi: "Enerji kalkani: %80 az hasar, yaklasani iter. Tech bitince kirilir." },
    { id: "bot",    fn: "doombot",    harf: "", ad: "Doombot",     kisa: "Doombot",  tur: "T",  bedel: 30, bekleme: 300,
      bilgi: "Seri numarali kopyalarin 90 saniye boyunca senin icin savasir. Geri cagirma: botGeri." },
    { id: "tk",     fn: "telekinezi", harf: "", ad: "Telekinesis", kisa: "Telekin.", tur: "M",  bedel: 6,  bekleme: 10, acKapa: true,
      bilgi: "Baktigin varliklari imlecine hapseder. Fare tekerlegi: yaklastir / uzaklastir. Firlatma: firlat." },
    { id: "portal", fn: "portal",     harf: "", ad: "Portal",      kisa: "Portal",   tur: "M",  bedel: 10, bekleme: 6,
      bilgi: "1. cagri A, 2. cagri B, 3. cagri ikisini kapatir. Mermi ve isin de gecer." },
    { id: "bolt",   fn: "bolt",       harf: "", ad: "Mystic Bolt", kisa: "M. Bolt",  tur: "M",  bedel: 4,  bekleme: 3,  surekli: true,
      bilgi: "Acikken seri buyu mermisi atar. Cok Magic tuketir." },
    { id: "lanet",  fn: "lanet",      harf: "", ad: "Curse",       kisa: "Curse",    tur: "M",  bedel: 20, bekleme: 240,
      bilgi: "Baktigin zemine lanet cemberi cizer: icindekiler yavaslar, hasar alir." },
```
