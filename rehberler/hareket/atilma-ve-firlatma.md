# Rehber: Atılma ve fırlatma: setMotion

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](atilma-ve-firlatma-2.md)

Hız vermek için varlığın hareket vektörünü yazarsın. Bakış yönüne atılma (`atraindash.js`):

```javascript
var HIZ = 4.2;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var yaw = p.getYaw() * Math.PI / 180;
    var pitch = p.getPitch() * Math.PI / 180;

    var mx = -Math.sin(yaw) * Math.cos(pitch) * HIZ;
    var my = -Math.sin(pitch) * HIZ * 0.2 + 0.2;   // dikeyi kıs, hafif zıplat
    var mz = Math.cos(yaw) * Math.cos(pitch) * HIZ;

    p.setMotion(mx, my, mz);
}
```

Aynı sonucu `p.getLook()` ile de alırsın: `var v = p.getLook().multiply(HIZ); p.setMotion(v.x, v.y, v.z);`

İki yöntem var:

- `setMotion(x, y, z)`: hızı verilen değerle değiştirir. Oyuncuda hız paketi hemen gönderilir.
- `addMotion(x, y, z)`: mevcut hıza ekler ve değişikliği istemcilere bildirir. İtme ve savurma için daha doğal durur.

Çevredekileri savurma. Kaynak script burada var olmayan bir çağrı kullanıyor (`getEntities("minecraft:target", pos, 4.0)`); çalışan biçim yarıçap taramasıdır:

```javascript
function savur(c, p, yaricap, guc)
{
    var pos = p.getPosition();
    var liste = c.getWorld().getEntities(pos.x, pos.y, pos.z, yaricap);

    for (var i = 0; i < liste.length; i++)
    {
        var e = liste[i];

        if (!e.isLivingBase() || e.isSame(p)) continue;

        var d = e.getPosition().subtract(pos);
        var uz = Math.sqrt(d.x * d.x + d.z * d.z) || 1;

        e.addMotion(d.x / uz * guc, 0.6, d.z / uz * guc);
    }
}
```

Dikkat edilecekler:

- Hız blok/tick cinsindendir. 1 civarı güçlü bir itiş, 4 ve üstü çok uzun bir atılmadır; duvara çarpınca oyuncu durur ama yüksekten düşerse hasar alır.
