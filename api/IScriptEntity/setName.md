# IScriptEntity.setName

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setName(String name)
```

Varlığın üstünde görünen özel adı koyar. Boş metin adı gizler. Oyuncuda etkisizdir.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();
    var domuz = c.getWorld().spawnEntity("minecraft:pig", pos.x, pos.y, pos.z);

    if (domuz) domuz.setName("§dPembiş");
}
```
