# amasyalimentalhistory.js — üst seviye kod

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](_ust-seviye-4.md)

```javascript
// ---------------------------------------------------------------------
//  OLAY KAYDI  (iki akış: önemli "o" ve rutin "r"; 40'lık parçalarda saklanır)
// ---------------------------------------------------------------------
var PARCA = 40;
// ---------------------------------------------------------------------
//  ANALİZ: aktivite grafiği, en çok gidilen yerler, en çok söylenen kelimeler
// ---------------------------------------------------------------------
var DURAK = ["için", "daha", "değil", "gibi", "kadar", "çok", "ama", "ben", "sen", "biz", "siz", "bir", "bu", "şu", "ile", "var", "yok", "evet", "nasıl", "neden", "tamam", "merhaba", "selam"];
// ---------------------------------------------------------------------
//  Çerçeve
// ---------------------------------------------------------------------
var NAV = [["bag", "Bağlantı"], ["film", "Film Ekranı"], ["dosya", "Kimlik Dosyası"], ["ani", "Anılar"], ["mud", "Müdahale"], ["arsiv", "Arşiv"], ["ayar", "Makine"]];
var HIZLAR = [["1x", 1.0], ["2x", 0.5], ["4x", 0.25]];
// ---- Sinematik mod: sahneler ekranda başlık olarak oynar ----
var KATKOD = { dogum: "§6", ani: "§d", olum: "§c", oldurme: "§6", ceza: "§c", rp: "§b", gorev: "§a", giris: "§9", cikis: "§9", sohbet: "§f", mekan: "§3", sifreli: "§8" };
```
