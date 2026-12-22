# Örnek: Eriyen zemin

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 8/8 · [önceki](eriyen-zemin-7.md)

## Kod (devam)

```javascript
function iptal(c)
{
    var s = oku();

    if (!yetkiliMi(c.getSubject())) return;

    yaz(null);
    onar(c, 0);                              // oyun yoksa da yarım kalmış kaydı onarır (arenanın yanında çalıştır)

    if (s) herkese(c, s, function (o) { baslik(o, "§7Oyun iptal edildi", "", 30); });
}
```

## Geliştirme fikirleri

- Kat başına farklı `GECIKME`.
- Çift zıplama hakkı vermek.

## İlgili sayfalar

- [Rehber: blok okuma ve koyma](../../rehberler/bloklar/blok-okuma-ve-koyma.md)
- [Rehber: kır ve onar](../../rehberler/bloklar/kir-ve-onar.md)
- [Renk zemini](renk-zemini.md)
