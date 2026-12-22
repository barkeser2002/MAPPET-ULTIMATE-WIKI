# IScriptWorld.spawnParticles

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void spawnParticles(EnumParticleTypes type, boolean longDistance, double x, double y, double z, int n, double dx, double dy, double dz, double speed, int... args)
void spawnParticles(IScriptPlayer player, EnumParticleTypes type, boolean longDistance, double x, double y, double z, int n, double dx, double dy, double dz, double speed, int... args)
```

Parçacık çıkarır. İlk parametre oyuncu ise yalnızca o görür.

- `type`: `mappet.getParticleType("flame")`
- `longDistance`: uzaktan da görünsün mü
- `x`, `y`, `z`: merkez; `n`: sayı; `dx`, `dy`, `dz`: dağılma; `speed`: hız
- `args`: bazı türlerin ek sayıları (`iconcrack`, `blockcrack`)

`n` 0 iken `dx`, `dy`, `dz` yön olur; renkli `reddust` böyle yapılır.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();
    var alev = mappet.getParticleType("flame");

    for (var i = 0; i < 24; i++)
    {
        var a = i / 24 * Math.PI * 2;

        c.getWorld().spawnParticles(alev, true, pos.x + Math.cos(a) * 2, pos.y + 0.1, pos.z + Math.sin(a) * 2, 1, 0, 0, 0, 0);
    }
}
```

Ayrıca bak: [Parçacık temelleri](../../rehberler/efektler/parcacik-temelleri.md) · [IScriptPlayer](../IScriptPlayer/index.md)
