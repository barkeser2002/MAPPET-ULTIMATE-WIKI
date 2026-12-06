# doom.js — hazirla() (satır 1035)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Mod acik mi, dongu yasiyor mu, oyuncu canli mi: yetenek oncesi ortak denetim
function hazirla(c, p, bildirim)
{
    if (!yetkili(p)) return null;

    if (!modAcik(p))
    {
        if (bildirim) bildir(p, "\u00a77Once modu ac");

        return null;
    }

    var r = rtAl(p);

    if (!donguCanli(r)) r = baslat(c, p);
    if (r.olu) return null;

    return r;
}
```
