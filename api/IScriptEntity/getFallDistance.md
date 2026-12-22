# IScriptEntity.getFallDistance

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
float getFallDistance()
```

Son yere basıştan beri düşülen blok sayısını döndürür.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().getFallDistance() > 10) c.getSubject().send("Uzun bir düşüş!");
}
```
