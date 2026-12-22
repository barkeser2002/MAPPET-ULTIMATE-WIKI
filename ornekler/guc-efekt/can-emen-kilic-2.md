# Örnek: Can emen kılıç

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](can-emen-kilic.md) · [sonraki](can-emen-kilic-3.md)

```javascript
function main(c)
{
    var kurban = c.getSubject(), vuran = c.getObject();

    if (!vuran || !vuran.isPlayer() || !hedefMi(kurban, vuran)) return;

    var ad = String(vuran.getName()), simdi = Date.now();

    if (simdi - (SON[ad] || 0) < AYAR.ara) return;

    var hasar = Number(c.getValue("damage")) || 0;
    var can = vuran.getHp(), tam = vuran.getMaxHp();
    var oran = can / tam < AYAR.azCan ? AYAR.oran * 2 : AYAR.oran;
    var kazanc = Math.min(AYAR.enCok, tam - can, hasar * oran);

    if (kazanc <= 0) return;

    SON[ad] = simdi;
    vuran.setHp(can + kazanc);
    vuran.sendActionBar("§4❤ §c+" + (kazanc / 2).toFixed(1) + " kalp");

    akis(c, kurban, vuran, 0);
}

// Kurbandan vurana doğru dört adımda ilerleyen iz
function akis(c, kurban, vuran, adim)
{
    if (adim >= 4) return;

    var a = govde(kurban), b = govde(vuran), w = c.getWorld();
    var bas = ileri(a, { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, adim / 4);
    var son = ileri(a, { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, (adim + 1) / 4);

    cizgi(w, KIRMIZI, bas, son, 0.15);

    if (adim === 3) fx(w, "heart", { x: b.x, y: b.y + 1, z: b.z }, 2, 0.3, 0);

    c.scheduleScript(0, function (ctx) { akis(ctx, kurban, vuran, adim + 1); });
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `govde`, `ileri`, `uzaklik`, `hedefMi`, `fx`, `toz`, `nokta`, `cizgi`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
