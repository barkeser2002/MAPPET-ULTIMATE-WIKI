# uzaytasi.js — yapBlink() (satır 604)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function yapBlink(c, p)
{
    var menzil = Math.max(5, Math.min(120, ayarSayi(p, "uz_blink_menzil", 40)));
    var w = p.getWorld();
    var b = bakisBlok(p, menzil);
    var pos = p.getPosition();
    var hx = b.x, hy = b.y, hz = b.z;

    if (b.vurdu) { hx -= b.look.x * 0.8; hy -= b.look.y * 0.8; hz -= b.look.z * 0.8; }

    var g = guvenliYer(w, hx, hy - b.eh, hz);

    if (g === null) return { ok: false, mesaj: "Güvenli bir iniş noktası bulunamadı." };

    var uzak = mesafe3(pos, g);

    if (uzak < 1.5) return { ok: false, mesaj: "Hedef çok yakın." };

    gecmisEkle(p);
    sahneEfekti(c, w, p, pos.x, pos.y, pos.z, 1);
    sesCal(w, p, "minecraft:entity.endermen.teleport", pos.x, pos.y, pos.z, 0.8, 0.9);
    p.setPosition(g.x, g.y, g.z);
    efektVer(p, "resistance", 40, 4);
    sahneEfekti(c, w, p, g.x, g.y, g.z, 1);
    sesCal(w, p, "minecraft:entity.endermen.teleport", g.x, g.y, g.z, 0.8, 1.3);

    return { ok: true, mesaj: "Işınlandın (" + Math.round(uzak) + " blok)" };
}
```
