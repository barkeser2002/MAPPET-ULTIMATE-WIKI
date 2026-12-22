# Örnek: Savuşturma

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](savusturma-2.md) · [sonraki](savusturma-4.md)

```javascript
function karsilik(c, p, saldiran, kusursuz)
{
    var w = p.getWorld(), m = ileri(goz(p), p.getLook(), 0.8);

    fx(w, "fireworksSpark", m, kusursuz ? 30 : 12, 0.1, 0.2);
    ses(w, "item.shield.block", m, 1, kusursuz ? 1.6 : 1);

    p.sendActionBar(kusursuz ? "§e§lKUSURSUZ SAVUŞTURMA" : "§aSavuşturuldu");

    if (kusursuz) p.getStates().reset("savustur_bekleme");

    if (!saldiran.isLivingBase()) return;

    savur(saldiran, p.getPosition(), kusursuz ? 1.2 : 0.7, 0.35);
    saldiran.applyPotion(mappet.getPotion("slowness"), 30, 2, true);

    // olay bitmeden hasar verme; bir tick sonra ver
    c.scheduleScript(1, function (ctx)
    {
        if (saldiran.getHp() > 0) saldiran.damageAs(p, AYAR.hasar * (kusursuz ? 2 : 1));
    });
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `goz`, `ileri`, `savur`, `fx`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- `entity_attacked` saldırı anında, hasar hesaplanmadan çalışır. `entity_damaged` hasar hesabından sonra çalıştığı için orada iptal edilse bile itilme kalabilir.
- Uzaktan atılan okta `getObject()` oku atan canlıdır; ok da savuşturulur ve karşılık atana gider.
- Pencere `Date.now()` ile ölçülür. 500 milisaniye 10 tick'tir; oyuncunun gecikmesi yüksekse `pencere` değerini büyüt.

## Genişletme fikirleri

- Kusursuz savuşturmadan sonraki ilk vuruşu iki kat yap: bir bayrak yaz, [alev kılıcı](alev-kilici.md) gibi `AttackEntity` içinde oku.
- Okları geri gönder: karşılık vermek yerine oyuncunun baktığı yöne [büyü mermisi](buyu-mermisi.md) at.
- Üst üste üç savuşturmada [şarjlı ışın](sarjli-isin.md) açılsın.
