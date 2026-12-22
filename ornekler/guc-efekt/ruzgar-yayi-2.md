# Örnek: Rüzgâr yayı

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ruzgar-yayi.md) · [sonraki](ruzgar-yayi-3.md)

```javascript
function main(c)
{
    var p = oyuncu(c);

    if (!p || p.isSneaking()) return;       // eğilirken yay normal ok atar

    // duration kalan süredir; geçen süre tam süreden farkıdır
    var gerilen = YAY_SURESI - (Number(c.getValue("duration")) || YAY_SURESI);
    var guc = Math.min(1, gerilen / AYAR.tamGerme);

    if (guc < 0.15) return;

    c.cancel();                             // ok çıkmasın

    var yon = p.getLook(), hiz = AYAR.hiz * guc, m = govde(p);

    p.setMotion(yon.x * hiz, yon.y * hiz * 0.7 + 0.25, yon.z * hiz);
    fx(c.getWorld(), "cloud", m, 20, 0.4, 0.1);
    ses(c.getWorld(), "entity.firework.launch", m, 1, 0.6 + guc * 0.6);

    iz(c, String(p.getName()), 0);
}

function iz(c, ad, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || tick >= AYAR.koruma) return;

    p.setFallDistance(0);

    if (tick > 5 && p.isOnGround()) return;                         // indi
    if (tick < 15) fx(c.getWorld(), "cloud", p.getPosition(), 2, 0.1, 0.01);

    c.scheduleScript(0, function (ctx) { iz(ctx, ad, tick + 1); });
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `govde`, `fx`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- `duration` geçen değil kalan süredir. Yay için tam süre 72000 tick'tir; fark, kaç tick gerildiğini verir.
- `c.cancel()` yayın kendi bırakma işini durdurur, bu yüzden ok atılmaz ve sunucudaki ok sayısı değişmez.
- Hız vektörünün dikey kısmı 0.7 ile kısılır ve 0.25 eklenir: yatay atışta bile oyuncu yerden kesilir.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).
