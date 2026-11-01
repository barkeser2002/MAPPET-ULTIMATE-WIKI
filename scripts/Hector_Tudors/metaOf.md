# Hector_Tudors.js — metaOf() (satır 371)

[← Hector_Tudors.js](index.md) · [← Master](../../wiki.md)

```javascript
function metaOf(key) {
    for (var i = 0; i < SKILLS.length; i++) if (SKILLS[i].k === key) return SKILLS[i];
    return { f: key, cd: 1000 };
}
```
