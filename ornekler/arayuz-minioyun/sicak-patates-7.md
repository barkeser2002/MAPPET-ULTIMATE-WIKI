# Örnek: Sıcak patates

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](sicak-patates-6.md)

## Kod (devam)

```javascript
function iptal(c)
{
    var s = oku();

    if (!yetkiliMi(c.getSubject()) || !s) return;

    yaz(null);
    herkese(c, s, function (o) { etkiSil(o); o.sendActionBar(""); o.send("§7Sıcak patates iptal edildi."); });
}
```

## Geliştirme fikirleri

- Kalabalıkta aynı anda iki patates.
- Patatesi tutana [parçacık](../../rehberler/efektler/parcacik-temelleri.md) eklemek.

## İlgili sayfalar

- [Rehber: hasarı yakalama ve engelleme](../../rehberler/hasar/hasari-yakalama.md)
- [Rehber: iksir etkileri](../../rehberler/efektler/iksir-etkileri.md)
- [Teknik: jetonla iptal](../../teknikler/iptal-jetonu.md)
