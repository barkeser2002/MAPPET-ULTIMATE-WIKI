// ================== AYARLAR ==================
var MENZIL = 30;   // hedef nokta ne kadar mesafeye kadar aranacak (blok)
var ALAN_YARICAP = 5; // hedef noktadan her yone kac blok

function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer())
    {
        return;
    }

    var hedefNokta = hedefBlokBul(c, oyuncu);

    if (!hedefNokta)
    {
        oyuncu.send("§eBakışınızda uygun bir nokta bulunamadı (" + MENZIL + " blok içinde).");
        return;
    }

    oyuncu.send("§7Hedef nokta: " + hedefNokta.x + ", " + hedefNokta.y + ", " + hedefNokta.z);

    var world = c.getWorld();
    var yakinlar = world.getEntities(hedefNokta.x, hedefNokta.y, hedefNokta.z, ALAN_YARICAP + 10);
    var etkilenenSayisi = 0;

    for (var i = 0; i < yakinlar.length; i++)
    {
        var e = yakinlar[i];

        if (!e || !(e.isPlayer() || e.isNpc()))
        {
            continue;
        }

        var ePos = e.getPosition();
        var dx = ePos.x - hedefNokta.x;
        var dy = ePos.y - hedefNokta.y;
        var dz = ePos.z - hedefNokta.z;
        var mesafe = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (mesafe <= ALAN_YARICAP)
        {
            oyuncu.executeCommand("mp event trigger " + e.getName() + " VoidlarSpine");
            etkilenenSayisi++;
        }
    }

    if (etkilenenSayisi === 0)
    {
        oyuncu.send("§eO alanda kimse bulunamadı.");
    }
    else
    {
        oyuncu.send("§c" + etkilenenSayisi + " kişi etkilendi!");
    }
}

// Oyuncunun baktigi yonde ilk carptigi noktayi (katı blogun bir ustunu) bulur.
function hedefBlokBul(c, oyuncu)
{
    var world = c.getWorld();
    var pos = oyuncu.getPosition();
    var rot = oyuncu.getRotations();

    var eyeX = pos.x;
    var eyeY = pos.y + 1.62;
    var eyeZ = pos.z;

    var yawRad = rot.z * (Math.PI / 180);
    var pitchRad = rot.x * (Math.PI / 180);

    var dirX = -Math.sin(yawRad) * Math.cos(pitchRad);
    var dirY = -Math.sin(pitchRad);
    var dirZ = Math.cos(yawRad) * Math.cos(pitchRad);

    var adim = 0.5;
    var mesafe = 0;
    var sonX = eyeX, sonY = eyeY, sonZ = eyeZ;

    while (mesafe < MENZIL)
    {
        mesafe += adim;

        var x = eyeX + dirX * mesafe;
        var y = eyeY + dirY * mesafe;
        var z = eyeZ + dirZ * mesafe;

        sonX = x; sonY = y; sonZ = z;

        var bx = Math.floor(x);
        var by = Math.floor(y);
        var bz = Math.floor(z);

        var hava = blokHavaMi(world, bx, by, bz);

        if (hava === false)
        {
            return { x: bx, y: by + 1, z: bz };
        }
    }

    return { x: Math.floor(sonX), y: Math.floor(sonY), z: Math.floor(sonZ) };
}

// world objesinde hangi "hava mi" fonksiyonu varsa onu dener.
function blokHavaMi(world, x, y, z)
{
    try { return world.isAirBlock(x, y, z); } catch (e1) {}
    try { return world.getBlock(x, y, z).isAir(); } catch (e2) {}
    try { return world.getBlockId(x, y, z) === 0; } catch (e3) {}

    return null;
}