# IScriptEntity.getMorph

[← IScriptEntity](index.md) · [← Master](../../wiki.md)

getMorph()

AbstractMorph Get entity's morph (works with player and NPCs).

Örnek (Javadoc):

```javascript
// Assuming s is a player
var s = c.getSubject();
var morph = mappet.createMorph("{Name:\"blockbuster.alex\"}");
var entityMorph = s.getMorph();

if (entityMorph != null && entityMorph.equals(morph))
{
    c.send(s.getName() + " is morphed into Alex morph!");
}
```

Scriptte kullanım: dovus.js → [morphMetni()](../../root-scripts/dovus/morphMetni.md) (morph'u SNBT metnine çevirir)
