# Hata avı H6: Başkasının hedefine giden yetenek

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ortak-degisken-2.md)

**Düzey:** orta · **Konu:** [ayar dosyası](../../rehberler/temeller/ayar-dosyasi.md), [state temelleri](../../rehberler/veri-saklama/state-temelleri.md)

## Hatalı kod

```javascript
var isaretli = null;
var kullanim = 0;

// eğilerek tıkla: baktığını işaretle. Düz tıkla: işaretlinin yanına ışınlan.
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (p.isSneaking())
    {
        var isin = p.rayTrace(30);

        if (isin && isin.isEntity()) { isaretli = isin.getEntity(); p.sendActionBar("§eİşaretlendi."); }

        return;
    }

    if (isaretli === null) { p.sendActionBar("§7Önce birini işaretle."); return; }

    var hp = isaretli.getPosition();

    p.setPosition(hp.x, hp.y, hp.z);
    kullanim += 1;
    p.sendActionBar("§a" + kullanim + ". ışınlanman");
}
```

## Belirti

Tek başına denerken kusursuz. Sunucuda iki oyuncu aynı eşyayı kullanınca biri, ötekinin işaretlediği hedefe ışınlanıyor. Sayaç herkes için ortak artıyor. Sunucu yeniden başlayınca işaret ve sayaç sıfırlanıyor.

## İpucu

`isaretli` değişkeni nerede yaşıyor ve kaç tane var?

## Neden

Script tek bir kez yüklenir ve bellekte durur (ayar dosyasında `Unique` açık). En üstteki `var` değişkenleri o tek kopyaya aittir; scripti kim çalıştırırsa çalıştırsın aynı değişkeni okur ve yazar. Oyuncu başına ayrı değişken diye bir şey yoktur.

İkinci sorun: değişken bir varlık nesnesi tutuyor. Hedef ölüp yeniden doğduğunda ya da çıkıp girdiğinde bu nesne eskir, bkz. [H9](bayat-oyuncu.md).
