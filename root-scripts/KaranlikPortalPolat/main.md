# KaranlikPortalPolat.js — main() (satır 1054)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  GİRİŞ NOKTASI
// ---------------------------------------------------
function main(c)
{
    // Chat tetikleyicisi "main"e bağlıysa menü/portal AÇMA, mesajı chat() işlesin
    var gelen = null;

    try { gelen = c.getValue("message"); } catch (err) {}

    if (gelen !== null && gelen !== undefined)
    {
        chat(c);

        return;
    }

    var s = c.getSubject();

    if (s === null) return;

    if (!SHIFT_GEREKLI || s.isSneaking())
    {
        menuAc(c, s);   // ışınlanma menüsü (SHIFT_GEREKLI = false iken shift'siz de açılır)
        return;
    }

    portalBaslat(c, s, null);   // shift gerekli ve basılı değil: sadece görsel efekt
}
```
