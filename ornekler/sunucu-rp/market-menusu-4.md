# Örnek: Market menüsü

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](market-menusu-3.md) · [sonraki](market-menusu-5.md)

## Kod (devam)

```javascript
function dus(p, u, adet)
{
    var inv = p.getInventory();

    for (var i = 0; i < 36 && adet > 0; i++)
    {
        var s = inv.getStack(i);

        if (!uyar(s, u)) continue;

        var n = s.getCount();

        if (n > adet) { s.setCount(n - adet); inv.setStack(i, s); adet = 0; }
        else { inv.removeStack(i); adet -= n; }
    }

    return adet === 0;
}
```

## Ayarlar

- `id` ve `meta`: eşyanın kimliği ve alt türü. Meşe tahta `minecraft:planks`, meta 0'dır.
- `al`: oyuncunun ödediği birim fiyat. 0 yazarsan ürün satılmaz.
- `sat`: oyuncunun aldığı birim fiyat. 0 yazarsan market o ürünü geri almaz.

`sat` değerini hep `al` değerinden küçük tut. Bir ürünü ucuza alıp işleyerek daha pahalıya satma yolu kalıp kalmadığına da bak, yoksa oyuncu marketten para basar.

## Nasıl çalışır

- Listede seçilen satır `urun.index` adıyla gelir. İstemciden yalnız sıra numarası alınır; fiyat ve eşya her zaman sunucudaki tablodan okunur.
- `sat` önce eşyayı envanterden düşer, parayı sonra verir. Eşya düşmezse ödeme de olmaz.
- Adı, büyüsü ya da başka özel verisi olan eşya satılmaz (`hasData`). Oyuncu değerli eşyasını yanlışlıkla kaybetmez.

## Geliştirme fikirleri

- Ürünlere `kategori` alanı ekle ve menüyü sekmelere böl.
- Bir ürünü yalnız belli bir mesleğe sat: `al` içinde `rp_meslek` değerine bak.
- Fiyatları satışa göre değiştir: [dinamik fiyat](dinamik-fiyat.md).

## İlgili sayfalar

- [Mağaza vitrini](../../rehberler/sistemler/magaza-vitrini.md)
- [Eşyayla ödeme](../../rehberler/envanter/esyayla-odeme.md)
- [Oyuncu pazarı](oyuncu-pazari.md)
