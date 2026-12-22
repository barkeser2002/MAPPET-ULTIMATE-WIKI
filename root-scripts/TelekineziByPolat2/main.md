# TelekineziByPolat2.js — main() (satır 240)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  GIRIS
// ---------------------------------------------------
function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer()) return;

    // SHIFT basiliysa telekinezi degil, renk menusu
    if (shiftBasili(oyuncu))
    {
        renkMenusuAc(c, oyuncu, "");

        return;
    }

    var uuid = oyuncu.getUniqueId();
    var durumlar = oyuncu.getStates();

    if (telekineziAcikMi(c, uuid))
    {
        telekineziAyarla(c, uuid, 0);

        oyuncu.send("§c[TELEKINEZI] Kapatildi!");
    }
    else
    {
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

        try { hedef.setNoGravity(true); } catch (e) {}

        oyuncu.send("§a[TELEKINEZI] Acildi! §7(Renk menusu: SHIFT basili tutarak calistir)");

        kavramaPatlama(c.getWorld(), renkOku(oyuncu), hedefPos.x, hedefPos.y + 1.0, hedefPos.z);

        telekineziDongusu(c, oyuncu, hedef, uuid, 0);
    }
}
```
