# uzaytasi.js — varlikBul() (satır 230)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function varlikBul(c, uuid)
{
    try
    {
        var e = c.getServer().getEntity(String(uuid));

        return (e === undefined) ? null : e;
    }
    catch (err) { return null; }
}
```
