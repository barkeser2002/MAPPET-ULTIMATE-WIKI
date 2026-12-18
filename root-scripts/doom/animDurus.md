# doom.js — animDurus() (satır 1920)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Surekli durumlar (ust siradaki baskindir) ve tuttuklari poz
function animDurus(r)
{
    if (r.ulti) return "ulti";
    if (r.isin) return "isin";
    if (r.blast) return "blast";
    if (r.tk) return "tk";
    if (r.kalkan) return "kalkan";
    if (r.ucus) return r.ucusKademe > 0 ? "hizlan" : "ucus";

    return "";
}
```
