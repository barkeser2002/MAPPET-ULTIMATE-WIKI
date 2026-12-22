# IScriptNpc.canFallDamage

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean canFallDamage()
void canFallDamage(boolean canFallDamage)
```

Parametresiz çağrı düşme hasarı alıp almadığını söyler; `true` ya da `false` verilince bu ayarı değiştirir.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (npc && npc.isNPC()) npc.canFallDamage(false);
}
```
