# RuhDegistirmePolat.js — baslikGoster() (satır 127)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function baslikGoster(c, p, baslik, alt)
{
    try
    {
        c.executeCommand('/title ' + p.getName() + ' title {"text":"' + baslik + '","color":"dark_purple","bold":true}');
        c.executeCommand('/title ' + p.getName() + ' subtitle {"text":"' + alt + '","color":"gray"}');
    }
    catch (err) {}
}
```
