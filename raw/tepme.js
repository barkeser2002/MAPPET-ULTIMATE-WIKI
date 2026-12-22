// ================== AYARLAR ==================
// Daha hizli: toplam 3 tick (0.25 saniye) icinde biter.
// Once hizlica 4 derece yukari cikar, sonra hemen 2 derece geri iner.
var RECOIL_ADIMLARI = [
    -4, -2,        // yukari cikis (toplam -4, 2 tick)
    0.9, 0.7, 0.4       // hizli gevseme (toplam +2, 3 tick)
];

function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer())
    {
        return;
    }

    var pos = oyuncu.getPosition();
    try { oyuncu.playSound("pearlstudios:spine", pos.x, pos.y, pos.z, 1, 1); } catch (e) {}

    recoilAdimi(c, oyuncu, 0);
}

function recoilAdimi(c, oyuncu, index)
{
    if (index >= RECOIL_ADIMLARI.length)
    {
        return;
    }

    var delta = RECOIL_ADIMLARI[index];
    var rot = oyuncu.getRotations(); // {x: pitch, y: govde yaw, z: kafa yaw}

    var yeniPitch = rot.x + delta;

    // Pitch -90 (yukari) ile 90 (asagi) arasinda sinirlandir
    if (yeniPitch < -90) yeniPitch = -90;
    if (yeniPitch > 90) yeniPitch = 90;

    try
    {
        oyuncu.setRotations(yeniPitch, rot.y, rot.z);
    }
    catch (e)
    {
        // setRotations yoksa sessizce vazgec, komut kullanmiyoruz
        return;
    }

    c.scheduleScript(1, function (ctx)
    {
        recoilAdimi(ctx, oyuncu, index + 1);
    });
}