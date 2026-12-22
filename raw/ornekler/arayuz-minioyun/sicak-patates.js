// SICAK PATATES - Patatesi vurarak ya da sağ tıkla başkasına ver; süre bitince elinde kalan elenir.
// Kurulum: main -> yetkilinin tuşu, iptal -> ikinci tuş.
//          vurus -> entity_attacked, sagTik -> player_entity_interact tetikleyicisi (Mappet sunucu ayarları).

var YETKILILER = ["yetkili1"];               // küçük harfle
var BOYUT = 0;                               // arenanın boyutu (0: ana dünya)
var ALAN = [-12, 60, -12, 12, 80, 12];       // x1, y1, z1, x2, y2, z2 (küçükten büyüğe); dışına çıkan elenir
var CIKIS = [0, 64, 24];                     // elenenlerin gönderildiği yer
var FITIL_EN_AZ = 12, FITIL_EN_COK = 30;     // patlama süresi (saniye), oyunculara söylenmez
var KORUMA = 800;                            // alan kişi bu kadar ms patatesi veremez
var ARALIK = 5;                              // döngü aralığı (tick)
var EN_AZ = 2;                               // başlamak için gereken oyuncu

function yetkiliMi(p) { return p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }

function oku()
{
    var ham = mappet.get("patates.oyun");

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(s) { mappet.set("patates.oyun", s ? JSON.stringify(s) : null); }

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

    var liste = c.getServer().getAllPlayers(), s = { oyuncu: [], izleyen: [], tutan: "", bitis: 0, bas: Date.now() + 3000, alis: 0, jeton: String(Math.random()) };

    for (var i = 0; i < liste.size(); i++) if (icerde(liste.get(i))) s.oyuncu.push(String(liste.get(i).getName()));

    if (s.oyuncu.length < EN_AZ) { p.send("§eAlanda en az " + EN_AZ + " oyuncu olmalı."); return; }

    s.izleyen = s.oyuncu.slice();
    yaz(s);
    herkese(c, s, function (o) { baslik(o, "§6§lSICAK PATATES", "§7Patates sana gelirse birine vur", 45); });
    dongu(c, s.jeton);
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
    o.sendTitleDurations(0, sure, 5);
    o.sendTitle(ust);
    o.sendSubtitle(alt);
}

// Oyun boyunca tek döngü çalışır; ne yapılacağına zaman damgaları karar verir
function dongu(c, jeton)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;

    var simdi = Date.now(), kalan = [];

    for (var i = 0; i < s.oyuncu.length; i++)
    {
        var o = c.getServer().getPlayer(s.oyuncu[i]);

        if (o && icerde(o)) kalan.push(s.oyuncu[i]);
        else ele(c, s, s.oyuncu[i], "§7Alandan ayrıldın");
    }

    s.oyuncu = kalan;

    if (s.tutan !== "" && kalan.indexOf(s.tutan) < 0) araVer(s, simdi);

    if (s.tutan !== "" && simdi >= s.bitis)
    {
        var patlayan = s.tutan;

        s.oyuncu.splice(s.oyuncu.indexOf(patlayan), 1);
        patlat(c, s, patlayan);
        araVer(s, simdi);
    }

    if (s.oyuncu.length <= 1) { bitir(c, s, s.oyuncu[0]); return; }

    if (s.tutan === "" && simdi >= s.bas)
    {
        s.bitis = simdi + (FITIL_EN_AZ + Math.random() * (FITIL_EN_COK - FITIL_EN_AZ)) * 1000;
        ver(c, s, s.oyuncu[Math.floor(Math.random() * s.oyuncu.length)]);
    }

    yaz(s);
    herkese(c, s, function (o) { cubuk(o, s, simdi); });
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { dongu(x, jeton); });
}

function araVer(s, simdi) { s.tutan = ""; s.bas = simdi + 3000; }

