# IScriptEntity.lockRotation

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void lockRotation(float yaw, float pitch, float yawHead)
```

Bakışı verilen açıda tutar; `unlockRotation` çağrılana kadar dönemez. Sıra **yaw, pitch, baş yaw**'dır (`setRotations`'tan farklı).

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var r = s.getRotations();

    s.lockRotation(r.y, r.x, r.z);
    c.scheduleScript(40, function (c) { c.getSubject().unlockRotation(); });
}
```
