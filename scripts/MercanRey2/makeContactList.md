# MercanRey2.js — makeContactList() (satır 452)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function makeContactList(contacts)
{
    var list = [];

    for (var key in contacts)
    {
        if (Object.prototype.hasOwnProperty.call(contacts, key))
        {
            list.push(contacts[key] + "#" + key);
        }
    }

    return list;
}
```
