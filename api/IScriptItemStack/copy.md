# IScriptItemStack.copy

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptItemStack copy()
```

Yığının bağımsız kopyasını döndürür. Aynı nesneyi iki yere koymak ikisini birbirine bağlar; önce kopyala.

## Örnek

```javascript
function main(c)
{
    var kopya = c.getSubject().getMainItem().copy();

    kopya.setCount(1);
    c.getSubject().giveItem(kopya);
}
```
