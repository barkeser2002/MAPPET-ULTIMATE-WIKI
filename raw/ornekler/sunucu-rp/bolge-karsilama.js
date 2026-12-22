// bolge-karsilama.js: bölgeye girince ekranda ad, çıkınca kısa bilgi
// Tetikleyici: server_tick (Frequency 10) -> main

// Küçük bölge üstte dursun: ilk eşleşen kazanır. x1 ve z1 küçük, x2 ve z2 büyük değer olmalı
var BOLGELER = [
    { ad: "§6Belediye",    alt: "§7Silah çekmek yasak", boyut: 0, x1: 20,   z1: 190,  x2: 60,  z2: 230 },
    { ad: "§bLiman",       alt: "§7Balıkçılar çarşısı", boyut: 0, x1: 380,  z1: -140, x2: 460, z2: -40 },
    { ad: "§eEski Şehir",  alt: "§7Hoş geldin",         boyut: 0, x1: -200, z1: -200, x2: 300, z2: 300 }
];

function bul(p)
{
    var pos = p.getPosition(), boyut = p.getDimension();

    for (var i = 0; i < BOLGELER.length; i++)
    {
        var b = BOLGELER[i];

        if (b.boyut === boyut && pos.x >= b.x1 && pos.x < b.x2 + 1 && pos.z >= b.z1 && pos.z < b.z2 + 1) return b;
    }

    return null;
}

function main(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), anahtar = "karsilama." + p.getUniqueId();
        var eski = String(mappet.get(anahtar) || ""), b = bul(p), yeni = b ? b.ad : "";

        if (eski === yeni) continue;                               // yer değişmedi

        mappet.set(anahtar, yeni);

        if (b)
        {
            p.sendTitleDurations(8, 30, 12);
            p.sendSubtitle(b.alt);                                  // alt başlık başlıktan önce
            p.sendTitle(b.ad);
        }
        else p.sendActionBar(eski + " §7bölgesinden çıktın.");
    }
}
