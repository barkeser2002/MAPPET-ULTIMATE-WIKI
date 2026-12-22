# Örnek: Blok günlüğü

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](blok-gunlugu-2.md)

Sandık, shulker kutusu, fırın, huni ve kapılara dokunanları ve onları kıranları kaydeder. Yetkili bloğa bakıp `!kayit` yazınca son on kaydı görür. Kırılmış bir sandığın yeri `!kayit <x> <y> <z>` ile sorulur, `!kayit temizle` bütün kayıtları siler.

## Kurulum

1. Mappet panelinde `blok-gunlugu` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `block_interact` tetikleyicisine script bloğu ekle: script `blok-gunlugu`, fonksiyon `dokunma`.
3. `block_break` tetikleyicisine aynı scripti `kirma` fonksiyonuyla ekle.
4. `player_chat` tetikleyicisine aynı scripti `main` fonksiyonuyla ekle.
5. [Bölge koruması](bolge-koruma.md) gibi iptal eden scriptler varsa ilk iki bloğu onların altına koy. Yoksa engellenen denemeler de "açtı" diye yazılır.

Denemek için bir sandık aç, sonra ona bakıp yetkili hesapla `!kayit` yaz.

## Kod

İndir: [blok-gunlugu.js](../../raw/ornekler/sunucu-rp/blok-gunlugu.js)

```javascript
// blok-gunlugu.js: sandık ve kapılara kim dokundu, kim kırdı; yetkili bakarak sorar
// Tetikleyiciler: block_interact -> dokunma, block_break -> kirma, player_chat -> main (!kayit)

var IZLENEN = /chest|shulker_box|barrel|furnace|hopper|_door$/;
var BLOK_BASI = 10;                // blok başına saklanan son kayıt
var SAKLA_GUN = 7;

function anahtar(boyut, x, y, z)
{
    return "blokg." + boyut + "." + x + "_" + y + "_" + z;
}

function oku(c, a)
{
    var sinir = Date.now() - SAKLA_GUN * 86400000;

    try { return JSON.parse(String(c.getServer().getStates().getString(a)) || "[]").filter(function (k) { return k.an > sinir; }); }
    catch (e) { return []; }
}
```
