# IScriptEntity.getLook

[← IScriptEntity](index.md) · [← Master](../../wiki.md)

getLook()

ScriptVector Get a vector in which direction entity looks.

Örnek (Javadoc):

```javascript
var look = c.getSubject().getLook();

c.getSubject().setMotion(look.x * 0.5, look.y * 0.5, look.z * 0.5);
```

Scriptte kullanım: dovus.js → [hedefBulOyuncu()](../../root-scripts/dovus/hedefBulOyuncu.md) (bakış konisiyle hedef seçimi)
