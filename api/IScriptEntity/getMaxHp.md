# IScriptEntity.getMaxHp

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
float getMaxHp()
```

En yüksek can değerini döndürür.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    if (s.getHp() < s.getMaxHp() / 4) s.send("§cCanın kritik!");
}
```
