# HasarAlmamaPolat.js — kontrol() (satır 141)

[← HasarAlmamaPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yakındaki oyunculardan biri beni nişan alıyor mu?
function kontrol(c, p, st)
{
    // Önce mermiden kaçmayı dene (en acil olan bu)
    if (MERMI_KAC)
    {
        try
        {
            if (mermidenKac(c, p, st))
            {
                return;
            }
        }
        catch (err)
        {
            hataYaz("mermi", err);
        }
    }

    var simdi = Date.now();

    if (simdi - st.getNumber(K_SON) < BEKLEME_MS)
    {
        return;
    }

    var liste = c.getServer().getAllPlayers();
    var pp = p.getPosition();
    var limit = (ERISIM + 1) * (ERISIM + 1);

    for (var i = 0; i < liste.size(); i++)
    {
        var o = liste.get(i);

        if (o.isSame(p) || o.getDimension() !== p.getDimension() || o.getGameMode() === 3)
        {
            continue;
        }

        var op = o.getPosition();
        var dx = op.x - pp.x;
        var dy = op.y - pp.y;
        var dz = op.z - pp.z;

        if (dx * dx + dy * dy + dz * dz > limit)
        {
            continue; // çok uzak, ray hesabına gerek yok
        }

        var ray = o.rayTrace(ERISIM);

        if (ray && ray.isEntity() && ray.getEntity().isSame(p))
        {
            if (DEBUG)
            {
                p.send("§8[arka] " + o.getName() + " sana nişan aldı, arkasına geçiliyor");
            }

            if (arkayaGec(c, p, o))
            {
                st.setNumber(K_SON, simdi);

                if (KORUMA_ARKAYA)
                {
                    korumaVer(p);
                }

                return;
            }
            else if (DEBUG)
            {
                p.send("§8[arka] " + o.getName() + " kişisinin arkasında boş yer bulunamadı");
            }
        }
    }
}
```
