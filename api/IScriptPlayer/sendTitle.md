# IScriptPlayer.sendTitle

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void sendTitle(String title)
```

Ekranın ortasında büyük yazı gösterir. Süreyi önce `sendTitleDurations` ile ayarla.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();

    p.sendTitleDurations(10, 40, 10);
    p.sendSubtitle("§7Karanlık Orman");
    p.sendTitle("§2Bölüm 1");
}
```
