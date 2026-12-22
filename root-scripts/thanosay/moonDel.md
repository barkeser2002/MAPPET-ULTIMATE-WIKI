# thanosay.js — moonDel() (satır 163)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function moonDel(uid)
{
    mappet.set(NS + "m." + uid, "");

    var a = actGet(), out = [];

    for (var i = 0; i < a.length; i++)
    {
        if (a[i] !== uid) out.push(a[i]);
    }

    actSet(out);
}
```
