# IScriptEntity.setMorph

[← IScriptEntity](index.md) · [← Master](../../wiki.md)

setMorph(AbstractMorph morph)

boolean Set entity's morph (works with player and NPCs).

Returns: if entity's morph was changed successfully.

Örnek (Javadoc):

```javascript
var morph = mappet.createMorph("{Name:\"blockbuster.alex\"}");

// Assuming c.getSubject() is a player or an NPC
c.getSubject().setMorph(morph);
```

Scriptte kullanım: dovus.js → [morphUygula()](../../root-scripts/dovus/morphUygula.md)
