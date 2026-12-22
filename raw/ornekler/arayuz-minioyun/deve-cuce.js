// DEVE CÜCE - "CÜCE" yazınca eğil, "DEVE" yazınca ayakta kal. Şaşıran elenir, tur ilerledikçe süre kısalır.
// Kurulum: main -> yetkilinin tuşu, iptal -> ikinci tuş. Oyuncular önce ALAN içine girer.

var YETKILILER = ["yetkili1"];               // küçük harfle
var BOYUT = 0;                               // arenanın boyutu (0: ana dünya)
var ALAN = [-10, 60, -10, 10, 75, 10];       // x1, y1, z1, x2, y2, z2 (küçükten büyüğe)
var CIKIS = [0, 64, 20];                     // elenenlerin gönderildiği yer
var ILK_SURE = 40, EN_KISA = 14;             // tepki süresi (tick), her tur 2 tick kısalır
var ARA = 16;                                // iki komut arası (tick)
var ZOR_TUR = 5;                             // bu turdan sonra "DEĞİL"li komutlar da gelir
var EN_AZ = 2;                               // başlamak için gereken oyuncu

var KOMUT = [
    { yazi: "§6§lDEVE", egil: false }, { yazi: "§b§lCÜCE", egil: true },
    { yazi: "§6§lDEVE §c§lDEĞİL", egil: true, zor: true }, { yazi: "§b§lCÜCE §c§lDEĞİL", egil: false, zor: true }
];

function yetkiliMi(p) { return p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }

function oku()
{
    var ham = mappet.get("cuce.oyun");

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(s) { mappet.set("cuce.oyun", s ? JSON.stringify(s) : null); }

function icerde(p)
{
    var k = p.getPosition();

    return p.getDimension() === BOYUT && k.x >= ALAN[0] && k.x <= ALAN[3] + 1 && k.y >= ALAN[1] && k.y <= ALAN[4] &&
        k.z >= ALAN[2] && k.z <= ALAN[5] + 1;
}

function main(c)
{
    var p = c.getSubject();

    if (!yetkiliMi(p)) return;
    if (oku()) { p.send("§eOyun zaten sürüyor. Bitirmek için iptal fonksiyonunu çalıştır."); return; }

    var liste = c.getServer().getAllPlayers(), s = { oyuncu: [], izleyen: [], tur: 0, jeton: String(Math.random()) };

    for (var i = 0; i < liste.size(); i++) if (icerde(liste.get(i))) s.oyuncu.push(String(liste.get(i).getName()));

    if (s.oyuncu.length < EN_AZ) { p.send("§eAlanda en az " + EN_AZ + " oyuncu olmalı."); return; }

    s.izleyen = s.oyuncu.slice();            // elenenler de duyuruları görsün
    yaz(s);
    herkese(c, s, function (o) { baslik(o, "§a§lHAZIR OL", "§7CÜCE: eğil   DEVE: ayakta kal", 50); });

    var jeton = s.jeton;

    c.scheduleScript(60, function (x) { komutVer(x, jeton); });
}

function herkese(c, s, is)
{
    for (var i = 0; i < s.izleyen.length; i++)
    {
        var o = c.getServer().getPlayer(s.izleyen[i]);

        if (o) is(o);
    }
}

function baslik(o, ust, alt, sure)
{
    o.sendTitleDurations(0, sure, 4);
    o.sendTitle(ust);
    o.sendSubtitle(alt);
}

function komutVer(c, jeton)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;

    s.tur++;

    var secilen = Math.floor(Math.random() * (s.tur > ZOR_TUR ? KOMUT.length : 2)), k = KOMUT[secilen];
    var sure = Math.max(EN_KISA, ILK_SURE - (s.tur - 1) * 2);

    yaz(s);
    herkese(c, s, function (o)
    {
        baslik(o, k.yazi, "", sure);
        o.sendActionBar("§7Tur §f" + s.tur + "  §7Kalan oyuncu §f" + s.oyuncu.length);
        o.playStaticSound("minecraft:block.note.pling", 0.7, k.zor ? 0.8 : 1.2);
    });
    c.scheduleScript(sure - 1, function (x) { denetle(x, jeton, k.egil); });
}

function denetle(c, jeton, egil)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;

    var kalan = [], yanilan = [];

    for (var i = 0; i < s.oyuncu.length; i++)
    {
        var o = c.getServer().getPlayer(s.oyuncu[i]);

        if (!o) continue;                    // oyundan çıkan sessizce düşer

        if (!icerde(o)) ele(c, s.oyuncu[i]);         // alandan çıkan tur beklemeden elenir
        else if (o.isSneaking() === egil) kalan.push(s.oyuncu[i]);
        else yanilan.push(s.oyuncu[i]);
    }

    if (kalan.length === 0 && yanilan.length > 1)            // hepsi birden yanıldı: kimse elenmez
    {
        s.oyuncu = yanilan;
        herkese(c, s, function (o) { baslik(o, "§e§lHEPİNİZ YANILDINIZ", "§7Tur tekrarlanıyor", 25); });
    }
    else
    {
        s.oyuncu = kalan;

        for (i = 0; i < yanilan.length; i++) ele(c, yanilan[i]);

        if (kalan.length <= 1) { bitir(c, s, kalan[0]); return; }
    }

    yaz(s);
    c.scheduleScript(ARA - 1, function (x) { komutVer(x, jeton); });
}

function ele(c, ad)
{
    var o = c.getServer().getPlayer(ad);

    if (!o) return;

    baslik(o, "§c§lELENDİN", "§7Dikkatin dağıldı", 30);
    o.playStaticSound("minecraft:block.note.bass", 1, 0.6);

    if (o.getDimension() === BOYUT) o.setPosition(CIKIS[0] + 0.5, CIKIS[1], CIKIS[2] + 0.5);     // başka boyuttaysa dokunma
}

function bitir(c, s, kazanan)
{
    yaz(null);                               // kayıt silinince bekleyen sayaçlar da durur
    herkese(c, s, function (o)
    {
        baslik(o, kazanan ? "§a§l" + kazanan : "§7Kazanan yok", kazanan ? "§fkazandı! §7(" + s.tur + " tur)" : "", 60);
        o.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    });

    if (kazanan) c.getServer().getPlayer(kazanan).getStates().add("cuce_galibiyet", 1);
}

function iptal(c)
{
    var s = oku();

    if (!yetkiliMi(c.getSubject()) || !s) return;

    yaz(null);
    herkese(c, s, function (o) { baslik(o, "§7Oyun iptal edildi", "", 30); });
}
