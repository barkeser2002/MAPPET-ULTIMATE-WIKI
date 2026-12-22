// =====================================================
//  ARKAYA IŞINLAN (Mappet 1.12.2)
//  Giriş: main
//
//  30 blok içindeki, baktığın oyuncunun HEMEN ARKASINA ışınlanırsın ve ona dönük bakarsın.
//  Sohbete hiçbir yazı yazmaz. 30 bloktan uzaktaki ya da bakmadığın bir oyuncuda hiçbir şey olmaz.
// =====================================================

var MESAFE = 1.5;         // hedefin arkasında kaç blok uzakta duracaksın
var TARAMA = 30;          // bakılan oyuncu en fazla kaç blok uzakta olabilir (bu mesafeden uzaksa script çalışmaz)
var YUKSEKLIK_FARKI = 0;  // hedefin yüksekliğine eklenecek değer (0 = aynı seviye)

function bakilanOyuncu(p)
{
    try
    {
        var ray = p.rayTrace(TARAMA);

        if (ray && ray.isEntity())
        {
            var e = ray.getEntity();

            if (e && e.isPlayer() && !e.isSame(p)) return e;
        }
    }
    catch (err)
    {
        mappet.getLogger().error("arkana_isinlan rayTrace hatasi: " + err);
    }

    return null;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var hedef = bakilanOyuncu(p);

    if (!hedef) return;

    try
    {
        // Hedefin baktigi yonun tersi: arkasi
        var yaw = Number(hedef.getRotations().y) * Math.PI / 180;
        var fx = -Math.sin(yaw);
        var fz = Math.cos(yaw);

        var hp = hedef.getPosition();

        var x = hp.x - fx * MESAFE;
        var y = hp.y + YUKSEKLIK_FARKI;
        var z = hp.z - fz * MESAFE;

        // Hedefe bakacak sekilde yon: Minecraft yaw = atan2(-dx, dz)
        var dx = hp.x - x;
        var dz = hp.z - z;
        var bakYaw = Math.atan2(-dx, dz) * 180 / Math.PI;

        p.setPosition(x, y, z);
        p.setRotations(0, bakYaw, bakYaw);
    }
    catch (err)
    {
        mappet.getLogger().error("arkana_isinlan hata: " + err);
    }
}