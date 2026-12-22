# simbiyotkubbe.js — kubbeAcil() (satır 1269)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// Y\u00f6netici acil durum: her \u015feyi an\u0131nda eski haline getirir
function kubbeAcil(c)
{
    try
    {
        tamTemizlik(c, ST(c));

        c.getSubject().send(SS + "a[Kubbe] Her \u015fey eski haline getirildi.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}
```
