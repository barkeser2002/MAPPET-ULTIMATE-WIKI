# soldierboy.js — cvYoksa() (satır 247)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function cvYoksa(p)
{
    try
    {
        var s = p.getStates();

        return s.has("cv_yok") && Number(s.getNumber("cv_yok")) === 1;
    }
    catch (err) { return false; }
}
```
