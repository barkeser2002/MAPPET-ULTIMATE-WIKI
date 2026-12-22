# IScriptEntity.getPitch

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
float getPitch()
```

Dikey bakış açısını döndürür: -90 yukarı, 0 düz, 90 aşağı.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().getPitch() < -60) c.getSubject().send("Gökyüzüne bakıyorsun.");
}
```
