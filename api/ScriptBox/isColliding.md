# ScriptBox.isColliding

[← ScriptBox](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isColliding(ScriptBox box)
```

İki kutu kesişiyor mu, söyler. Yalnızca kenardan değmek kesişme sayılmaz.

## Örnek

```javascript
function main(c)
{
    var vurus = mappet.box(99, 63, 199, 102, 67, 202);

    if (vurus.isColliding(c.getSubject().getBoundingBox())) c.getSubject().damage(2);
}
```
