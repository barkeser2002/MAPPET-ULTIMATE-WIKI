# Örnek: İkna zarı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](ikna-zari-3.md)

## Kod (devamı)

```javascript
function say(p, id)
{
    var env = p.getInventory(), toplam = 0;

    for (var i = 0; i < env.size(); i++)
    {
        var y = env.getStack(i);

        if (!y.isEmpty() && String(y.getItem().getId()) === id) toplam += y.getCount();
    }

    return toplam;
}

function al(p, id, adet)
{
    if (say(p, id) < adet) return false;

    var env = p.getInventory();

    for (var i = 0; i < env.size() && adet > 0; i++)
    {
        var y = env.getStack(i);

        if (y.isEmpty() || String(y.getItem().getId()) !== id) continue;

        var dus = Math.min(adet, y.getCount());

        if (dus === y.getCount()) env.removeStack(i);
        else y.setCount(y.getCount() - dus);

        adet -= dus;
    }

    return true;
}
```

## Ayarlar

- `YOLLAR`: zorluk, yetenek state'i, sözler ve bedel.
- `ANAHTAR`: başarınca 1 olan state.
- `BEKLEME_DK`: başarısız denemeden sonraki bekleme.

## Nasıl çalışır, nelere dikkat

- Yetenekler `karizma` ve `guc` state'leridir; `/mp state set <oyuncu> karizma 3` ile deneyebilirsin. Başaran yetenek 1 artar.
- Butondaki yüzde `(21 - zorluk + yetenek) x 5` ile bulunur; en az %5, en çok %95'tir.

## Geliştirme fikirleri

- Zar atılırken yazıyı birkaç tik boyunca değiştir.
- Fraksiyonda dost olana +2 ver: `factions.<id>` state'i.

## İlgili sayfalar

[ilk menü](../../rehberler/arayuz/ilk-menu.md) · [bekleme süresi](../../rehberler/zamanlama/bekleme-suresi.md) · [eşyayla ödeme](../../rehberler/envanter/esyayla-odeme.md)
