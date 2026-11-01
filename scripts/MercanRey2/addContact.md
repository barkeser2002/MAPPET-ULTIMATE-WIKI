# MercanRey2.js — addContact() (satır 423)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function addContact(contacts, entity)
{
    contacts[String(entity.getUniqueId())] = String(entity.getName());
}
```
