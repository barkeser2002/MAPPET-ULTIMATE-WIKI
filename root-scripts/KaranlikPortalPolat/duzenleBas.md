# KaranlikPortalPolat.js — duzenleBas() (satır 1485)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function duzenleBas(c, p)
{
    // Herkes kendi butonlarını düzenler. Sahiplik ataması sadece yetkililer içindir.
    if (duzenleyebilirMi(c, p)) sahipligiAl(c, p);

    duzenleAc(c, p);
}
```
