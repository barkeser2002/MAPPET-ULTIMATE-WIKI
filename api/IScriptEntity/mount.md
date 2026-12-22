# IScriptEntity.mount

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void mount(IScriptEntity entity)
```

Bu varlığı başka bir varlığa bindirir.

## Örnek

```javascript
function main(c)
{
    var binek = c.getSubject().rayTrace(16).getEntity();

    if (binek) c.getSubject().mount(binek);
}
```
