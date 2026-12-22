# athenarpmerkezi2.js — okay() (satır 528)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function okay(msg, extra)
{
    var r = { ok: true, msg: msg };

    if (extra) for (var k in extra) r[k] = extra[k];

    return r;
}
```
