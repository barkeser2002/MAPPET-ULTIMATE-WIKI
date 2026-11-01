# Saydam.js — main() (satır 1)

[← Saydam.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = c.getSubject();
    var mc = p.getMinecraftPlayer();

    var cap = mc.field_71075_bZ;

    /* allowFlying */
    cap.field_75100_b = true;

    /* flying */
    cap.field_75101_c = true;

    /* invulnerable */
    cap.field_75102_a = true;

    /* creative */
    cap.field_75098_d = true;

    /* noclip server-side */
    mc.field_70145_X = true;

    /* send packet */
    var SPacketPlayerAbilities =
        Java.type("net.minecraft.network.play.server.SPacketPlayerAbilities");

    var packet = new SPacketPlayerAbilities(cap);

    mc.field_71135_a.func_147359_a(packet);

    p.send("packet gonderildi");
}
```
