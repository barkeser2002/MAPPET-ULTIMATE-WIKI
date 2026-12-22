# IScriptWorld.spawnNpc

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptNpc spawnNpc(String id, double x, double y, double z)
IScriptNpc spawnNpc(String id, String state, double x, double y, double z)
IScriptNpc spawnNpc(String id, String state, double x, double y, double z, float yaw, float pitch, float headYaw)
```

Mappet NPC'si doğurur ve [IScriptNpc](../IScriptNpc/index.md) olarak döndürür. NPC ya da durum bulunamazsa `null` gelir.

- `id`: paneldeki NPC kimliği; `state`: durum adı (yoksa `default`)
- `yaw`, `pitch`, `headYaw`: bakış yönü

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();
    var npc = c.getWorld().spawnNpc("muhafiz", "default", pos.x, pos.y, pos.z);

    if (npc) npc.follow(c.getSubject().getName());
    else c.getSubject().send("NPC bulunamadı: muhafiz");
}
```

Ayrıca bak: [NPC yönetimi](../../rehberler/npc/index.md)
