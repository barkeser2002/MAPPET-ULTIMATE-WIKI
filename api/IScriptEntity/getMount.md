# IScriptEntity.getMount

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptEntity getMount()
```

Bindiği varlığı döndürür; binmiyorsa `null`.

## Örnek

```javascript
function main(c)
{
    var binek = c.getSubject().getMount();

    if (binek) c.getSubject().send("Bineğin: " + binek.getName());
}
```
