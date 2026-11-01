# MercanRey4.js — getKnowledge() (satır 44)

[← MercanRey4.js](index.md) · [← Master](../../wiki.md)

```javascript
function getKnowledge(uuid)
{
    var db = mappet.get(KNOWLEDGE_KEY);

    if (db == null || db.people == null)
    {
        db = mappet.get(OLD_KNOWLEDGE_KEY);
    }

    if (db == null || db.people == null)
    {
        return null;
    }

    return db.people[String(uuid)];
}
```
