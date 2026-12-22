# Örnek: Zamanlama çubuğu

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](zamanlama-cubugu-4.md)

## Kod (devam)

```javascript
function bitir(c, p, s, kazandi)
{
    s.jeton = "";                            // çizim döngüsünü durdurur, ikinci kez bitmeyi önler
    yaz(String(p.getName()), s);

    if (!p.getUIContext() || !p.getUIContext().isClosed()) p.closeUI();

    if (kazandi) OYUN[s.id].kazan(c, p);
    else OYUN[s.id].kaybet(c, p);
}
```

## Geliştirme fikirleri

- Alet kalitesine göre yeşil alanı genişletmek.
- Balık yerine ganimet tablosu kullanmak.

## İlgili sayfalar

- [Rehber: tuş atama](../../rehberler/grafik/tus-atama.md)
- [Rehber: çizim katmanları](../../rehberler/grafik/katmanlar.md)
- [Athena kasa kırma](athena-kasa-kirma.md)
