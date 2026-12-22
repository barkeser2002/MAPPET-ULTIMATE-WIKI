# Örnek: Susturma ve uyarı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](susturma-uyari-2.md)

Yetkili `!sustur <oyuncu> <dakika> <sebep>` ile susturur, `!konustur <oyuncu>` ile açar, `!uyar <oyuncu> <sebep>` ile uyarır. Üçüncü uyarı 30 dakikalık susturmaya dönüşür. `!sicil <oyuncu>` son sekiz kaydı tarihi ve cezayı veren yetkiliyle gösterir.

## Kurulum

1. Mappet panelinde `susturma-uyari` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `player_chat` tetikleyicisine script bloğu ekle: script `susturma-uyari`, fonksiyon `main`. Bu bloğu listenin en başına taşı.
3. Aynı tetikleyiciye ikinci bir blok ekle: script `susturma-uyari`, fonksiyon `son`. Bunu bütün komut scriptlerinin altına, [sohbet kanalları](sohbet-kanallari.md) varsa onun hemen üstüne koy.
4. Kendini yetkili yap: `/mp state set <oyuncu> rp_yetkili 1`.

Denemek için kendini `!sustur <adın> 1 deneme` ile sustur. Normal mesajın ve `!ooc` engellenir, `!konustur` çalışmaya devam eder.

## Kod

İndir: [susturma-uyari.js](../../raw/ornekler/sunucu-rp/susturma-uyari.js)

```javascript
// susturma-uyari.js: süreli susturma, uyarı ve oyuncu sicili
// Tetikleyiciler: player_chat -> main (sohbet zincirinde EN BAŞTA), player_chat -> son (sohbet-kanallari'ndan hemen önce)
// Komutlar: !sustur <oyuncu> <dakika> <sebep>, !konustur <oyuncu>, !uyar <oyuncu> <sebep>, !sicil <oyuncu>

var UYARI_SINIRI = 3;              // bu kadar uyarı gelince otomatik susturma
var OTOMATIK_DK = 30;
var SICIL_BOYU = 20;               // oyuncu başına saklanan kayıt
```
