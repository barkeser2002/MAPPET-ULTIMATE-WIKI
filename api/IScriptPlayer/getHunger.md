# IScriptPlayer.getHunger

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getHunger()
```

Açlık değerini döndürür: 20 tok, 0 aç.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().getHunger() < 6) c.getSubject().send("Karnın çok aç.");
}
```
