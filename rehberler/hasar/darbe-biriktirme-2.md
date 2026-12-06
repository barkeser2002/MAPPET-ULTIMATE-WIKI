# Rehber: Darbe biriktirme: alınan hasarı güce çevirme

[← Hasar, can ve ölüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](darbe-biriktirme.md)

```javascript
var SIZMA_SURE = 60000, SIZMA_ORAN = 0.1;

function guncelEnerji(st)
{
    var enerji = st.getNumber("darbe_enerji");
    var gecen = Date.now() - st.getNumber("darbe_zaman");
    var adim = Math.floor(gecen / SIZMA_SURE);

    for (var i = 0; i < adim && enerji > 0.5; i++) enerji *= (1 - SIZMA_ORAN);

    return enerji;
}
```

Bu "tembel hesap" kalıbı, zamanla azalan ya da dolan her değer için işe yarar (dayanıklılık, mana, öfke): son değeri ve zamanını sakla, gerektiğinde aradaki farkı hesapla. Arka planda dönen bir döngüye gerek kalmaz.

Boşaltma: en az enerji şartı, hedef seçimi, hasar, sıfırlama.

```javascript
var MIN_ENERJI = 10, CARPAN = 1.0;

function serbest(c)
{
    var p = c.getSubject();
    var st = p.getStates();
    var enerji = guncelEnerji(st);

    if (enerji < MIN_ENERJI) { p.send("§7Yeterli enerji yok."); return; }

    var hedef = hedefBul(c, p);

    if (!hedef) { p.send("§7Hedef yok."); return; }

    st.setNumber("darbe_enerji", 0);
    hedef.damageAs(p, enerji * CARPAN);
}
```

Hedef seçimi [bakış konisi](../hedefleme/bakis-konisi.md) ile yapılır. Kaynak script hasarı `damage()` ile verir; yukarıda `damageAs` kullanıldı ki vuruş oyuncuya yazılsın ve zırh hesaba girsin.

Enerji hedef bulunduktan sonra sıfırlanır, önce değil; hedef yoksa oyuncu birikimini kaybetmez.

Dikkat edilecekler:

- Oyuncuya enerjisini göster. Her darbede sohbete yazmak yerine aksiyon çubuğu ya da [HUD](../arayuz/hud.md) kullan.
- Kendi kendine hasar vererek (düşme, ateş) enerji kasılabilir. Saldıranı olmayan hasarları sayma: `if (!c.getValue("attacker")) return;`.
- Üst sınır ve çarpan dengeyi belirler; en üste ayar olarak koy.

Kaynak scriptler: `darbeemilimi.js`
