# YaziStiliByPolat.js — chat() (satır 294)

[← YaziStiliByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Eski scriptlerdeki gibi: Ayarlar > Tetikleyiciler > "Chat" -> bu script, fonksiyon: chat
function chat(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = "";

    try { m = String(c.getValue("message")).trim().toLowerCase(); } catch (e) { return; }

    if (m === "!stil")
    {
        try { c.cancel(); } catch (e2) {}

        guiAc(c, p);

        return;
    }

    sohbet(c);
}
```
