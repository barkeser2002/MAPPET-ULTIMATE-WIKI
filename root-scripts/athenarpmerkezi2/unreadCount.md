# athenarpmerkezi2.js — unreadCount() (satır 391)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function unreadCount(st, name)
{
    var l = inboxOf(st, name);
    var n = 0;

    for (var i = 0; i < l.length; i++)
    {
        if (!l[i].s) n++;
    }

    return n;
}
```
