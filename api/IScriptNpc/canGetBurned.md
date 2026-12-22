# IScriptNpc.canGetBurned

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean canGetBurned()
void canGetBurned(boolean canGetBurned)
```

Parametresiz çağrı yanabilir olup olmadığını söyler; `true` ya da `false` verilince bu ayarı değiştirir.

Değer hemen kaydedilir ama çalışan NPC'ye yansımaz; NPC yeniden yüklenince (chunk ya da sunucu) işler. Hemen değiştirmek için panelde ayrı bir durum hazırlayıp `setNpcState` ile geç.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (npc && npc.isNPC()) npc.canGetBurned(false); // yeniden yüklenince ateşten etkilenmez
}
```
