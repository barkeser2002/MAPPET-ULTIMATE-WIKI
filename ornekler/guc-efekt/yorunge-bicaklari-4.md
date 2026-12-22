# Örnek: Yörünge bıçakları

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](yorunge-bicaklari-3.md) · [sonraki](yorunge-bicaklari-5.md)

```javascript
function uc(c, ad, m, yon, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || tick > 30) return;

    var w = c.getWorld(), son = ileri(m, yon, AYAR.hiz), duvar = engel(w, m, son);

    if (duvar) son = duvar;

    var vurulan = yoldakiler(w, m, son, 0.5, p)[0];

    cizgi(w, RENK, m, son, 0.25);

    if (vurulan)
    {
        vurulan.damageAs(p, AYAR.firlatma);
        fx(w, "magicCrit", govde(vurulan), 20, 0.3, 0.3);
    }

    if (vurulan || duvar)
    {
        ses(w, "block.glass.break", son, 0.8, 1.6);
        return;
    }

    c.scheduleScript(0, function (ctx) { uc(ctx, ad, son, yon, tick + 1); });
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `tekTik`, `goz`, `govde`, `ileri`, `uzaklik`, `hedefMi`, `canlilar`, `yoldakiler`, `savur`, `doluMu`, `engel`, `fx`, `toz`, `nokta`, `cizgi`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- Bıçakların yeri hiçbir yerde saklanmaz; tick sayısından hesaplanır. Çizim de temas denetimi de aynı formülü kullandığı için görüntü ile hasar birbirini tutar.
- `bicakVar`, açıyı bıçaklar arası dilime göre kalanına indirger. Bütün bıçakları tek tek gezmek yerine tek bir karşılaştırma yeter.
- `bagisik` tablosu canlı başına 10 tick bekletir. Minecraft'ın kendi koruması da bu kadardır; daha sık vurmak hasarı artırmaz, yalnızca ses ve parçacık yığar.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).
