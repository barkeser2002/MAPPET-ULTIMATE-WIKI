# Örnek: Oyuncu istatistikleri

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](oyuncu-istatistik-2.md)

Oyuncunun kırdığı blokları, öldürdüğü yaratık ve oyuncuları ve ölümlerini sayar. `!profil` kendi sayılarını, `!profil <oyuncu>` çevrimiçi başka bir oyuncununkini gösterir. Sayılar `rp_istatistik` state'inde JSON olarak durur.

## Kurulum

1. `oyuncu-istatistik` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Aynı scripti şu tetikleyicilere ekle: `block_break` için `kirma`, `player_death` için `olum`, `entity_death` için `oldurme`, `player_logout` için `cikis`, `player_chat` için `profil`.
3. `server_tick` tetikleyicisine `main` fonksiyonuyla ekle, `Frequency` 600 olsun.
4. `block_break` içinde bölge koruma gibi scriptlerin varsa bu bloğu onlardan sonraya koy. Böylece iptal edilen kırmalar sayılmaz.

Denemek için birkaç blok kır ve `!profil` yaz.

## Kod

İndir: [oyuncu-istatistik.js](../../raw/ornekler/sunucu-rp/oyuncu-istatistik.js)

```javascript
// oyuncu-istatistik.js: kırılan blok, ölüm, öldürme sayar; bellekte biriktirip toplu kaydeder
// Tetikleyiciler: block_break -> kirma, player_death -> olum, entity_death -> oldurme,
//                 server_tick (Frequency 600) -> main, player_logout -> cikis, player_chat -> profil (!profil [oyuncu])

var KAYIT = "rp_istatistik";
var SURUM = 2;                     // kayıt biçimi değişince artır, yukselt() içine dönüşümü yaz

var BOS = { surum: SURUM, kirma: 0, olum: 0, oldurme: 0, oyuncuOldurme: 0 };
```
