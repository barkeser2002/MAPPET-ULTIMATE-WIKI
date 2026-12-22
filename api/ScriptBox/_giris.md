# ScriptBox — giriş

[← ScriptBox](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

Eksenlere paralel kutu: bölge denetimi ve blok arama için. Alanları `minX`, `minY`, `minZ`, `maxX`, `maxY`, `maxZ`.

Nasıl alınır: `mappet.box(minX, minY, minZ, maxX, maxY, maxZ)`, `varlik.getBoundingBox()`

```javascript
function main(c)
{
    var subject = c.getSubject();
    var subjectPosition = subject.getPosition();
    var box = mappet.box(-10, 4, -10, 10, 6, 10);
    if (box.contains(subjectPosition)){
        c.send("the player in in the box")
    }
}
```
