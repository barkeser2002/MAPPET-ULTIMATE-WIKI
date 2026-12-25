# IScriptNpc.removePatrolPoint

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void removePatrolPoint(int index)
void removePatrolPoint(int x, int y, int z)
```

Devriye noktasını sıra numarasıyla (0 ilk) ya da konumuyla siler. Üç sayılı biçim, o konumdaki bütün noktaları siler.

**Not:** Mappet 1.3.21'den eski sürümlerde üç sayılı biçim noktayı siler ama ardından hata verip scripti durdurur; orada sıra numarasını kullan.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (npc && npc.isNPC()) npc.removePatrolPoint(0);
}
```
