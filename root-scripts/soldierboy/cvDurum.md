# soldierboy.js — cvDurum() (satır 371)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function cvDurum(h)
{
    try
    {
        var s = h.getStates();

        if (s.has("cv_yok") && Number(s.getNumber("cv_yok")) === 1) return "yok";
        if (superMi(h)) return "super";
    }
    catch (err) { }

    return "insan";
}
```
