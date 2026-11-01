# MercanRey2.js — getKnowledgeDb() (satır 685)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function getKnowledgeDb()
{
    var db = mappet.get(KNOWLEDGE_KEY);

    if (db == null || db.people == null)
    {
        var old = mappet.get(OLD_KNOWLEDGE_KEY);
        db = old != null && old.people != null ? old : { people: {} };
    }

    return db;
}
```
