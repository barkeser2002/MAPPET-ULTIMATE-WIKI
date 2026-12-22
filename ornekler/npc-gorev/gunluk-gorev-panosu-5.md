# Örnek: Günlük görev panosu

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](gunluk-gorev-panosu-4.md)

## Kod (devamı)

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son.indexOf("al_") !== 0) return;

    var i = parseInt(son.substring(3), 10);
    var g = bugunkuler()[i];
    var st = kayit(p);                                       // pencere gece yarısı açık kalmış olabilir

    if (!g || st.getNumber("pano." + i + ".alindi") === 1 || st.getNumber("pano." + i + ".sayi") < g.adet) return;

    st.setNumber("pano." + i + ".alindi", 1);
    p.giveItem(mappet.createItem(g.esya, g.odul), true, true);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1);
    ac(c, p);
}
```

## Ayarlar

- `PANO`: tıklanacak bloğun koordinatı.
- `HAVUZ`: `olum` (varlık ya da NPC kimliği) ve `kir` (blok kimliği) görevleri, adet ve ödül.
- `GUNLUK_ADET`: günde kaç görev.

## Nasıl çalışır, nelere dikkat

- Seçim gün numarasından hesaplanır, hiçbir yere kaydedilmez; bütün oyuncular aynı ilanları görür.
- Gün değişince `pano.*` state'leri silinir, önceki günün ödülü alınmadıysa yanar.
- Koyulan bloğu yeniden kırmak da sayılır. Sorun olursa havuza yalnızca maden ve buğday koy.

## Geliştirme fikirleri

- Üçünü de bitirene ek sandık ver.
- Haftalık görev için `bugun()` sonucunu 7'ye böl.

## İlgili sayfalar

[günlük ödül çalışması](../../calismalar/orta/gunluk-odul.md) · [çizim katmanları](../../rehberler/grafik/katmanlar.md) · [olay nesnesi](../../kopya-kagidi/olay-nesnesi.md)
