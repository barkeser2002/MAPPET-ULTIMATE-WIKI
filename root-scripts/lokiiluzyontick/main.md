# lokiiluzyontick.js — main() (satır 1)

[← lokiiluzyontick.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var n = c.getSubject();
    var s = n.getStates();

    s.add("t", 1);

    /* 200 tick = 10 saniye */
    if (s.getNumber("t") >= 200)
    {
        n.remove();
    }
}
```
