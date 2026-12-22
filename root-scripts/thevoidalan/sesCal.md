# thevoidalan.js — sesCal() (satır 52)

[← thevoidalan.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncuya korkunç sesleri çalar
function sesCal(c, o)
{
    if (!SES_ACIK) return;

    for (var i = 0; i < SESLER.length; i++)
    {
        komut(c, "playsound " + SESLER[i][0] + " master " + o.getName() + " ~ ~ ~ 1 " + SESLER[i][1]);
    }
}
```
