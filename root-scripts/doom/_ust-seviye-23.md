# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 23/26 · [önceki](_ust-seviye-22.md) · [sonraki](_ust-seviye-24.md)

```javascript
//   SHIFT + sag tik     Ucus: hiz kademesi, Doombot: geri cagir, Telekinezi: firlat, digerleri: secim menusu
//   Q (esyayi at)       secim menusu (esya dusmez)
// Esya sayisi kalan bekleme suresidir (saniye); 1 = hazir. Mod kapaninca yedek geri konur, yetenek esyalari silinir.
// Modu tussuz acmak: /mp script exec @p doom esya  ->  "Doom Cekirdegi" (sag tik: mod ac / kapa, SHIFT: panel).
var CUBUK = ["ucus", "blink", "shock", "blast", "kalkan", "bot", "tk", "portal", "bolt", "lanet", "isin", "ulti"];
var CUBUK_ORTA = 4;
var UCUS_BILGI = { id: "ucus", fn: "ucus", harf: "", ad: "Ucus", kisa: "Ucus", tur: "T", bedel: 3, bekleme: 0, acKapa: true,
    bilgi: "Ucmayi acar / kapar, ucarken Tech harcar. SHIFT + sag tik: hiz kademesi (1, 2, 3)." };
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
```
