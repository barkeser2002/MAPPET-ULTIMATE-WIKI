# Örnek: Susuzluk

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](susuzluk-2.md)

Her oyuncuya 100 üzerinden bir su değeri verir ve `rp_su` state'inde saklar. Su zamanla azalır, koşarken iki kat hızlı düşer. 40'ın altında ekranda gösterge çıkar, 20'nin altında oyuncu yavaşlar, sıfırda can kaybeder. Su şişesine sağ tık değeri doldurur.

## Kurulum

1. `susuzluk` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `server_tick` tetikleyicisine script bloğu ekle: script `susuzluk`, fonksiyon `main`, `Frequency` 100.
3. `player_item_interact` tetikleyicisine aynı scripti `ic` fonksiyonuyla ekle.
4. `player_respawn` tetikleyicisine `dogus` fonksiyonuyla ekle.

Denemek için hayatta kalma moduna geç, `/mp state set <oyuncu> rp_su 30` yaz ve beş saniye bekle. Gösterge çıkınca eline su şişesi alıp sağ tıkla.

## Kod

İndir: [susuzluk.js](../../raw/ornekler/sunucu-rp/susuzluk.js)

```javascript
// susuzluk.js: zamanla azalan su değeri; su şişesi içince dolar, bitince yavaşlatır ve can götürür
// Tetikleyiciler: server_tick (Frequency 100) -> main, player_item_interact -> ic, player_respawn -> dogus

var AZALMA = 0.5;                  // beş saniyede giden su (100 su yaklaşık 16 dakika)
var KOSU_CARPANI = 2;
var SISE = 35;                     // bir şişe suyun verdiği

// Kaydı olmayan dolu sayılır: scripti kurduğunda oyunda olanlar susuz başlamasın
function suOku(st)
{
    return st.has("rp_su") ? st.getNumber("rp_su") : 100;
}
```
