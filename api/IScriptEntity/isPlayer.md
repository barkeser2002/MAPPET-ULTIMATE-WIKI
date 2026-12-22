# IScriptEntity.isPlayer

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isPlayer()
```

Varlık oyuncu mu, söyler. Oyuncuya özgü yöntemlerden (`send`, `openUI`, `getInventory`) önce denetle.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    if (s && s.isPlayer()) s.send("Sen bir oyuncusun.");
}
```
