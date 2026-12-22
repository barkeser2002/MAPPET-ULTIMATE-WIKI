# YaziStiliByPolat.js — stilHandler() (satır 187)

[← YaziStiliByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function stilHandler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed()) return;

    var last = String(ctx.getLast());
    var st = p.getStates();
    var secilen = "";

    if (last === "stil_303") { st.setString(K_STIL, "303"); secilen = "303"; }
    else if (last === "stil_master") { st.setString(K_STIL, "master"); secilen = "master"; }
    else if (last === "stil_normal") { st.reset(K_STIL); secilen = ""; }
    else return;

    p.closeUI();

    // 303 / Master: /execute @s ~ ~ ~ /mute <isim>   |   Normal: /execute @s ~ ~ ~ /unmute <isim>
    try
    {
        var isim = String(p.getName());
        var komut = (secilen === "")
            ? "/execute @s ~ ~ ~ /unmute " + isim
            : "/execute @s ~ ~ ~ /mute " + isim;

        c.executeCommand(komut);
    }
    catch (eK) {}

    // Kisa onay: sadece actionbar (sohbete yazmaz)
    try { c.executeCommand("/title " + p.getName() + " actionbar {\"text\":\"Yazı stili: " + stilAdi(secilen) + "\",\"color\":\"gray\"}"); } catch (e) {}
}
```
