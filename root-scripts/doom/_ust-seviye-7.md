# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 7/19 · [önceki](_ust-seviye-6.md) · [sonraki](_ust-seviye-8.md)

```javascript
    botCan:          60,
    botHasar:        6,
    botHiz:          1.25,
    // --- PORTAL ---
    portalYaricap:   1.25,
    portalUzak:      3.5,        // onune kac blok uzaga acilir
    portalBagisik:   20,         // gecen varlik kac tick tekrar gecemez
    // --- MYSTIC BOLT ---
    boltHasar:       5,
    boltAralik:      3,          // acikken kac tick'te bir atar
    // --- DEATH RAY ---
    isinBedel:       1.0,        // tick basina Tech VE Magic (100 enerji = 5 saniye)
    isinHasar:       7,          // her 5 tick'te
    isinBlokKir:     true,       // isin bloklari parcalar
    isinOnarSn:      12,         // kirilan bloklar kac saniye sonra geri gelir (0 = kalici)
    isinKirma:       ["minecraft:bedrock", "minecraft:obsidian", "minecraft:barrier",
                      "minecraft:end_portal_frame", "minecraft:end_portal", "minecraft:portal",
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
```
