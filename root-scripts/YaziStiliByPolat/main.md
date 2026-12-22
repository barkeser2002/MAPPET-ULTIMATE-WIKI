# YaziStiliByPolat.js — main() (satır 104)

[← YaziStiliByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  GUI
// ---------------------------------------------------
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    // Chat tetikleyicisinden mi geldi? (message degeri varsa evet)
    var gelen = null;

    try { gelen = c.getValue("message"); } catch (e) { gelen = null; }

    if (gelen !== null && gelen !== undefined)
    {
        var m = String(gelen).trim().toLowerCase();

        if (m === "!stil")
        {
            try { c.cancel(); } catch (e2) {}

            guiAc(c, p);

            return;
        }

        sohbet(c);

        return;
    }

    guiAc(c, p);
}
```
