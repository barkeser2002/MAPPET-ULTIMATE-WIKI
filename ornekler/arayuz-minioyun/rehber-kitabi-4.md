# Örnek: Rehber kitabı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](rehber-kitabi-3.md)

## Kod (devam)

```javascript
function goster(ctx, baslik)
{
    ctx.get("baslik").label("§l" + baslik);
    ctx.get("metin").label(metinBul(baslik));
}
```

## Geliştirme fikirleri

- Son okunan konuyu oyuncu durumunda saklayıp oradan açmak.
- Konulara `yetki` alanı ekleyip bazılarını yalnızca yetkililere göstermek.

## İlgili sayfalar

- [Rehber: bileşenler ve değerlerini okuma](../../rehberler/arayuz/bilesenler.md)
- [Rehber: açık menüyü canlı güncelleme](../../rehberler/arayuz/canli-guncelleme.md)
- [Rehber: state temelleri](../../rehberler/veri-saklama/state-temelleri.md)
