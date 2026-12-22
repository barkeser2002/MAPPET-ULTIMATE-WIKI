# zamankontrol.js — geriBitir() (satır 1114)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function geriBitir(c, e, uuid, job)
{
    var D = depo();
    var arr = D.get("d").get(uuid);
    var meta = D.get("h").get(uuid);
    var ulasilan = job[0] | 0;

    if (meta !== null && meta !== undefined && arr !== null && arr !== undefined)
    {
        var head = meta[0] | 0;
        var count = meta[1] | 0;

        if (ulasilan > 0)
        {
            // sarılan bölümden sonrasını geçmişten sil: yeni en güncel kare ulaşılan kare olur
            meta[0] = (((head - ulasilan) % MAKS_KAYIT) + MAKS_KAYIT) % MAKS_KAYIT;
            meta[1] = Math.max(1, count - ulasilan);
        }

        if (job[4] === 1)
        {
            var hp = arr[slotAl(meta[0] | 0, 0) * KARE + F_HP];

            if (hp > 0) { try { e.setHp(hp); } catch (err) {} }
        }
    }

    efektVer(e, "resistance", 60, 4);       // sarma sonrası düşme hasarına karşı kısa koruma

    try
    {
        var pos = e.getPosition();

        e.getWorld().spawnParticles(mappet.getParticleType("explode"), false, pos.x, pos.y + 1, pos.z, 8, 0.3, 0.5, 0.3, 0.05);
    }
    catch (err2) {}

    D.get("geri").remove(uuid);

    if (D.get("geri").size() === 0)
    {
        var sahip = c.getServer().getPlayer(String(ctlGet("geri_sahip", "")));

        if (sahip) bildir(sahip, "Geri sarma tamamlandı.");
    }
}
```
