# IstanbulBeyefendisi.js — üst seviye kod

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//   ISTANBUL BEYEFENDISI ANIMASYON PAKETI  v1   (Mappet Script)
//   Giris fonksiyonu: main
//
//   Saygin, vakur bir Istanbul beyefendisi: dik durus, eller arkada, olculu
//   adimlar, cep saatine bakis, sapka selami. Skin ve morph ayarlarin
//   aynen korunur, sadece poz degisir.
//
//   ANIMASYONLAR
//     Beklerken      : Dik ve vakur durus, eller arkada. Arada cep saatine bakar,
//                      arada sapkasini hafifce kaldirip selam verir, yana bakar.
//     Yururken       : Olculu, agirbasli adimlar, eller arkada.
//     Kosarken       : Telasli beyefendi: bir eliyle sapkasini tutar, tempolu adimlar.
//     Egilirken      : Nazik egilme, eller arkada, hafif one egik.
//     Havada asili   : Sakin, dik, eller arkada, hafif sallanis.
//     Ucarken        : Akici suzulus, eller arkada.
//     HIZLI ucarken  : Eller arkada, one yatik suzulus.
//     HIZLA YUKSELIRKEN / ALCALIRKEN : Bir eliyle sapkasini tutar.
//     CAKILIS        : "BEYEFENDI SELAMI": yere inince eli gogsunde derin bir selam.
//     Ayrica         : kalkis, ziplama (sapka tutarak), dusme, yuzme, yumusak inis
//
//   FONKSIYONLAR
//   main       Animasyon paketini ACAR / KAPATIR (kapatinca eski morph'una doner)
//   animTest   Tum animasyonlari sirayla (her biri ~3.5 sn) oynatir.
//
//   NOTLAR
//   * Blockbuster MODEL morphlarinda (alex / steve ve CustomPose destekleyenler)
//     calisir. Vanilla mob morphlarinda etki etmez.
//   * Eller arkada duruyorsa ama garip gorunuyorsa KOL_ARKA_X / KOL_ARKA_Y degerlerini
//     ayarla. Ters yone giden bir sey varsa ilgili SGN_ degerini -1 yap.
```
