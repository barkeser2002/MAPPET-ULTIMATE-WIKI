# IScriptPlayer.sendActionBar

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void sendActionBar(String title)
```

Hızlı erişim çubuğunun üstünde yaklaşık 3 saniye yazı gösterir. Sık yenilenen bilgiler (mana, sayaç) için sohbetten uygundur.

## Örnek

```javascript
function main(c)
{
    c.getSubject().sendActionBar("§bMana: §f80/100");
}
```
