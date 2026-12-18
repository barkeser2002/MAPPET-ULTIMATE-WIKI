# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 17/19 · [önceki](_ust-seviye-16.md) · [sonraki](_ust-seviye-18.md)

```javascript
    ',ShadowOption:0,Abilities:[],Updates:1b,HP:2000,Attack:"null",Hostile:1b},Name:"blockbuster.fred",ForcedSettings:1b}';
// ============================================================================
//  OTOMATIK TUS KURULUMU  (yeni Mappet: getHotkeys / setHotkey / removeHotkey)
// ============================================================================
// Her yetenek tusu kendi fonksiyonuna baglanir: tus_blink, tus_main ... (script = doom).
// Boylece hangi tusun hangi yetenek oldugu sunucu ayarlarinda durur; tus panelden baska bir tusa
// tasinsa bile calisir ve HUD'daki harf ona gore guncellenir. Eski "tus" kayitlari da calismaya devam eder.
var TUS_ON = "tus_";
var TUS_SON = { t: 0 };          // otomatik denetimin son zamani (ms)
// ============================================================================
//  GIRIS NOKTALARI
// ============================================================================
// Tusa baglanabilen fonksiyonlar
var TUS_ISLEV = {
    main: main, modAc: modAc, modKapat: modKapat, panel: panel, ucus: ucus, hiz: hiz,
    blink: blink, shock: shock, blast: blast, kalkan: kalkan, doombot: doombot, botGeri: botGeri,
    telekinezi: telekinezi, firlat: firlat, portal: portal, bolt: bolt, lanet: lanet, isin: isin, ulti: ulti
};
// ============================================================================
//  HEDEF BULMA ve YOL IZLEME
// ============================================================================
// ============================================================================
//  YETENEKLERIN ORTAK YARDIMCILARI
// ============================================================================
var IKSIR = {};
// ============================================================================
//  UCUS  (fonksiyonlar: ucus, hiz)
```
