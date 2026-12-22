# IScriptNpc.removePatrolPoint

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void removePatrolPoint(int index)
void removePatrolPoint(int x, int y, int z)
```

Devriye noktasını sıra numarasıyla siler (0 ilk).

Üç sayılı (konumla) biçim bu sürümde noktayı siler ama ardından hata verip scripti durdurur; sıra numarasını kullan.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (npc && npc.isNPC()) npc.removePatrolPoint(0);
}
```
