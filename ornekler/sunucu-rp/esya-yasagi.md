# Örnek: Eşya yasağı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](esya-yasagi-2.md)

Üç saniyede bir bütün oyuncuların envanterine bakar. Listedeki eşyaları ve büyü seviyesi 10'dan yüksek olanları siler, oyuncuya nedenini söyler, çevrimiçi yetkililere haber verir. Yetkililere ve yaratıcı moddakilere dokunmaz.

## Kurulum

1. Mappet panelinde `esya-yasagi` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `YASAK` listesini kendi sunucuna göre düzenle.
3. Ayarlardaki `server_tick` tetikleyicisine script bloğu ekle: script `esya-yasagi`, fonksiyon `main`, Frequency 60.

Denemek için yetkisiz bir hesaba hayatta kalma modunda TNT ver. En geç üç saniye içinde kaybolur.

## Kod

İndir: [esya-yasagi.js](../../raw/ornekler/sunucu-rp/esya-yasagi.js)

```javascript
// esya-yasagi.js: yasak eşyayı envanterden alır, yetkililere bildirir
// Tetikleyici: server_tick (Frequency 60) -> main

var YASAK = {
    "minecraft:tnt": "Patlayıcı",
    "minecraft:tnt_minecart": "Patlayıcı",
    "minecraft:end_crystal": "Patlayıcı",
    "minecraft:lava_bucket": "Lav kovası",
    "minecraft:bedrock": "Yaratıcı bloğu",
    "minecraft:command_block": "Yaratıcı bloğu"
};

var EN_YUKSEK_BUYU = 10;           // üstündeki seviye hile ile üretilmiş sayılır

// Eşyanın büyüleri "ench", büyülü kitabınkiler "StoredEnchantments" listesindedir
function asiriBuyu(e)
{
    var veri = e.getData();

    return ["ench", "StoredEnchantments"].some(function (ad)
    {
        var l = veri.getList(ad);

        for (var i = 0; i < l.size(); i++) if (Math.abs(l.getCompound(i).getInt("lvl")) > EN_YUKSEK_BUYU) return true;

        return false;
    });
}
```
