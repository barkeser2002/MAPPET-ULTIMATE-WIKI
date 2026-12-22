# tepme.js — main() (satır 9)

[← tepme.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer())
    {
        return;
    }

    var pos = oyuncu.getPosition();
    try { oyuncu.playSound("pearlstudios:spine", pos.x, pos.y, pos.z, 1, 1); } catch (e) {}

    recoilAdimi(c, oyuncu, 0);
}
```
