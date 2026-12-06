# doom.js — botGeriCagir() (satır 2460)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function botGeriCagir(p, r)
{
    if (r.botlar.length === 0)
    {
        bildir(p, "\u00a77Sahada bot yok");

        return;
    }

    var w = p.getWorld();

    for (var i = 0; i < r.botlar.length; i++) botSil(w, r.botlar[i], true);

    r.botlar = [];
    bildir(p, "\u00a77Botlar geri cagrildi");
}
```
