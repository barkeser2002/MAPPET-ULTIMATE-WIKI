# Çalışma B5: Geri sayım: 3, 2, 1, başla

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](geri-sayim-2.md)

**Düzey:** başlangıç · **Süre:** 20 dk · **Önce oku:** [gecikmeli çalıştırma](../../rehberler/zamanlama/gecikmeli-calistirma.md), [döngü kurma](../../rehberler/zamanlama/dongu-kurma.md)

## Görev

Oyuncunun ekranında 3'ten geriye sayan bir script yaz:

- Her saniye başlıkta bir sayı görünsün: 3, 2, 1, sonra "BAŞLA!".
- Her sayıda kısa bir ses çalsın; "BAŞLA!" sesi farklı olsun.
- Oyuncu sayım sırasında sunucudan çıkarsa script hata vermeden dursun.

## İpuçları

- Mappet'te bekleyen `while` döngüsü yazılmaz; sunucunun tamamı donar. Bekleme `c.scheduleScript(tick, fonksiyon)` ile yapılır.
- Fonksiyon kendini bir saniye sonraya yeniden zamanlarsa döngü olur. Yeniden zamanlamadığı an döngü biter.
- Bir saniye önceki oyuncu nesnesine güvenme. Adını sakla, her adımda `getServer().getPlayer(ad)` ile yeniden bul.

## Çözüm

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    say(c, String(p.getName()), 3);
}

function say(c, ad, kalan)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;                       // çıkmış: yeniden zamanlama, döngü biter

    p.sendTitleDurations(0, 15, 5);

    if (kalan <= 0)
    {
        p.sendTitle("§a§lBAŞLA!");
        p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1.0);

        return;
    }

    p.sendTitle("§e" + kalan);
    p.playStaticSound("minecraft:block.note.pling", 0.6, 1.0);

    c.scheduleScript(19, function (ctx)      // 19 + 1 = 20 tick
    {
        say(ctx, ad, kalan - 1);
    });
}
```
