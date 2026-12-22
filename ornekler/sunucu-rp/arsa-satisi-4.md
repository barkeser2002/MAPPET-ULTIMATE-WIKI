# Örnek: Arsa satışı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](arsa-satisi-3.md) · [sonraki](arsa-satisi-5.md)

## Kod (devam)

```javascript
function benimMi(p, k)
{
    if (k && k.sahip === String(p.getUniqueId())) return true;

    p.send("§cBu arsa senin değil.");

    return false;
}

function sat(c, p, id)
{
    var hepsi = oku(c);

    if (!benimMi(p, hepsi[id])) return;

    var iade = Math.floor(hepsi[id].odenen * IADE_ORANI);         // güncel fiyat değil, ödediği tutar

    delete hepsi[id];
    yaz(c, hepsi);
    p.getStates().setNumber(PARA, p.getStates().getNumber(PARA) + iade);
    p.send("§7Arsa satıldı, §a" + iade + " TL §7iade edildi. İçindekileri taşımayı unutma.");
}

function ortak(c, p, id, is, ad)
{
    var hepsi = oku(c), k = hepsi[id];

    if (!benimMi(p, k)) return;
    if (!/^\w{3,16}$/.test(String(ad || ""))) { p.send("§7Kullanım: §f!arsa " + is + " <oyuncu>"); return; }

    var kucuk = ad.toLowerCase();

    k.ortak = k.ortak.filter(function (o) { return o !== kucuk; });

    if (is === "ortak")
    {
        if (k.ortak.length >= ORTAK_SINIRI) { p.send("§cEn çok " + ORTAK_SINIRI + " ortak ekleyebilirsin."); return; }

        k.ortak.push(kucuk);
    }

    yaz(c, hepsi);
    p.send("§aOrtaklar: §f" + (k.ortak.join(", ") || "yok"));
}
```

## Ayarlar

- `ARSALAR`: `x1` ve `z1` küçük, `x2` ve `z2` büyük köşe, ikisi de arsaya dahil. Satıştan sonra `a1` gibi kimlikleri değiştirme, kayıt onlarla tutulur.
- `KISI_SINIRI`: bir oyuncunun alabileceği arsa sayısı.
- `IADE_ORANI`: geri satışta ödenen pay.
- `ORTAK_SINIRI`: bir arsadaki en çok ortak sayısı.

## Nasıl çalışır

- İade, tablodaki fiyattan değil kayıttaki `odenen` tutarından hesaplanır. Yoksa fiyatı yükselttiğinde eski sahipler arsayı satıp kâr ederdi.
