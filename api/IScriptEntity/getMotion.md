# IScriptEntity.getMotion

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
ScriptVector getMotion()
```

Varlığın sunucudaki hız vektörünü döndürür (tick başına blok). Oyuncunun yürüyüşü istemcide hesaplandığı için bu değer oyuncularda çoğu zaman gerçek hızı göstermez.

## Örnek

```javascript
function main(c)
{
    var m = c.getSubject().getMotion();

    c.getSubject().send("Dikey hız: " + m.y);
}
```

Ayrıca bak: [ScriptVector](../ScriptVector/index.md)
