# Rehber: Hasar verme ve iyileştirme

[← Hasar, can ve ölüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](hasar-verme.md)

```javascript
function alanHasari(c, p, yaricap, hasar)
{
    var pos = p.getPosition();
    var liste = c.getWorld().getEntities(pos.x, pos.y, pos.z, yaricap);
    var sayi = 0;

    for (var i = 0; i < liste.length; i++)
    {
        var e = liste[i];

        if (!e.isLivingBase() || e.isSame(p)) continue;

        e.damageAs(p, hasar);
        sayi++;
    }

    return sayi;
}
```

Mesafeye göre azalan hasar için her varlığın uzaklığını hesapla: `hasar * (1 - uzaklik / yaricap)`.

Anında öldürme `hedef.kill()` ile yapılır. Varlığı iz bırakmadan silmek (`remove()`) ayrı bir şeydir: ölüm animasyonu, ganimet ve tetikleyici olmaz.

Dikkat edilecekler:

- `damage` yaratıcı moddaki yöneticileri de öldürür. Alan etkili güçlerde oyun modunu sına (`e.isPlayer() && e.getGameMode() === 1` ise atla) ya da `damageAs` kullan.
- Art arda verilen hasarların bir kısmı işlemez: canlılar hasar aldıktan sonra yarım saniye kadar yeni hasara karşı korunur. Saniyede 20 kez hasar veren döngü yerine 10 tick'te bir, daha yüksek hasar ver.
- Ölü varlığa hasar verme; `e.getHp() <= 0` ise atla.
- Hasar verirken vuruş hissi için itme ve ses ekle, bkz. [atılma ve fırlatma](../hareket/atilma-ve-firlatma.md) ve [ses çalma](../efektler/ses-calma.md).

Kaynak scriptler: `darbeemilimi.js`, `cekim_kuyusu.js`, `havalinis.js`, `dashh.js`
