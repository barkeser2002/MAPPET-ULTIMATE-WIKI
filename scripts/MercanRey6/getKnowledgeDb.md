# MercanRey6.js — getKnowledgeDb() (satır 18)

[← MercanRey6.js](index.md) · [← Master](../../wiki.md)

```javascript
function getKnowledgeDb()
{
    var db = mappet.get(KNOWLEDGE_KEY);

    if (db == null || db.people == null)
    {
        db = mappet.get(OLD_KNOWLEDGE_KEY);
    }

    if (db == null || db.people == null)
    {
        return {
            people: {}
        };
    }

    return db;
}
```
