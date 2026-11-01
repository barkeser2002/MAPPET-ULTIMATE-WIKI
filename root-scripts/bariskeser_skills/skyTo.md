# bariskeser_skills.js — skyTo() (satır 2211)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function skyTo(player, url) {
    var s = bkSky(); if (!s) return false;
    try {
        var buf = new s.buf(s.unpooled.buffer());
        var bytes = new s.str(String(url == null ? "" : url)).getBytes(s.cs.UTF_8);
        buf.writeByte(2); buf.writeInt(bytes.length); buf.writeBytes(bytes);
        return bkSend(player.getMinecraftPlayer(), buf);
    } catch (e) { return false; }
}
```
