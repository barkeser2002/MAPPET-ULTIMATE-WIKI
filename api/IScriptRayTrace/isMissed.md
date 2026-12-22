# IScriptRayTrace.isMissed

[← IScriptRayTrace](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isMissed()
```

Işın hiçbir şeye çarpmadı mı, söyler.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().rayTrace(32).isMissed()) c.getSubject().send("Hedef yok.");
}
```
