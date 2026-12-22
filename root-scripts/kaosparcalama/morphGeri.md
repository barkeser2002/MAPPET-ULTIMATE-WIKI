# kaosparcalama.js — morphGeri() (satır 1057)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  TEM\u0130ZLEME
// ---------------------------------------------------------------------
function morphGeri(h)
{
    var hs = h.getStates();
    var m = str(hs, "zk_m0");

    try
    {
        if (num(hs, "zk_on", 0) === 1)
        {
            if (m !== "") h.setMorph(mappet.createMorph(m));
            else h.setMorph(null);
        }
    }
    catch (err) { }

    hs.setString("zk_m0", "");
}
```
