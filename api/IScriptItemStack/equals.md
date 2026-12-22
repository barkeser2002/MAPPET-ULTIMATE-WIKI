# IScriptItemStack.equals

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean equals(ScriptItemStack other)
```

İki yığın aynı mı, söyler: tür, meta ve NBT karşılaştırılır, adet karşılaştırılmaz.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    if (s.getMainItem().equals(s.getOffItem())) s.send("İki elindeki eşya aynı.");
}
```
