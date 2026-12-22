# TelekineziByPolat.js — telekineziDongusu() (satır 437)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](telekineziDongusu-2.md)

```javascript
function telekineziDongusu(c, oyuncu, hedef, uuid, adim)
{
    if (adim === undefined || adim === null)
    {
        adim = 0;
    }

    // --- YENI: Scripti calistiran oyuncu oyundan ciktiysa telekinezi otomatik durur ---
    if (!oyuncuOnlineMi(c, uuid))
    {
        telekineziAyarla(c, uuid, 0);
        hedefiSerbestBirak(hedef);
        return;
    }

    if (!telekineziAcikMi(c, uuid))
    {
        // Kapatildi - hedefi serbest birak (yer cekimini geri ac) ve dur
        hedefiSerbestBirak(hedef);
        return;
    }

    try
    {
        var durumlar = oyuncu.getStates();
        var pos = oyuncu.getPosition();
        var rot = oyuncu.getRotations();
        var mesafe = durumlar.getNumber("telekinezi_mesafe");

        var eyeX = pos.x;
        var eyeY = pos.y + 1.62;
        var eyeZ = pos.z;

        var yawRad = rot.z * (Math.PI / 180);
        var pitchRad = rot.x * (Math.PI / 180);

        var dirX = -Math.sin(yawRad) * Math.cos(pitchRad);
        var dirY = -Math.sin(pitchRad);
        var dirZ = Math.cos(yawRad) * Math.cos(pitchRad);

        var hedefX = eyeX + dirX * mesafe;
        var hedefY = eyeY + dirY * mesafe - 1.0; // hedefin govde/ayak hizasina getir
        var hedefZ = eyeZ + dirZ * mesafe;

        hedef.setPosition(hedefX, hedefY, hedefZ);
        hedef.setMotion(0, 0, 0);

        // --- PARTIKUL: enerji isini + hedefin etrafi + el parlamasi ---
        if (PARTIKUL && adim % EFEKT_ARALIK === 0)
        {
            var world = c.getWorld();
```
