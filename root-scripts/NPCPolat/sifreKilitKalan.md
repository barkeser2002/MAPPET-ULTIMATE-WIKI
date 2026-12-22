# NPCPolat.js — sifreKilitKalan() (satır 357)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kilit bitene kadar kalan saniye (0 = kilitli degil)
function sifreKilitKalan(c, player)
{
    var st = c.getServer().getStates();
    var t = Number(st.getNumber("bot_kilit_" + player.getUniqueId()));
    var simdi = new Date().getTime();

    return (t > simdi) ? Math.ceil((t - simdi) / 1000) : 0;
}
```
