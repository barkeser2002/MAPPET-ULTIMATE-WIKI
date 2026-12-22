# Örnek: Görev motoru

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](gorev-motoru-6.md)

## Kod (devamı)

```javascript
function esyaSay(p, id)
{
    var env = p.getInventory(), toplam = 0;

    for (var i = 0; i < env.size(); i++)
    {
        var y = env.getStack(i);

        if (!y.isEmpty() && String(y.getItem().getId()) === id) toplam += y.getCount();
    }

    return toplam;
}

function esyaAl(p, id, adet)
{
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
}
```

## Ayarlar

- `veren`, `alan`: görevi veren ve teslim alan NPC'nin panel kimliği.
- `onkosul`: önce bitmesi gereken görevler.
- `hedefler`: `oldur`, `topla`, `konus`, `git`. Bir görevde birden çok olabilir.
- `odul`: `xp` ve `[eşya, adet]` listesi.

## Nasıl çalışır, nelere dikkat

- Aktif görevler oyuncunun `motor.aktif` state'inde JSON olarak, bitenler `motor.bitti.<id>` olarak durur.
- `topla` hedefi envanteri anlık sayar; eşya teslimde alınır.
- Panel görevlerinden bağımsızdır: J tuşundaki Mappet günlüğünde görünmez, `quest` komutları işlemez.

## Geliştirme fikirleri

- `tekrar: true` alanıyla günlük görev ekle.
- Yeni hedef türü ekle: `kir` için `block_break` tetikleyicisinden `artir` çağır.

## İlgili sayfalar

[JSON kayıt](../../rehberler/veri-saklama/json-kayit.md) · [ilk menü](../../rehberler/arayuz/ilk-menu.md) · [çizim katmanları](../../rehberler/grafik/katmanlar.md) · [seviye sistemi projesi](../../calismalar/projeler/seviye-sistemi.md)
