# Örnek: Athena piyano

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](athena-piyano-3.md)

## Kod (devam)

```javascript
// Aynı anda tek zamanlayıcı: her nota bir sonrakini zamanlar
function sirayla(c, ad, notalar, i, kimlik)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || oku(ad).calan !== kimlik) return;

    nota(p, notalar[i][1]);

    if (i + 1 >= notalar.length)
    {
        var ui = p.getAthenaUI();

        if (ui && !ui.isClosed() && String(ui.getId()) === "piyano") ui.text("bilgi", "Bitti");

        return;
    }

    c.scheduleScript(Math.max(0, notalar[i + 1][0] - notalar[i][0] - 1), function (x) { sirayla(x, ad, notalar, i + 1, kimlik); });
}
```

## Geliştirme fikirleri

- Kayıtları adla saklayıp listelemek.
- Çalgı seçme düğmesi eklemek.

## İlgili sayfalar

- [Rehber: Athena UI kavramları](../../rehberler/athena-arayuz/kavramlar.md)
- [Rehber: ses çalma](../../rehberler/efektler/ses-calma.md)
- [Rehber: gecikmeli çalıştırma](../../rehberler/zamanlama/gecikmeli-calistirma.md)
