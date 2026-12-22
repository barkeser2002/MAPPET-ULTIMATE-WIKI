# TelsizByPolat.js — uyeAt() (satır 1081)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function uyeAt(c, p, atilacak)
{
    var gid = String(p.getStates().getString("wp_karsi"));

    if (grupSahibi(c, gid) !== p.getName() || atilacak === p.getName() || !grupUyesiMi(c, gid, atilacak))
    {
        return;
    }

    var adi = grupAdi(c, atilacak, gid);

    gruptan_cikar(c, gid, atilacak);

    var uye = c.getServer().getPlayer(atilacak);

    if (uye)
    {
        uye.send("§c[Grup] " + adi + " grubundan çıkarıldın.");
    }

    grupYonetAc(c, p, gid);
}
```
