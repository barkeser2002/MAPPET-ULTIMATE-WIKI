# IScriptItemStack.getLore

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getLore(int index)
```

Verilen sıradaki açıklama satırını döndürür (0 ilk satır). Satır yoksa **hata** oluşur; önce `getLoreList().size()` ile denetle.

## Örnek

```javascript
function main(c)
{
    var esya = c.getSubject().getMainItem();

    if (esya.getLoreList().size() > 0) c.getSubject().send(esya.getLore(0));
}
```
