# IScriptPlayer.getInventory

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptInventory getInventory()
```

Oyuncunun envanterini ([IScriptInventory](../IScriptInventory/index.md)) döndürür. Yuvalar: 0-8 hızlı erişim, 9-35 çanta, 36-39 zırh (bottan başlığa), 40 yan el.

## Örnek

```javascript
function main(c)
{
    var env = c.getSubject().getInventory();
    var elmas = 0;

    for (var i = 0; i < env.size(); i++)
    {
        var y = env.getStack(i);

        if (!y.isEmpty() && String(y.getItem().getId()) === "minecraft:diamond") elmas += y.getCount();
    }

    c.getSubject().send("Elmas: " + elmas);
}
```

Ayrıca bak: [Envanter okuma](../../rehberler/envanter/envanter-okuma.md)
