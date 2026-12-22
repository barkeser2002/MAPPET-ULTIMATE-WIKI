# mask.js — üst seviye kod

[← mask.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  GRAND MASTER'IN MASKES\u0130  -  Mappet script (server-side)
//  Dosya adi: grand_master_mask.js
//
//  Efsane gucu: "Kendisi bir maskeye sahiptir. Bu maskeyi takan kisileri
//  GRAND MASTER goremez. Bu maskeyi takan kisiler GRAND MASTER'i 20
//  saniyeligine carptirabilir."
//
//  main(c)  -> Muhur Atolyesi / Guc Paneli GUI'sini acar
//  power(c) -> GUI acmadan gucu kullanir (bir tusa baglanabilir)
//  boot(c)  -> "oyuncu girisi" trigger'ina bagla; gozcu donguyu baslatir
//
//  Nasil calisir?
//   - Atolyeden envanterdeki herhangi bir esya "muhurlenir" (esyaya gizli
//     bir NBT isareti, ad, aciklama ve istege bagli parilti eklenir).
//   - Gozcu dongu, KAFASINDA muhurlu esya olan oyunculari izler. Maskeli biri
//     Grand Master'in bakis acisinda ve menzilinde ise Grand Master'in gozu
//     kararir (Kor etkisi): onu goremez.
//   - Maskeyi takan kisi, GUI'den (veya power) Grand Master'i carptirir:
//     secilen sure boyunca hareket edemez, kazamaz, vuramaz.
//
//  Turkce karakterler \u kodlariyla yazilidir, dosya kodlamasi fark etmez.
// =====================================================================
var CFG = {
    grandMasters: ["OyuncuAdi"],   // gozunden kaybolunan kisi(ler); GUI'den de degistirilebilir
    forgers: [],                  // muhur basabilecek oyuncular (+ Athena yoneticileri ve RP yetkilileri)
    owners: [],                   // ayarlari degistirebilen yoneticiler (+ Athena yoneticileri)
    hideMode: "blind",            // blind = Kor etkisi | invis = maskeli gorunmez olur | both | off
    range: 40,                    // menzil (blok)
```
