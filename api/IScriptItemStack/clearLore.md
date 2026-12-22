# IScriptItemStack.clearLore

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void clearLore(int index)
```

Tek bir açıklama satırını siler. Satır yoksa hata oluşur.

## Örnek

```javascript
function main(c)
{
    var esya = c.getSubject().getMainItem();

    if (esya.getLoreList().size() > 0) esya.clearLore(0);
}
```
