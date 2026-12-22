# amasyalimentalhistory.js — mhSinemaDur() (satır 2732)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function mhSinemaDur(c)
{
    try
    {
        var p = c.getSubject();

        if (p !== null && p !== undefined) PS(p).setNumber("mh_sin", 0);
    }
    catch (err) {}
}
```
