# IScriptWorld.setGameRule

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setGameRule(String gameRule, Object value)
```

Oyun kuralını değiştirir. Değer `true`/`false`, tam sayı ya da metin olmalıdır.

## Örnek

```javascript
function main(c)
{
    c.getWorld().setGameRule("doDaylightCycle", false);
}
```
