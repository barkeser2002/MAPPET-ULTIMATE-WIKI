# KaranlikPortalPolat.js — sahipligiAl() (satır 301)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function sahipligiAl(c, p)
{
    if (SAHIP_ADI !== "") return;

    var st = c.getServer().getStates();
    var kayitli = String(st.getString(K_SAHIP));

    if (kayitli === "" || kayitli === "null") st.setString(K_SAHIP, String(p.getName()));
}
```
