# TelekineziByPolat.js — main() (satır 316)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer())
    {
        return;
    }

    var uuid = oyuncu.getUniqueId();
    var durumlar = oyuncu.getStates();

    if (telekineziAcikMi(c, uuid))
    {
        // --- KAPAT ---
        telekineziAyarla(c, uuid, 0);

        oyuncu.send("§c[TELEKINEZI] Kapatildi!");
        // Hedefin yer cekimi, hala calisan dongunun bir sonraki tick'inde
        // (asagidaki telekineziDongusu icinde) otomatik olarak geri acilir.
    }
    else
    {
        // --- AC: once hedef bul ---
        var hedef = hedefBul(c, oyuncu);

        if (!hedef)
        {
            oyuncu.send("§eBakışınızın altında (20 blok içinde) kontrol edilebilir bir hedef bulunamadı.");
            return;
        }

        var pos = oyuncu.getPosition();
        var hedefPos = hedef.getPosition();
        var dx = hedefPos.x - pos.x;
        var dy = (hedefPos.y + 1.0) - (pos.y + 1.62);
        var dz = hedefPos.z - pos.z;
        var tutmaMesafesi = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (tutmaMesafesi < 1) tutmaMesafesi = 1;
        if (tutmaMesafesi > TELEKINEZI_MENZIL) tutmaMesafesi = TELEKINEZI_MENZIL;

        telekineziAyarla(c, uuid, 1);
        durumlar.setNumber("telekinezi_mesafe", tutmaMesafesi);

        try
        {
            hedef.setNoGravity(true);
        }
        catch (e)
        {
            // setNoGravity bu surumde yoksa sorun degil; pozisyonu her tick
            // zorla belirledigimiz icin dusme zaten gorunmeyecek.
        }

        oyuncu.send("§a[TELEKINEZI] Acildi!");

        // Kavrama patlamasi: hedefin bulundugu yerde
        kavramaPatlama(c.getWorld(), hedefPos.x, hedefPos.y + 1.0, hedefPos.z);

        telekineziDongusu(c, oyuncu, hedef, uuid, 0);
    }
}
```
