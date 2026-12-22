// yasak-bolge.js: izinsiz gireni uyarır, geri iter, ısrar ederse çıkışa bırakır
// Tetikleyici: server_tick (Frequency 10) -> main

// izin: bu state değerlerinden biri tutarsa oyuncu girebilir
var BOLGELER = [
    { ad: "Karakol cephaneliği", boyut: 0, x1: 200, y1: 60, z1: 50, x2: 212, y2: 70, z2: 60,
      izin: { rp_meslek: ["polis"] }, cikis: [198, 64, 55] },
    { ad: "Ameliyathane", boyut: 0, x1: -80, y1: 60, z1: 20, x2: -70, y2: 68, z2: 30,
      izin: { rp_meslek: ["doktor"] }, cikis: [-68, 64, 25] }
];

var ISRAR = 6;                     // bu kadar uyarıdan sonra (yarım saniyede bir) çıkışa ışınla

function izinli(p, b)
{
    var st = p.getStates();

    if (st.getNumber("rp_yetkili") === 1 || p.getGameMode() === 3) return true;

    for (var anahtar in b.izin)
    {
        if (b.izin[anahtar].indexOf(String(st.getString(anahtar))) >= 0) return true;
    }

    return false;
}

function icinde(p, b)
{
    var s = p.getPosition();

    return p.getDimension() === b.boyut && s.x >= b.x1 && s.x < b.x2 + 1 && s.y >= b.y1 && s.y < b.y2 + 1 && s.z >= b.z1 && s.z < b.z2 + 1;
}

function main(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), anahtar = "yasak." + p.getUniqueId(), bulunan = null;

        // İç içe bölgelerde hepsinin izni gerekir: izinsiz olunan ilk bölge yeter
        for (var j = 0; j < BOLGELER.length && !bulunan; j++) if (icinde(p, BOLGELER[j]) && !izinli(p, BOLGELER[j])) bulunan = BOLGELER[j];

        if (!bulunan) { mappet.set(anahtar, 0); continue; }

        var sayi = Number(mappet.get(anahtar) || 0) + 1;

        mappet.set(anahtar, sayi);
        cikar(p, bulunan, sayi);
    }
}

function cikar(p, b, sayi)
{
    p.sendActionBar("§c" + b.ad + ": izinsiz giriş yasak!");

    if (sayi === 1) p.playStaticSound("minecraft:block.note.bass", 1, 0.6);

    if (sayi >= ISRAR)
    {
        p.dismount();                  // binekteyken oyun oyuncuyu bineğe geri çeker
        p.setPosition(b.cikis[0] + 0.5, b.cikis[1], b.cikis[2] + 0.5);
        return;
    }

    // Çıkış noktasına doğru hafifçe it
    var s = p.getPosition(), dx = b.cikis[0] + 0.5 - s.x, dz = b.cikis[2] + 0.5 - s.z, boy = Math.sqrt(dx * dx + dz * dz) || 1;

    p.setMotion(dx / boy * 0.6, 0.15, dz / boy * 0.6);
}
