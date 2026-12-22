// cuzdan.js: oyuncunun parası, para gönderme ve yönetici komutları
// Tetikleyiciler: player_chat -> main, player_login -> giris

var PARA = "rp_para";              // bu bölümdeki bütün scriptler aynı anahtarı kullanır
var BIRIM = " TL";
var BASLANGIC = 500;               // ilk girişte verilen para
var EN_COK_GONDER = 100000;        // tek seferde gönderilebilecek en büyük tutar

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = komutOku(c, "!para");

    if (!ek) return;

    var alt = String(ek[0] || "").toLowerCase();

    if (alt === "") p.send("§7Cüzdanın: §a" + yazi(oku(p)));
    else if (alt === "gonder" || alt === "gönder") gonder(c, p, ek[1], ek[2]);
    else if (alt === "ver" || alt === "al" || alt === "ayarla") yonet(c, p, alt, ek[1], ek[2]);
    else p.send("§7Kullanım: §f!para §7| §f!para gonder <oyuncu> <tutar>");
}

// Mesaj bu komutsa sohbetten siler ve parçalarını döndürür, değilse null
function komutOku(c, ad)
{
    var m = String(c.getValue("message") || "").trim();

    if (m.toLowerCase() !== ad && m.toLowerCase().indexOf(ad + " ") !== 0) return null;

    c.cancel();

    return m.split(/\s+/).slice(1);
}

function oku(p)
{
    return Math.floor(p.getStates().getNumber(PARA));
}

function yaz(p, n)
{
    p.getStates().setNumber(PARA, Math.max(0, Math.floor(n)));
}

function yazi(n)
{
    return String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + BIRIM;
}

// "250" -> 250; eksi, ondalık, harf ve çok uzun sayı -> 0
function tutarOku(s)
{
    return /^\d{1,9}$/.test(String(s || "")) ? parseInt(s, 10) : 0;
}

function yetkiliMi(p)
{
    return p.getStates().getNumber("rp_yetkili") === 1;
}

function gonder(c, p, ad, s)
{
    var tutar = tutarOku(s);

    if (!ad || tutar < 1) { p.send("§7Kullanım: §f!para gonder <oyuncu> <tutar>"); return; }
    if (tutar > EN_COK_GONDER) { p.send("§cTek seferde en çok " + yazi(EN_COK_GONDER) + " gönderebilirsin."); return; }

    var hedef = c.getServer().getPlayer(ad);

    if (!hedef) { p.send("§cOyuncu çevrimdışı: " + ad); return; }
    if (hedef.isSame(p)) { p.send("§cKendine para gönderemezsin."); return; }
    if (oku(p) < tutar) { p.send("§cYetersiz bakiye. Cüzdanın: " + yazi(oku(p))); return; }

    yaz(p, oku(p) - tutar);
    yaz(hedef, oku(hedef) + tutar);

    p.send("§7" + hedef.getName() + " adlı oyuncuya §a" + yazi(tutar) + " §7gönderdin.");
    hedef.send("§7" + p.getName() + " sana §a" + yazi(tutar) + " §7gönderdi.");
}

function yonet(c, p, is, ad, s)
{
    if (!yetkiliMi(p)) { p.send("§cBu komut için yetkin yok."); return; }

    var hedef = ad ? c.getServer().getPlayer(ad) : null;

    if (!hedef || !/^\d{1,9}$/.test(String(s || "")))
    {
        p.send("§7Kullanım: §f!para ver|al|ayarla <oyuncu> <tutar>");
        return;
    }

    var n = tutarOku(s);

    if (is === "ver") yaz(hedef, oku(hedef) + n);
    else if (is === "al") yaz(hedef, oku(hedef) - n);
    else yaz(hedef, n);

    p.send("§7" + hedef.getName() + " yeni bakiyesi: §a" + yazi(oku(hedef)));
    mappet.getLogger().info("cuzdan: " + p.getName() + " " + is + " " + hedef.getName() + " " + n);
}

// Giriş: başlangıç parasını ver, çevrimdışıyken biriken ödemeleri aktar
function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (!p.getStates().has(PARA)) yaz(p, BASLANGIC);

    var sunucu = c.getServer().getStates();
    var anahtar = "rp_bekleyen." + p.getUniqueId();
    var bekleyen = Math.floor(sunucu.getNumber(anahtar));

    if (bekleyen < 1) return;

    sunucu.reset(anahtar);
    yaz(p, oku(p) + bekleyen);
    p.send("§7Sen yokken hesabına §a" + yazi(bekleyen) + " §7yatırıldı.");
}
