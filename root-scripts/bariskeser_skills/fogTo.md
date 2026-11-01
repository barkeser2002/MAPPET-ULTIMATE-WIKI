# bariskeser_skills.js — fogTo() (satır 2220)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function fogTo(player, r, g, b, active) {
    var s = bkSky(); if (!s) return false;
    try {
        var buf = new s.buf(s.unpooled.buffer());
        buf.writeByte(0); buf.writeFloat(r); buf.writeFloat(g); buf.writeFloat(b); buf.writeBoolean(active);
        return bkSend(player.getMinecraftPlayer(), buf);
    } catch (e) { return false; }
}
```
