# IScriptItemStack.getCount

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getCount()
```

Yığındaki adedi döndürür.

## Örnek

```javascript
function main(c)
{
    var esya = c.getSubject().getMainItem();

    if (esya.getCount() >= 10) c.getSubject().send("Yeterince var.");
}
```
