# IScriptEntity.getTarget

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptEntity getTarget()
```

Yaratığın ya da NPC'nin saldırı hedefini döndürür; yoksa `null`.

## Örnek

```javascript
function main(c)
{
    var e = c.getSubject().rayTrace(16).getEntity();

    if (e && e.getTarget()) c.getSubject().send("Hedefi: " + e.getTarget().getName());
}
```
