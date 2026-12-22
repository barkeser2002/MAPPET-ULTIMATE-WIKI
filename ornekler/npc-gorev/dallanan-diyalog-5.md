# Örnek: Dallanan diyalog penceresi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](dallanan-diyalog-4.md)

## Kod (devamı)

```javascript
// red_flower'ın başka çiçekleri de var, gelincik meta 0 olanıdır
function uyar(y, id)
{
    return !y.isEmpty() && String(y.getItem().getId()) === id && y.getMeta() === 0;
}

function say(p, id)
{
    var env = p.getInventory(), toplam = 0;

    for (var i = 0; i < env.size(); i++)
    {
        var y = env.getStack(i);

        if (uyar(y, id)) toplam += y.getCount();
    }

    return toplam;
}

function al(p, id, adet)
{
    var env = p.getInventory();

    for (var i = 0; i < env.size() && adet > 0; i++)
    {
        var y = env.getStack(i);

        if (!uyar(y, id)) continue;

        var dus = Math.min(adet, y.getCount());

        if (dus === y.getCount()) env.removeStack(i);
        else y.setCount(y.getCount() - dus);

        adet -= dus;
    }
}
```

## Ayarlar

- `DUGUM`: her düğümün metni ve seçenekleri.
- `kosul`: `false` dönerse seçenek görünmez.
- `etki`: seçilince çalışır (state yaz, eşya al, görev ver).
- `git`: açılacak düğüm; yazılmazsa pencere kapanır.

## Nasıl çalışır, nelere dikkat

- Seçilen satırın koşulu `handler` içinde bir daha denetlenir. Oyuncu pencere açıkken eşyayı yere atmış olabilir.
- Buton kimliğinde düğüm adı da vardır; hızlı çift tıklama sonraki düğümün aynı sıradaki seçeneğini seçmez.

## Geliştirme fikirleri

- Pencerenin soluna `ui.morph(...)` ile NPC'nin görüntüsünü koy.
- `giris` metnini `p.getName()` ile kişiselleştir.

## İlgili sayfalar

[ilk menü](../../rehberler/arayuz/ilk-menu.md) · [eşyayla ödeme](../../rehberler/envanter/esyayla-odeme.md) · [çizim katmanları](../../rehberler/grafik/katmanlar.md)
