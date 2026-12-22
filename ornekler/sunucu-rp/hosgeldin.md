# Örnek: Hoş geldin ve başlangıç paketi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](hosgeldin-2.md)

Oyuncu sunucuya girince ekranında sunucu adını gösterir ve sohbete çevrimiçi oyuncu sayısını yazar. İlk kez girene `PAKET` listesindeki eşyaları verir. Giriş ve çıkış bütün oyunculara duyurulur.

## Kurulum

1. Mappet panelinde `hosgeldin` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `player_login` tetikleyicisine script bloğu ekle: script `hosgeldin`, fonksiyon `main`.
3. `player_logout` tetikleyicisine aynı scripti `cikis` fonksiyonuyla ekle.

Denemek için sunucudan çıkıp gir. Paketi yeniden almak istersen önce `/mp state clear <oyuncu> rp_ilk_giris` yaz.

## Kod

İndir: [hosgeldin.js](../../raw/ornekler/sunucu-rp/hosgeldin.js)

```javascript
// hosgeldin.js: giriş karşılaması, ilk girişte başlangıç paketi, giriş ve çıkış duyurusu
// Tetikleyiciler: player_login -> main, player_logout -> cikis

var SUNUCU_ADI = "Benim Sunucum";

var PAKET = [
    ["minecraft:stone_sword", 1],
    ["minecraft:bread", 16],
    ["minecraft:torch", 32]
];
```
