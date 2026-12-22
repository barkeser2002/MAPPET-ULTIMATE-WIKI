# YeniTanriGazabi.js — komut() (satır 79)

[← YeniTanriGazabi.js](index.md) · [← Master](../../wiki.md)

```javascript
function komut(p, k)
{
    try
    {
        p.executeCommand(k);
    }
    catch (e)
    {
        var d = p.getStates();

        if (d.getNumber("gz_hata") !== 1)
        {
            d.setNumber("gz_hata", 1);
            p.send("[Gazap] Komut hatasi: " + e);
        }
    }
}
```
