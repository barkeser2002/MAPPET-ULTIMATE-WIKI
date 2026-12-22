# Ortak yardımcılar

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](ortak-yardimcilar-5.md)

```javascript
// Şu anki morph'un metni; morph yoksa boş dizgi
function morphMetni(p)
{
    var m = p.getMorph();

    return m ? String(mappet.toNBT(m).stringify()) : "";
}

// Metinden morph takar. Boş metin morph'u kaldırır; bozuk metinde dokunmaz
function morphTak(p, metin)
{
    if (!metin)
    {
        p.setMorph(null);
        return;
    }

    var m = null;

    try { m = mappet.createMorph(metin); } catch (err) { m = null; }

    if (m) p.setMorph(m);
    else mappet.getLogger().error("Morph okunamadı: " + metin);
}
```

## Bilmekte yarar var

- `yoldakiler` varlığın merkezine değil, gövde kutusuna yakın bir ölçüye bakar; büyük moblarda da çalışır.
- `canlilar` en çok 50 blok yarıçapta tarar, Mappet daha büyük yarıçapta boş liste verir.
- `toz` ve `fx` her çağrıda paket yollar, bkz. [parçacık temelleri](../../rehberler/efektler/parcacik-temelleri.md).
- Birden çok scriptte kullanacaksan ortak bir kütüphane dosyasına taşı: [çalışma İ1](../../calismalar/ileri/enerji-sistemi.md).
