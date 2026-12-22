# athenarpmerkezi2.js — allTickets() (satır 440)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function allTickets(st)
{
    var keys = Java.from(st.keys());
    var out = [];

    for (var i = 0; i < keys.length; i++)
    {
        var k = String(keys[i]);

        if (k.indexOf("athena.t.") !== 0) continue;

        var t = getTicket(st, k.substring(9));

        if (t) out.push(t);
    }

    return out;
}
```
