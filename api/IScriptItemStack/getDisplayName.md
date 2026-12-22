# IScriptItemStack.getDisplayName

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getDisplayName()
```

Görünen adı döndürür; özel ad yoksa eşyanın olağan adı gelir. Renk kodları metnin içindedir. Olağan ad sunucuda İngilizcedir (`Diamond Sword`).

## Örnek

```javascript
function main(c)
{
    var ad = String(c.getSubject().getMainItem().getDisplayName());

    if (ad.indexOf("Asa") >= 0) c.getSubject().send("Büyü hazır.");
}
```
