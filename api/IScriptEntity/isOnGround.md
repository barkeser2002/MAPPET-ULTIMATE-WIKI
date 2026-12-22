# IScriptEntity.isOnGround

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isOnGround()
```

Yerde mi, söyler. Havada kullanılmasını istemediğin yeteneklerde denetle.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    if (s.isOnGround()) s.addMotion(0, 0.8, 0);
}
```
