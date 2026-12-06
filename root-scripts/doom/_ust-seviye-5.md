# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 5/9 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
                      "minecraft:command_block", "minecraft:structure_block"],
    // --- CURSE ---
    lanetYaricap:    5,
    lanetSure:       160,        // tick
    lanetHasar:      2,          // her 10 tick'te
    lanetYavas:      3,          // yavaslik seviyesi (0 = I)
    // --- JUDGMENT ---
    ultiHasar:       80,
    ultiAlan:        7,          // patlama yaricapi
    ultiAlanHasar:   14
};
// fn: yetenegi calistiran fonksiyonun adi | harf: HUD'da gorunecek tus etiketi (bos = gosterme)
// tur: "T" Tech, "M" Magic, "TM" ikisi | bedel: kullanirken dusen enerji | bekleme: tick
// surekli: ilk cagri baslatir, ikinci cagri (ya da tusu birakmak) bitirir | acKapa: bir cagri acar, bir cagri kapatir
var YET = [
    { id: "blink",  fn: "blink",      harf: "", ad: "Blink",       kisa: "Blink",    tur: "M",  bedel: 10, bekleme: 8,
      bilgi: "Baktigin yere aninda isinlanirsin. Portala bakarsan icinden gecersin." },
    { id: "shock",  fn: "shock",      harf: "", ad: "Shock",       kisa: "Shock",    tur: "T",  bedel: 12, bekleme: 16,
      bilgi: "Baktigin hedefe elektrik verir, yakindakilere seker." },
    { id: "blast",  fn: "blast",      harf: "", ad: "Blast",       kisa: "Blast",    tur: "T",  bedel: 20, bekleme: 30, surekli: true,
      bilgi: "Ilk cagri: elinde enerji birikir. Ikinci cagri ya da tusu birakmak: patlayan top firlar." },
    { id: "kalkan", fn: "kalkan",     harf: "", ad: "Force Field", kisa: "F. Field", tur: "T",  bedel: 5,  bekleme: 10, acKapa: true,
      bilgi: "Enerji kalkani: %80 az hasar, yaklasani iter. Tech bitince kirilir." },
    { id: "bot",    fn: "doombot",    harf: "", ad: "Doombot",     kisa: "Doombot",  tur: "T",  bedel: 30, bekleme: 300,
      bilgi: "Seri numarali kopyalarin 90 saniye boyunca senin icin savasir. Geri cagirma: botGeri." },
```