function cubuk(o, s, simdi)
{
    var bende = String(o.getName()) === s.tutan;

    if (s.tutan === "") o.sendActionBar("§7Yeni patates geliyor...  §f" + s.oyuncu.length + " oyuncu");
    else o.sendActionBar(bende ? "§c§lPATATES SENDE! §fBirine vur" : "§7Patates: §f" + s.tutan);

    // Fitil sesi yalnızca tutana gider ve süreyi ele vermez
    if (bende) o.playStaticSound("minecraft:block.note.hat", 0.8, Math.floor(simdi / 250) % 2 === 0 ? 1 : 1.4);
}

// Patatesi verir: parıltı ve hız yeni sahibine geçer
function ver(c, s, ad)
{
    var eski = s.tutan === "" ? null : c.getServer().getPlayer(s.tutan), yeni = c.getServer().getPlayer(ad);

    if (eski) etkiSil(eski);

    s.tutan = ad;
    s.alis = Date.now();
    yeni.applyPotion(mappet.getPotion("glowing"), 20 * 60, 0, false);
    yeni.applyPotion(mappet.getPotion("speed"), 20 * 60, 1, false);
    baslik(yeni, "§c§lPATATES SENDE", "§7Çabuk birine ver!", 20);
    yeni.playStaticSound("minecraft:block.fire.extinguish", 0.7, 1.4);
}

function etkiSil(o)
{
    o.removePotion(mappet.getPotion("glowing"));
    o.removePotion(mappet.getPotion("speed"));
}

/* ---- Tetikleyiciler ---- */

function vurus(c) { gecir(c, c.getObject(), c.getSubject(), true); }         // subject vurulan, object vuran

function sagTik(c) { gecir(c, c.getSubject(), c.getObject(), false); }       // subject tıklayan, object tıklanan

function gecir(c, veren, alan, vurma)
{
    var s = oku();

    if (!s || !veren || !alan || !veren.isPlayer() || !alan.isPlayer()) return;

    var a = String(veren.getName()), b = String(alan.getName());

    if (s.oyuncu.indexOf(a) < 0 || s.oyuncu.indexOf(b) < 0) return;
    if (vurma) c.cancel();                   // oyuncular birbirine hasar vermesin
    if (s.tutan !== a || a === b || Date.now() - s.alis < KORUMA) return;

    ver(c, s, b);
    yaz(s);
}

/* ---- Eleme ve bitiş ---- */

function patlat(c, s, ad)
{
    var o = c.getServer().getPlayer(ad), k = o.getPosition(), w = c.getServer().getWorld(BOYUT);

    w.playSound("minecraft:entity.generic.explode", k.x, k.y, k.z, 2, 1);
    w.spawnParticles(mappet.getParticleType("hugeexplosion"), true, k.x, k.y + 1, k.z, 2, 0.5, 0.5, 0.5, 0);
    ele(c, s, ad, "§7Patates elinde patladı");
}

function ele(c, s, ad, neden)
{
    var o = c.getServer().getPlayer(ad);

    herkese(c, s, function (x) { x.send("§c" + ad + " §7elendi."); });

    if (!o) return;

    etkiSil(o);
    baslik(o, "§c§lELENDİN", neden, 40);

    if (icerde(o)) o.setPosition(CIKIS[0] + 0.5, CIKIS[1], CIKIS[2] + 0.5);
}

function bitir(c, s, kazanan)
{
    var k = kazanan ? c.getServer().getPlayer(kazanan) : null;

    yaz(null);

    if (k) { etkiSil(k); k.getStates().add("patates_galibiyet", 1); }

    herkese(c, s, function (o)
    {
        baslik(o, kazanan ? "§a§l" + kazanan : "§7Kazanan yok", kazanan ? "§fkazandı!" : "", 60);
        o.sendActionBar("");
        o.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    });
}

function iptal(c)
{
    var s = oku();

    if (!yetkiliMi(c.getSubject()) || !s) return;

    yaz(null);
    herkese(c, s, function (o) { etkiSil(o); o.sendActionBar(""); o.send("§7Sıcak patates iptal edildi."); });
}
