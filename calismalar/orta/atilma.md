# Çalışma O1: Atılma yeteneği

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](atilma-2.md)

**Düzey:** orta · **Süre:** 30 dk · **Önce oku:** [atılma ve fırlatma](../../rehberler/hareket/atilma-ve-firlatma.md), [parçacık temelleri](../../rehberler/efektler/parcacik-temelleri.md) · **Önceki:** [B4](../baslangic/bekleme-sureli-sifa.md), [B5](../baslangic/geri-sayim.md)

## Görev

Oyuncuyu baktığı yöne fırlatan bir yetenek yaz:

- 3 saniyede bir kullanılabilsin; erken basışta kalan süre görünsün.
- Atılma sırasında oyuncunun arkasında 12 tick boyunca bulut izi kalsın.
- İz sürerken düşme hasarı birikmesin.

## İpuçları

- `p.getLook()` bakış yönünün uzunluğu 1 olan vektörüdür. Hızla çarpıp `setMotion` ile ver.
- Dümdüz ileri bakarken yalnızca yatay hız verirsen sürtünme atılmayı hemen yutar; dikeye küçük bir pay ekle.
- İz, [B5](../baslangic/geri-sayim.md)'teki sayım döngüsünün aynısıdır: sayı yerine tick taşır.

## Çözüm

```javascript
var HIZ = 1.8, BEKLEME_MS = 3000, IZ_TICK = 12;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();
    var gecen = Date.now() - st.getNumber("atil_son");

    if (gecen < BEKLEME_MS)
    {
        p.sendActionBar("§cAtılma: §e" + Math.ceil((BEKLEME_MS - gecen) / 1000) + " sn");

        return;
    }

    st.setNumber("atil_son", Date.now());

    var bakis = p.getLook();
    var pos = p.getPosition();

    p.setMotion(bakis.x * HIZ, bakis.y * HIZ * 0.3 + 0.25, bakis.z * HIZ);
    c.getWorld().playSound("minecraft:entity.enderdragon.flap", pos.x, pos.y, pos.z, 0.8, 1.4);

    iz(c, String(p.getName()), 0);
}
```
