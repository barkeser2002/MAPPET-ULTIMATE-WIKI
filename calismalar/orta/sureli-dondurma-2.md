# Çalışma O2: Bakılan oyuncuyu süreli dondurma

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](sureli-dondurma.md) · [sonraki](sureli-dondurma-3.md)

## Çözüm

```javascript
var MENZIL = 20, SURE_TICK = 100, BEKLEME_MS = 15000;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();
    var gecen = Date.now() - st.getNumber("don_son");

    if (gecen < BEKLEME_MS)
    {
        p.sendActionBar("§cDondurma: §e" + Math.ceil((BEKLEME_MS - gecen) / 1000) + " sn");

        return;
    }

    var hedef = bakilanOyuncu(p);

    if (!hedef) { p.sendActionBar("§7Bir oyuncuya bakmıyorsun."); return; }

    st.setNumber("don_son", Date.now());

    var hp = hedef.getPosition();
    var bitis = Date.now() + SURE_TICK * 50;
    var ad = String(hedef.getName());

    hedef.lockPosition(hp.x, hp.y, hp.z);
    hedef.lockRotation(hedef.getYaw(), hedef.getPitch(), hedef.getYawHead());
    hedef.getStates().setNumber("don_bitis", bitis);
    hedef.sendTitle("§b§lDONDUN");
    p.sendActionBar("§b" + ad + " donduruldu.");

    c.scheduleScript(SURE_TICK, function (ctx) { coz(ctx, ad, bitis); });
}
```
