# athenastore.js — magazaHandler() (satır 820)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  OLAYLAR
// ---------------------------------------------------
function magazaHandler(c)
{
    try { magazaHandler_ic(c); }
    catch (err) { hataBildir(c, "magaza", err); }
}
```
