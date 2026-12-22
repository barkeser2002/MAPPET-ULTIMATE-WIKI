# amasyalimentalhistory.js — üst seviye kod

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//   mhAni     -> Karakter Anı Defteri (herkes kendi anılarını yazar)
//   mhGiris   -> Oyuncu girişi tetikleyicisi   (KAYIT için şart)
//   mhCikis   -> Oyuncu çıkışı tetikleyicisi
//   mhOlum    -> Oyuncu ölümü tetikleyicisi
//   mhChat    -> Chat tetikleyicisi
//   mhBagla   -> (isteğe bağlı) Hızlı: baktığın kişiyi makineye bağla
//   mhKes     -> (isteğe bağlı) Hızlı: bağlantıyı kes
//   mhSinemaDur -> (isteğe bağlı) Sinematik modu durdurur
//   mhAcil    -> Yönetici acil durum: tüm bağlantıları keser
//
//   Dosyanın başındaki AYAR bölümünden süreler, kalkanlar ve bölgeler düzenlenir.
// =====================================================================
var SAHIPLER = ["oyuncuadi"];          // SADECE bu nick makineyi kullanabilir (küçük harf yaz)
var AYAR = {
    operatorYonetimi: false,          // false: SADECE SAHIPLER kullanır. true: panelden başkalarına da yetki verilebilir
    operatorler: [],                  // (operatorYonetimi açıksa) makineyi kullanabilen ek isimler (küçük harf)
    anilarHerkes: true,               // herkes kendi Karakter Anı Defterini kullanabilsin mi (makine yine sadece sahibin)
    makineSeviye: 2,                  // varsayılan makine gücü (1-3); panelden yöneticiler değiştirir
    taramaSn: 12,                     // tarama süresi (seviye yükseldikçe kısalır)
    bagKurmaMenzil: 6,                // "Baktığım kişi" ile bağlama menzili
    bagMenzil: 10,                    // bağlantı sürerken denek en fazla kaç blok uzaklaşabilir
    maxBagSn: 300,                    // bir bağlantı en fazla bu kadar sürer
```
