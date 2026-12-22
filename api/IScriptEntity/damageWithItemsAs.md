# IScriptEntity.damageWithItemsAs

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void damageWithItemsAs(IScriptPlayer player)
```

Oyuncu elindeki eşyayla vurmuş gibi hasar verir; silahın hasarı, büyüleri ve bekleme süresi hesaba katılır.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();
    var hedef = p.rayTrace(8).getEntity();

    if (hedef) hedef.damageWithItemsAs(p);
}
```

Ayrıca bak: [IScriptPlayer](../IScriptPlayer/index.md)
