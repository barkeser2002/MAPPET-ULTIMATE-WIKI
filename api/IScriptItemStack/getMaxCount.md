# IScriptItemStack.getMaxCount

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getMaxCount()
```

Bir yuvaya sığan en büyük adedi döndürür (çoğu eşyada 64, silahta 1).

## Örnek

```javascript
function main(c)
{
    var esya = c.getSubject().getMainItem();

    esya.setCount(esya.getMaxCount());
}
```
