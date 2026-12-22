/*
 * gorev-pusulasi.js
 * Aktif göreve göre hedefin yönünü ve uzaklığını ekranın altında gösterir.
 *
 * Bağlama: Genel tetikleyiciler > Sunucu: tik -> fonksiyon "tik", Sıklık 5
 * Oyuncu kapatmak isterse: pusula_kapali state'ini 1 yap.
 */

// Yukarıdan aşağı bakılır, koşulu tutan ilk satır gösterilir.
// gorev: Mappet görevi sürüyorsa. state + deger: state o değerdeyse.
var HEDEFLER = [
    { gorev: "kurt_avi",   ad: "Kurt ini",      x: 210,  y: 70, z: -340, boyut: 0 },
    { gorev: "odun_topla", ad: "Köy ormanı",    x: 60,   y: 66, z: 120,  boyut: 0 },
    { state: "degirmen_ipucu", deger: 1, ad: "Eski değirmen", x: 80, y: 66, z: -210, boyut: 0 }
];
var VARDI = 6;                                          // bu kadar yakındayken yazı yerine ışık sütunu çıkar

var OKLAR = ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"];

function tik(c)
{
    var oyuncular = c.getServer().getAllPlayers();

    for (var i = 0; i < oyuncular.size(); i++)
    {
        var p = oyuncular.get(i);
        var h = hedefi(p);

        if (h) goster(p, h);
    }
}

function hedefi(p)
{
    var st = p.getStates();

    if (st.getNumber("pusula_kapali") === 1) return null;

    for (var i = 0; i < HEDEFLER.length; i++)
    {
        var h = HEDEFLER[i];

        if (h.gorev && p.getQuests().has(h.gorev) && !p.getQuests().isComplete(h.gorev)) return h;
        if (h.state && st.getNumber(h.state) === h.deger) return h;
    }

    return null;
}

function goster(p, h)
{
    if (p.getDimension() !== h.boyut) { p.sendActionBar("§7" + h.ad + ": başka bir dünyada"); return; }

    var y = p.getPosition();
    var dx = h.x + 0.5 - y.x, dz = h.z + 0.5 - y.z;
    var uzak = Math.sqrt(dx * dx + dz * dz);

    if (uzak <= VARDI)
    {
        p.getWorld().spawnParticles(p, mappet.getParticleType("endRod"), true, h.x + 0.5, h.y + 1.5, h.z + 0.5, 6, 0.1, 1.2, 0.1, 0.01);
        p.sendActionBar("§a✔ §f" + h.ad);
        return;
    }

    var kot = h.y - y.y;
    var dikey = kot > 4 ? " §8▲" : (kot < -4 ? " §8▼" : "");

    p.sendActionBar("§e" + ok(p.getYaw(), dx, dz) + " §f" + h.ad + " §7" + Math.round(uzak) + " m" + dikey);
}

// Hedefin yönü ile oyuncunun baktığı yön arasındaki fark 8 oktan birine çevrilir
function ok(yaw, dx, dz)
{
    var hedefYaw = Math.atan2(-dx, dz) * 180 / Math.PI;     // Minecraft'ta 0 = güney, 90 = batı
    var fark = ((hedefYaw - yaw) % 360 + 360) % 360;

    return OKLAR[Math.round(fark / 45) % 8];
}
