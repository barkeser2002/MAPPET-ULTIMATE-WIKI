# IScriptEntity.dropItem

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
ScriptEntityItem dropItem(int amount)
ScriptEntityItem dropItem()
ScriptEntityItem dropItem(IScriptItemStack itemStack)
```

Yere eşya düşürür ve düşen varlığı ([IScriptEntityItem](../IScriptEntityItem/index.md)) döndürür.

- `dropItem()`: eldekinden 1 tane; `dropItem(amount)`: verilen kadar. El boşsa `null` döner.
- `dropItem(itemStack)`: verilen eşya; envanterden eksilmez. Aynı yığını birden çok kez düşüreceksen her seferinde `esya.copy()` ver.

## Örnek

```javascript
function main(c)
{
    var dusen = c.getSubject().dropItem(mappet.createItem("minecraft:diamond"));

    if (dusen) dusen.setPickupDelay(40); // 2 saniye alınamaz
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
