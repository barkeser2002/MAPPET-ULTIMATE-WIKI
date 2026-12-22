# Örnek: Can bağı

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](can-bagi-3.md) · [sonraki](can-bagi-5.md)

```javascript
// entity_damaged tetikleyicisi
function hasar(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var oAd = ORTAK[String(p.getName())];

    if (!oAd) return;

    var o = c.getServer().getPlayer(oAd), miktar = Number(c.getValue("damage")) || 0;

    if (!o || miktar <= 0 || o.getHp() <= 0 || !yakinMi(p, o)) return;

    var giden = miktar * AYAR.pay, kalan = miktar - giden;

    // biri ölecekse karışma: hasar olduğu gibi işlesin, ortak durduk yere ölmesin
    if (p.getHp() <= kalan || o.getHp() - giden < AYAR.enAz) return;

    c.cancel();
    p.setHp(p.getHp() - kalan);
    o.setHp(o.getHp() - giden);

    fx(o.getWorld(), "damageIndicator", govde(o), 4, 0.3, 0.1);
    ses(o.getWorld(), "entity.player.hurt", o.getPosition(), 0.7, 1.2);
    o.sendActionBar("§c-" + (giden / 2).toFixed(1) + " kalp §7(" + p.getName() + ")");
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `tekTik`, `govde`, `uzaklik`, `fx`, `toz`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- Bağ iki yönlü yazılır: `ORTAK[a] = b` ve `ORTAK[b] = a`. Koparırken ikisi birlikte silinir; tek taraflı kayıt kalırsa biri hasar göndermeye devam ederdi.
- Hasar miktarı değiştirilemez, yalnızca iptal edilebilir. Bu yüzden olay iptal edilip iki pay `setHp` ile yazılır. `setHp` tetikleyici çalıştırmadığı için hasar iki oyuncu arasında gidip gelmez.
- Teklif ve kabul adımı bilerek kondu: kimse haberi olmadan başkasının hasarını almaz.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).
