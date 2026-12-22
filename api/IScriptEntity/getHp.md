# IScriptEntity.getHp

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
float getHp()
```

Canı döndürür; oyuncuda olağan üst sınır 20'dir (10 kalp). Canlı olmayan varlıkta 0 gelir.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    s.sendActionBar("Can: " + Math.ceil(s.getHp()) + " / " + s.getMaxHp());
}
```
