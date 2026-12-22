# PolatCiftPortal.js — duyur() (satır 121)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
// Aktif / deaktif mesajları: hedef oyuncunun MESAJ_MESAFE blok çevresindeki herkese
// (hedefin kendisi ve scripti çalıştıran da dahil) gider.
function duyur(c, sahip, hedef, mesaj)
{
    try
    {
        var gonderilen = {};
        var hp = hedef.getPosition();
        var hb = boyutNo(hedef);
        var liste = c.getServer().getAllPlayers();

        for (var i = 0; i < liste.length; i++)
        {
            var o = liste[i];
            var ad = String(o.getName());
            var ob = boyutNo(o);

            if (hb !== null && ob !== null && hb !== ob) continue;

            var op = o.getPosition();
            var dx = op.x - hp.x, dy = op.y - hp.y, dz = op.z - hp.z;

            if (Math.sqrt(dx * dx + dy * dy + dz * dz) <= MESAJ_MESAFE)
            {
                o.send(mesaj);
                gonderilen[ad] = true;
            }
        }

        // Scripti çalıştıran uzaktaysa da mesajı görsün
        if (sahip && !gonderilen[String(sahip.getName())]) sahip.send(mesaj);
    }
    catch (err) {}
}
```
