# Örnek: Şifreli kapı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](sifreli-kapi-3.md) · [sonraki](sifreli-kapi-5.md)

## Kod (devam)

```javascript
function durum(w, k, acik)
{
    var b = w.getBlock(k[0], k[1], k[2]);

    if (b === null || String(b.getBlockId()) !== "minecraft:iron_door") return;
    if ((b.getMeta() & 8) === 8) { durum(w, [k[0], k[1] - 1, k[2]], acik); return; }      // üst yarı yazılmışsa bir aşağısı

    var meta = acik ? (b.getMeta() | 4) : (b.getMeta() & 11);

    w.setBlock(mappet.createBlockState("minecraft:iron_door", meta), k[0], k[1], k[2]);
    w.playSound(acik ? "minecraft:block.iron_door.open" : "minecraft:block.iron_door.close", k[0], k[1], k[2], 1, 1);
}
```

## Ayarlar

- `KAPILAR`: anahtar `"x,y,z"` biçiminde, boşluksuz. `sifre` tırnak içinde yazılan en çok 8 rakamdır.
- `ACIK_TICK`: kapının açık kaldığı süre, 20 tick bir saniyedir.
- `DENEME`, `KILIT_MS`: kaç yanlıştan sonra kaç milisaniye beklenir.

## Nasıl çalışır

- Doğru şifre oyuncunun bilgisayarına hiç gitmez. Ekrandaki yıldızlar da sunucudaki kayıttan yazılır ve doğrulama sunucuda yapılır.
- Bir kapı iki bloktur. Alt yarının meta değerinde 4 biti açık demektir, üst yarı ise 8 ve üstüdür. Bu yüzden `| 4` açar, `& 11` yalnız o biti siler ve kapının yönünü korur.
- Yanlış sayısı ve kilit oyuncunun state'inde durur. Menüyü kapatmak ya da oyundan çıkıp girmek onları sıfırlamaz.
- Kapı açıkken başka biri de şifreyi girerse süre baştan başlar. Eski kapanış çağrısı `sira` tutmadığı için bir şey yapmaz.

## Geliştirme fikirleri

- Polis kapılarında şifre yerine `rp_meslek` denetle.
- Şifreyi oyun içinden değiştirmek için `KAPILAR` tablosunu sunucu state'ine taşı.
