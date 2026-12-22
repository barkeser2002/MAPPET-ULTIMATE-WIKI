# spawnpelerin.js — sonrakiForm() (satır 390)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function sonrakiForm(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return; }

        formSec(c, p, (ayarOku(p.getStates()).form + 1) % FORM.length);
    }
    catch (err) { hataGoster(c, "sonrakiForm", err); }
}
```
