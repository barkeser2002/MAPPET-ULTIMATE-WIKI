# codemandeath.js — üst seviye kod

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  OLUM HAPSI SISTEMI v2 (Mappet 1.12.2)
// ---------------------------------------------------------------------
//  Fonksiyonlar:
//   main    -> player_death   : oleni hapse atar (her olum +1 dk, max 10)
//   giris   -> player_login   : cikis yapip donen oyuncunun hapsini surdurur
//   cikis   -> player_logout  : kalan sureyi kaydeder
//   iptal   -> hapisten cikarir (sayac bozulmaz)
//   reset   -> oyuncunun sayacini ve hapsini sifirlar
//   resetall-> cevrimici herkesin sayacini ve hapsini sifirlar
// ---------------------------------------------------------------------
//  v1'e gore duzeltilenler:
//   - Sure sadece oyuncu cevrimiciyken akar; cikis/restart hapsi bitirmez
//     (eskiden cikis yapan oyuncu 1000 blok yukarida kor kaliyordu).
//   - Donuste dusme hasari sifirlaniyor (eskiden 10 dk boyunca biriken
//     dusme mesafesi yere inince oyuncuyu tekrar oldurebiliyordu).
//   - Hapisteyken tekrar olmek donus noktasini hapis konumuna cevirmiyor.
//   - Lav / bosluk / boguluma gibi olumlerde olum yerine degil dogma
//     noktasina donuluyor (tekrar tekrar olme dongusu engellendi).
//   - Her 2 tick'te calisan 'tp' + 'effect' komutlari kaldirildi; Mappet
//     API (setPosition / applyPotion / sendTitle) kullaniliyor, oyuncu
//     sadece hapis noktasindan kayarsa isinlaniyor.
//   - resetall calismiyordu (getPlayers yok -> getAllPlayers).
//   - Veriler sunucu state'inde (Mohist'te oyuncu state'i kaybolabiliyor).
// =====================================================================
 
var HAPIS_CFG = {
    yukseklikFarki: 1000,   // Oldugu yerin kac blok ustune alinsin
    baslangicDakika: 1,     // 1. olum: 1 dk
    eklenenDakika: 1,       // Her olumde +1 dk
    maksimumDakika: 10,     // En fazla 10 dk
```
