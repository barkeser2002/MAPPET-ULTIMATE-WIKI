# zihingucu.js — üst seviye kod

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  ZIHIN GUCU v2  -  Telepati: Oku  \u2022  Fisilda  \u2022  Koru   (Mappet 1.12.2)
//  Script adi: zihin_gucu   (Mappet panelinde sonuna .js yazma)
//
//  YENILIKLER (v2)
//   * ZIHIN RADARI: yakindaki zihinleri radarda gor, noktaya TIKLAYARAK sec.
//   * KADEMELI OKUMA: yuzey (niyet) -> derin (can, esya, duygu) -> tam (odagi, dusunce).
//     Zihin gucun yukseldikce derinlige daha hizli inersin.
//   * VURUSA KALAN SURE: hedef sana kosuyorsa "Vurusa 0.8 sn" geri sayimi.
//   * KALKAN MODLARI:  DUVAR (engeller) | YANILSAMA (okuyan sahte seyler gorur,
//     fark etmez) | AYNA (engeller + okuyani sersemletir ve kimligini aciga cikarir).
//   * ZIHIN PATLAMASI: seni okuyanlarin baglantisini koparir, yakindakileri sersemletir.
//   * ZIHNIMI TARA: seni su an kimin okudugunu ogren (guc ustunlugune gore).
//   * ZIHIN BAGI: iki oyuncu karsilikli onayla bag kurar; birbirinizin can ve
//     konumunu pusula oklariyla surekli hissedersiniz. Kalkani gecer.
//
//  ZIHIN GUCU (1-5): iki zihin karsilasinca guc yuksek olan ustun gelir.
//  Belirli oyunculara guc vermek icin:   var POWER = { "Oyuncu1": 5, "Oyuncu2": 4 };
//
//  GIRIS NOKTALARI (item / tus / komut blogu / katilma tetikleyicisine bagla)
//     main(c)          -> paneli acar
//     zihin_oku(c)     -> bakilan canliyi okumaya baslar
//     zihin_bitir(c)   -> okumayi bitirir
//     zihin_kalkan(c)  -> kalkani ac / kapat
//     zihin_dalga(c)   -> zihin patlamasi
//     zihin_tara(c)    -> kendi zihnini tara
//     zihin_yanit(c)   -> son mesaji gonderene yanit paneli
//     zihin_kabul(c)   -> gelen zihin bagi istegini kabul et
```
