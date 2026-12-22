# NPCPolat.js — benimVurdugum() (satır 910)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// SENİN vurduğun kişiyi bulur: bakış yönündeki, canı az önce düşen ya da kol salladığın kişi
function benimVurdugum(c, player, pos, bots)
{
    var eski = {};

    try { eski = JSON.parse(String(c.getValue("hpmap") || "{}")); } catch (err) { eski = {}; }

    var yeni = {};
    var bulunan = null;
    var enIyi = 0.8; // bakış yönüne yakınlık (cos) - yaklaşık 37 derece
    var sallaniyor = kolSallaniyor(player);
    var look = player.getLook();
    var ll = Math.sqrt(look.x * look.x + look.y * look.y + look.z * look.z);

    if (ll < 0.01) ll = 1;

    var liste = c.getWorld().getEntities(pos.x, pos.y + 1, pos.z, 8);

    for each (var e in liste)
    {
        if (e.isSame(player)) continue;
        if (!e.isLivingBase()) continue;
        if (isBot(e.getUniqueId(), bots)) continue;

        var id = String(e.getUniqueId());
        var h = e.getHp();

        yeni[id] = h;

        if (korunuyor(player, e)) continue;

        var vurdu = (eski[id] !== undefined && h < eski[id]);

        if (vurdu || sallaniyor)
        {
            var p = e.getPosition();
            var dx = p.x - pos.x;
            var dy = (p.y + 0.9) - (pos.y + 1.62);
            var dz = p.z - pos.z;
            var d = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (d > 0.01 && d < 7)
            {
                var cos = (dx * look.x + dy * look.y + dz * look.z) / (d * ll);

                // Canı düştüyse geniş açı, sadece kol salladıysan dar açı ve yakın mesafe
                if (cos > enIyi && (vurdu || (cos > 0.95 && d < 5)))
                {
                    enIyi = cos;
                    bulunan = e;
                }
            }
        }
    }

    c.setValue("hpmap", JSON.stringify(yeni));

    return bulunan;
}
```
