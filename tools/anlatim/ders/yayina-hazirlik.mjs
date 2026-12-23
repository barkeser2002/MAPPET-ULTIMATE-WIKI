// 125. ders: yayına hazırlık. Bozma listesi, üç kök neden, ölçüm, günlük, kurulum notu, boş dünyaya kurma. Sahne: köprü ve dolu kamyon, buz pisti. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET, S, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const TEK = (h) => new RegExp(`(?<![\\p{L}\\p{N}_])${h}(?![\\p{L}\\p{N}_])`, 'gu');
const SOZ = [[/\btick/g, 'tik'], ...[['mp', 'em pi'], ['NPC', 'en pi si'], ['import', 'import'], ['export', 'eksport'], ['profile', 'profayl'], ['start', 'sıtart'], ['zayiflat', 'zayıflat'], ['npcs', 'en pi siz'], ['huds', 'hads'], ['scripts', 'skripts'], ['zip', 'zip'], ['mappet server tik', 'mappet sörvır tik'], ['security', 'sikyuriti'], ['approve', 'ıpruuv'], ['all', 'ol'], ['true', 'tru'], ['return', 'ritörn'], ['null', 'nal'], ['getServer', 'get sörvır'], ['getWorld', 'get vörld'], ['setPosition', 'set pozişın'], ['world', 'vörld'], ['World', 'Vörld'], ['mappet-packs', 'mappet peks'], ['states.json', 'steyts ceysın'], ['arkadas', 'arkadaş'], ['birak', 'bırak'], ['uye', 'üye'], ['c', 'ce'], ['p', 'pe']].map(([a, b]) => [TEK(a), b])];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Arena: 2. adımın scriptleri (ders dosyasıyla birebir). Öteki adımlar bundan türer ----
const ARENA = {
  'arena': `var AYAR = require("arena/ayar"),
    H = require("arena/hal"),
    U = require("arena/uye"),
    B = require("arena/boss"),
    O = require("arena/odul"),
    E = require("arena/ekran"),
    K = require("arena/komut");

function defter(c)
{
    return c.getServer().getStates();
}

// ---- Hale girince ----

H.giris.bekliyor = function (c)
{
    var no = defter(c).add("arena_no", 1);

    B.temizle(c);
    O.sifirla(c);
    c.scheduleScript(10, function (c2) { don(c2, no); });
};

H.giris.savas = function (c)
{
    B.dogur(c);
    U.duyur(c, "§c§lSAVAŞ");
};

H.giris.odul = function (c)
{
    var liste = O.sirala(c);

    B.temizle(c);
    U.liste(c).forEach(function (p) { E.kapat(p); });
    O.dagit(c);
    O.odeHerkese(c);
    O.haftayaYaz(c, liste);
    U.duyur(c, "§6§lKAZANDINIZ");
    mappet.getLogger().info("Arena " + U.no(c) + " bitti, ödül alan: " + liste.length);
    c.scheduleScript(40, function (c2) { siralamaAc(c2, liste); });
};

H.giris.kapali = function (c)
{
    B.temizle(c);
    U.liste(c).forEach(function (p)
    {
        birak(p);
        U.kapiya(p);
    });
};

// Üyeliği biter, can çubuğu kapanır
function birak(p)
{
    E.kapat(p);
    U.cikar(p);
}

function siralamaAc(c, liste)
{
    U.liste(c).forEach(function (p) { E.siralama(p, "Kim ne kadar vurdu?", liste); });
}

// ---- Döngü: yarım saniyede bir ----

function don(c, no)
{
    if (U.no(c) !== no || H.hal(c) === "kapali") return;

    // Arenanın dışında kalan üyeyi bırak

    karar(c);
    c.scheduleScript(9, function (c2) { don(c2, no); });
}

function bossOldu(c)
{
    return defter(c).getNumber("arena_oldu") === U.no(c);
}

function karar(c)
{
    if (bossOldu(c) && H.olay(c, "bossOldu")) return;
    if (U.liste(c).length === 0 && H.olay(c, "bosaldi")) return;
    if (H.kalan(c) <= 0 && H.olay(c, "sureDoldu")) return;

    goster(c, H.hal(c));
}

function goster(c, h)
{
    var boss = B.bul(c);

    if (h === "bekliyor") U.yaz(c, "§eSavaşa §f" + H.kalan(c) + " §esaniye");
    if (h === "odul") U.yaz(c, "§6Arena §f" + H.kalan(c) + " §6saniye sonra kapanıyor");
    if (h !== "savas" || !boss) return;

    B.asamaBak(c, boss);
    E.boss(c, boss, B.satir(c).ad);
}

// ---- Tetikleyicilerin çağırdıkları ----

function gir(c)
{
    var p = c.getSubject();

    O.ode(c, p);

    if (H.hal(c) === "savas" || H.hal(c) === "odul") return p.sendActionBar("§cSavaş sürüyor, sıradakini bekle");

    H.olay(c, "girildi");
    U.ekle(c, p);
}

function oldu(c)
{
    if (B.benim(c, c.getSubject())) defter(c).setNumber("arena_oldu", U.no(c));
}

// Varlık: hasar aldı
function vuruldu(c)
{
    var boss = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer() || !B.benim(c, boss) || !U.icinde(c, p)) return;

    O.yaz(c, p, Math.min(c.getValue("damage"), boss.getHp()));
}

function dustu(c)
{
    birak(c.getSubject());
}

function acildi(c)
{
    defter(c).setString("arena", "kapali");
}

// Oyuncu: giriş yaptı
function girdi(c)
{
    var p = c.getSubject();

    O.ode(c, p);
}

// Oyuncu: sohbet mesajı
function sohbet(c)
{
    K.calis(c);
}

function pano(c)
{
    E.siralama(c.getSubject(), "Haftanın en iyileri", O.enIyiler(c));
}
`,
  'arena/ayar': `// Arenanın bütün sayıları burada. Kodun geri kalanında çıplak sayı yok.
module.exports =
{
    kapi: {x: 0.5, y: 64, z: 2.5},
    merkez: {x: 0.5, y: 64, z: 15.5},
    yaricap: 9,

    // saniye
    sure: {bekliyor: 5, savas: 180, odul: 8},

    // Sırayla gelirler. can: tek kişilik can, kisiBasi: her ek oyuncu için
    bosslar:
    [
        {
            npc: "gardiyan", ad: "Gardiyan", can: 80, kisiBasi: 40,
            asama:
            [
                {can: 1.0, durum: "default", bekle: 60, saldiri: ["vurus"]},
                {can: 0.6, durum: "ofke", bekle: 50, saldiri: ["vurus", "atesTopu"]},
                {can: 0.3, durum: "kudurma", bekle: 45, saldiri: ["yerSars", "atesTopu", "cagir"]}
            ]
        }
    ],

    // sira: ilk üçün ödülü, herkes: ötekilerin, enAz: ödül için gereken en küçük pay
    odul: {esya: "minecraft:gold_ingot", sira: [5, 3, 2], herkes: 1, enAz: 0.05},

    // !arena kapat ve !arena zayiflat yazabilenler, küçük harfle
    yetkililer: ["oyuncu"]
};
`,
  'arena/hal': `var AYAR = require("arena/ayar");

var GECIS =
{
    kapali: {girildi: "bekliyor"},
    bekliyor: {sureDoldu: "savas", bosaldi: "kapali", durduruldu: "kapali"},
    savas: {bossOldu: "odul", bosaldi: "kapali", sureDoldu: "kapali", durduruldu: "kapali"},
    odul: {sureDoldu: "kapali", durduruldu: "kapali"}
};

// Hale girince yapılacaklar. Ana script doldurur.
var GIRIS = {};

function defter(c)
{
    return c.getServer().getStates();
}

function hal(c)
{
    var ad = defter(c).getString("arena");

    return GECIS[ad] ? ad : "kapali";
}

function kalan(c)
{
    return Math.ceil((defter(c).getNumber("arena_bitis") - Date.now()) / 1000);
}

function gec(c, yeni)
{
    defter(c).setString("arena", yeni);
    defter(c).setNumber("arena_bitis", Date.now() + (AYAR.sure[yeni] || 0) * 1000);

    if (GIRIS[yeni]) GIRIS[yeni](c);
}

function olay(c, ad)
{
    var yeni = GECIS[hal(c)][ad];

    if (!yeni) return false;

    gec(c, yeni);

    return true;
}

module.exports = {hal: hal, kalan: kalan, olay: olay, giris: GIRIS};
`,
  'arena/uye': `// Kim bu oturumda? Oyuncunun defterindeki "arena" satırı, oturum numarasıyla aynıysa içeridedir.
var AYAR = require("arena/ayar");

function no(c)
{
    return c.getServer().getStates().getNumber("arena_no");
}

function ekle(c, p)
{
    p.getStates().setNumber("arena", no(c));
    p.setPosition(AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z - 6);
}

function cikar(p)
{
    p.getStates().reset("arena");
}

function kapiya(p)
{
    p.setPosition(AYAR.kapi.x, AYAR.kapi.y, AYAR.kapi.z);
}

function icinde(c, p)
{
    return no(c) > 0 && p.getStates().getNumber("arena") === no(c);
}

function liste(c)
{
    var l = c.getServer().getAllPlayers(),
        iceride = [],
        i;

    for (i = 0; i < l.size(); i++)
    {
        if (icinde(c, l.get(i))) iceride.push(l.get(i));
    }

    return iceride;
}

function uzak(v, n)
{
    var k = v.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}

// Bu varlık arenanın içinde mi? Duvarın üstü de sayılır.
function alanda(v)
{
    // Ortaya uzaklığı yarıçaptan en çok 2 blok fazla olan içeridedir
    return true;
}

// Büyük yazı
function duyur(c, metin)
{
    liste(c).forEach(function (p) { p.sendTitle(metin); });
}

// Can çubuğunun üstündeki yazı
function yaz(c, metin)
{
    liste(c).forEach(function (p) { p.sendActionBar(metin); });
}

module.exports = {no: no, ekle: ekle, cikar: cikar, kapiya: kapiya, icinde: icinde, liste: liste, uzak: uzak, alanda: alanda, duyur: duyur, yaz: yaz};
`,
  'arena/boss': `var AYAR = require("arena/ayar"),
    H = require("arena/hal"),
    U = require("arena/uye"),
    S = require("arena/saldiri");

function defter(c)
{
    return c.getServer().getStates();
}

// Bu oturumun boss'u: tablodaki sıradaki satır
function satir(c)
{
    return AYAR.bosslar[(U.no(c) - 1) % AYAR.bosslar.length];
}

function bul(c)
{
    var kimlik = defter(c).getString("arena_boss");

    return kimlik ? c.getServer().getEntity(kimlik) : null;
}

function benim(c, v)
{
    return v.getUniqueId() === defter(c).getString("arena_boss");
}

function asamaSec(s, oran)
{
    var no = 0;

    s.asama.forEach(function (a, i)
    {
        if (oran <= a.can) no = i;
    });

    return no;
}

// Kükreme ve alev: yeni aşama başladı
function kukre(c, boss, no)
{
    var k = boss.getPosition();

    c.getWorld().playSound("minecraft:entity.enderdragon.growl", k.x, k.y, k.z, 1, 0.8 + no * 0.2);
    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, k.x, k.y + 1.5, k.z, 60, 0.6, 1, 0.6, 0.05);
}

function asamaGec(c, boss, no)
{
    var a = satir(c).asama[no],
        oran = boss.getHp() / boss.getMaxHp(),
        can = defter(c).getNumber("arena_can");

    // Yeni NPC durumu canın tavanını kayıttaki sayıya çeker; bizimkini geri koy
    boss.setNpcState(a.durum);
    boss.setMaxHp(can);
    boss.setHp(can * oran);
    kukre(c, boss, no);

    defter(c).setNumber("arena_asama", no);
    boss.setInvincible(true);
    c.scheduleScript(40, function (c2)
    {
        var b = bul(c2);

        if (b) b.setInvincible(false);
    });
}

function asamaBak(c, boss)
{
    var yeni = asamaSec(satir(c), boss.getHp() / boss.getMaxHp());

    if (yeni <= defter(c).getNumber("arena_asama")) return;

    asamaGec(c, boss, yeni);
}

function hedefSec(c, boss)
{
    var k = boss.getPosition();

    return U.liste(c).sort(function (a, b) { return U.uzak(a, k) - U.uzak(b, k); })[0];
}

function saldir(c, no)
{
    var boss = bul(c),
        hedef = boss && hedefSec(c, boss),
        a,
        sira;

    if (U.no(c) !== no || H.hal(c) !== "savas" || !hedef) return;

    a = satir(c).asama[defter(c).getNumber("arena_asama")];
    sira = defter(c).add("arena_sira", 1);
    boss.setTarget(hedef);
    S[a.saldiri[(sira - 1) % a.saldiri.length]](c, boss, hedef);
    c.scheduleScript(a.bekle, function (c2) { saldir(c2, no); });
}

function dogur(c)
{
    var s = satir(c),
        no = U.no(c),
        boss = c.getWorld().spawnNpc(s.npc, AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z + 3),
        can;

    if (!boss)
    {
        mappet.getLogger().error("Arena: " + s.npc + " adında bir NPC yok");
        return;
    }

    can = s.can + s.kisiBasi * (U.liste(c).length - 1);

    boss.setName("§c" + s.ad);
    boss.setMaxHp(can);
    boss.setHp(can);
    kukre(c, boss, 0);

    defter(c).setString("arena_boss", boss.getUniqueId());
    defter(c).setNumber("arena_can", can);
    defter(c).setNumber("arena_asama", 0);
    defter(c).reset("arena_sira");
    c.scheduleScript(40, function (c2) { saldir(c2, no); });
}

function temizle(c)
{
    var l = c.getWorld().getEntities(AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z, 40),
        bizim = ["yardimci"],
        i;

    AYAR.bosslar.forEach(function (s) { bizim.push(s.npc); });

    for (i = 0; i < l.size(); i++)
    {
        if (l.get(i).isNPC() && l.get(i).getHp() > 0 && bizim.indexOf(l.get(i).getNpcId()) >= 0) l.get(i).remove();
    }

    defter(c).reset("arena_boss");
}

module.exports = {satir: satir, bul: bul, benim: benim, dogur: dogur, temizle: temizle, asamaBak: asamaBak};
`,
  'arena/saldiri': `var AYAR = require("arena/ayar"),
    H = require("arena/hal"),
    U = require("arena/uye");

function cember(c, o)
{
    var toz = mappet.getParticleType("reddust"),
        n = Math.round(o.r * 12),
        i,
        a;

    for (i = 0; i < n; i++)
    {
        a = i / n * Math.PI * 2;
        c.getWorld().spawnParticles(toz, true, o.x + Math.cos(a) * o.r, AYAR.merkez.y + 0.15, o.z + Math.sin(a) * o.r, 3, 0.04, 0.08, 0.04, 0);
    }
}

// Çemberi o.tur kez çizer (4 tickte bir), sonra işi yapar. Oturum bittiyse susar.
function haber(c, o, sonra)
{
    if (U.no(c) !== o.no || H.hal(c) !== "savas") return;
    if (o.tur <= 0) return sonra(c, o);

    cember(c, o);
    o.tur--;
    c.scheduleScript(3, function (c2) { haber(c2, o, sonra); });
}

function vur(c, o, hasar)
{
    var boss = c.getServer().getEntity(o.boss);

    if (!boss) return;

    U.liste(c).forEach(function (p)
    {
        if (U.uzak(p, o) <= o.r) p.damageAs(boss, hasar);
    });
}

function yer(c, boss, k, r, tur)
{
    return {no: U.no(c), boss: boss.getUniqueId(), x: k.x, z: k.z, r: r, tur: tur};
}

function ses(c, o, ad, perde)
{
    c.getWorld().playSound("minecraft:" + ad, o.x, AYAR.merkez.y, o.z, 1, perde);
}

function toz(c, ad, o, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, o.x, AYAR.merkez.y + 0.5, o.z, n, yayil, 0.3, yayil, 0.05);
}

// Ateş topu: 28 tickte boss'tan çembere, havada bir yay çizerek
function uc(c, bas, o, i)
{
    var t = i / 14;

    if (i > 14 || U.no(c) !== o.no || H.hal(c) !== "savas") return;

    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, bas.x + (o.x - bas.x) * t, bas.y + 2 - 2 * t + Math.sin(t * Math.PI) * 2.5, bas.z + (o.z - bas.z) * t, 10, 0.12, 0.12, 0.12, 0.01);
    c.scheduleScript(1, function (c2) { uc(c2, bas, o, i + 1); });
}

module.exports =
{
    // Yanına sokulanı geri iter
    vurus: function (c, boss)
    {
        haber(c, yer(c, boss, boss.getPosition(), 3, 7), function (c2, o)
        {
            vur(c2, o, 5);
            toz(c2, "cloud", o, 30, 1.6);
            ses(c2, o, "entity.irongolem.attack", 0.7);
        });
    },

    // Hedefin durduğu yere düşer
    atesTopu: function (c, boss, hedef)
    {
        var o = yer(c, boss, hedef.getPosition(), 2, 7);

        ses(c, boss.getPosition(), "entity.blaze.shoot", 0.8);
        uc(c, boss.getPosition(), o, 0);
        haber(c, o, function (c2)
        {
            vur(c2, o, 6);
            toz(c2, "lava", o, 30, 0.8);
            toz(c2, "flame", o, 40, 1);
            ses(c2, o, "entity.generic.explode", 1.2);
        });
    },

    // Bütün ortayı sarsar
    yerSars: function (c, boss)
    {
        haber(c, yer(c, boss, boss.getPosition(), 5.5, 9), function (c2, o)
        {
            vur(c2, o, 9);
            toz(c2, "largesmoke", o, 60, 3);
            ses(c2, o, "entity.generic.explode", 0.6);
        });
    },

    // En çok üç yardımcı
    cagir: function (c, boss, hedef)
    {
        var l = c.getWorld().getEntities(AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z, 20),
            k = boss.getPosition(),
            n = 0,
            i,
            y;

        for (i = 0; i < l.size(); i++)
        {
            if (l.get(i).isNPC() && l.get(i).getNpcId() === "yardimci") n++;
        }

        for (i = 0; i < 2 && n < 3; i++, n++)
        {
            y = c.getWorld().spawnNpc("yardimci", k.x + i * 3 - 1.5, k.y, k.z + 1);

            if (y) y.setTarget(hedef);
        }

        toz(c, "portal", k, 60, 1.5);
        ses(c, k, "entity.evocation_illager.prepare_summon", 1);
    }
};
`,
  'arena/odul': `// Kim ne kadar vurdu, kime ne düşüyor, kime borcumuz var?
var AYAR = require("arena/ayar");

function defter(c)
{
    return c.getServer().getStates();
}

// ---- Katkı: kimlik -> {ad, hasar} ----

function katki(c)
{
    var yazi = defter(c).getString("arena_katki");

    return yazi ? JSON.parse(yazi) : {};
}

function sifirla(c)
{
    defter(c).reset("arena_katki");
}

function yaz(c, p, hasar)
{
    var tablo = katki(c),
        kimlik = p.getUniqueId();

    if (!tablo[kimlik]) tablo[kimlik] = {ad: p.getName(), hasar: 0};

    tablo[kimlik].hasar += hasar;
    defter(c).setString("arena_katki", JSON.stringify(tablo));
}

// ---- Sıralama ----

// Tablodan listeye: çok vurandan az vurana
function diz(tablo)
{
    var liste = Object.keys(tablo).map(function (kimlik)
    {
        return {kimlik: kimlik, ad: tablo[kimlik].ad, hasar: tablo[kimlik].hasar};
    });

    liste.sort(function (a, b) { return b.hasar - a.hasar; });

    return liste;
}

// Ödül alacaklar: payı enAz sınırının altında kalan çıkar
function sirala(c)
{
    var liste = diz(katki(c)),
        toplam = liste.reduce(function (n, s) { return n + s.hasar; }, 0);

    return liste.filter(function (s) { return s.hasar >= toplam * AYAR.odul.enAz; });
}

// ---- Haklar: "odul_" + kimlik ----

function dagit(c)
{
    var liste = sirala(c),
        o = AYAR.odul;

    liste.forEach(function (s, i)
    {
        defter(c).add("odul_" + s.kimlik, o.sira[i] || o.herkes);
    });

    // Aynı savaş iki kez dağıtılamaz
    sifirla(c);
}

// 0-8 el çubuğu, 9-35 çanta
function bosYer(p)
{
    var env = p.getInventory(),
        i;

    for (i = 0; i < 36; i++)
    {
        if (env.getStack(i).isEmpty()) return true;
    }

    return false;
}

function ode(c, p)
{
    var ad = "odul_" + p.getUniqueId(),
        n = defter(c).getNumber(ad);

    if (n <= 0) return;

    // Ölüm ekranındayken verilen eşya kaybolur, dolu çantadan taşan yere düşer
    if (p.getHp() <= 0 || !bosYer(p))
    {
        p.send("§eÖdülün saklandı. Çantanda yer aç, kapı taşına tıkla.");
        return;
    }

    defter(c).reset(ad);
    p.giveItem(mappet.createItem(AYAR.odul.esya, n));
    p.send("§6+" + n + " altın külçe");
}

function odeHerkese(c)
{
    var l = c.getServer().getAllPlayers(),
        i;

    for (i = 0; i < l.size(); i++) ode(c, l.get(i));
}

// ---- Haftanın panosu: {bas: bu haftanın pazartesisi, tablo: katkı tablosu gibi} ----

function pazartesi()
{
    var t = new Date();

    t.setDate(t.getDate() - (t.getDay() + 6) % 7);

    return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate();
}

function hafta(c)
{
    var yazi = defter(c).getString("arena_hafta"),
        h = yazi ? JSON.parse(yazi) : null;

    if (!h || h.bas !== pazartesi()) return {bas: pazartesi(), tablo: {}};

    return h;
}

function haftayaYaz(c, liste)
{
    var h = hafta(c);

    liste.forEach(function (s)
    {
        if (!h.tablo[s.kimlik]) h.tablo[s.kimlik] = {ad: s.ad, hasar: 0};

        h.tablo[s.kimlik].hasar += s.hasar;
    });

    defter(c).setString("arena_hafta", JSON.stringify(h));
}

function enIyiler(c)
{
    return diz(hafta(c).tablo).slice(0, 5);
}

module.exports = {sifirla: sifirla, yaz: yaz, sirala: sirala, dagit: dagit, ode: ode, odeHerkese: odeHerkese, haftayaYaz: haftayaYaz, enIyiler: enIyiler};
`,
  'arena/ekran': `// Boss'un can çubuğu (HUD) ve katkı sıralaması (pencere)
var U = require("arena/uye"),
    son = {};

function etiket(metin)
{
    var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:0.5f}');

    nbt.setString("Label", metin);

    return nbt;
}

function cubuk(oran)
{
    var dolu = Math.ceil(oran * 30);

    return "§c" + new Array(dolu + 1).join("|") + "§8" + new Array(31 - dolu).join("|");
}

function boss(c, b, ad)
{
    var metin = "§f" + ad + " " + (b.isInvincible() ? "§b" : "") + cubuk(b.getHp() / b.getMaxHp());

    U.liste(c).forEach(function (p)
    {
        var kimlik = p.getUniqueId();

        if (son[kimlik] === metin) return;
        if (!son[kimlik]) p.setupHUD("boss");

        p.changeHUDMorph("boss", 0, etiket(metin));
        son[kimlik] = metin;
    });
}

function kapat(p)
{
    p.closeHUD("boss");
    delete son[p.getUniqueId()];
}

// Katkı listesi: 1. altın rengi, 2. beyaz, 3. bakır
function siralama(p, baslik, liste)
{
    var ui = mappet.createUI().background(),
        form = ui.column(4),
        toplam = liste.reduce(function (n, s) { return n + s.hasar; }, 0);

    form.getCurrent().rxy(0.5, 0.15).w(190).anchor(0.5, 0);
    form.label("§e§l" + baslik).h(18);

    liste.forEach(function (s, i)
    {
        form.label((["§6", "§f", "§c"][i] || "§7") + (i + 1) + ". " + s.ad + "  §7" + Math.round(s.hasar) + " hasar, %" + Math.round(s.hasar / toplam * 100)).h(13);
    });

    if (!liste.length) form.label("§7Henüz kimse yok.").h(13);

    p.openUI(ui);
}

module.exports = {boss: boss, kapat: kapat, siralama: siralama};
`,
  'arena/komut': `// Sohbetten yönetim: !arena durum, !arena kapat, !arena zayiflat
var AYAR = require("arena/ayar"),
    H = require("arena/hal"),
    B = require("arena/boss");

// Herkese açık olan "herkes: true" yazar. Yazmayan yalnız yetkiliye açıktır.
var KOMUTLAR =
{
    durum:
    {
        herkes: true,
        is: function (c, p) { p.send("§7Arena: §f" + H.hal(c)); }
    },
    kapat:
    {
        is: function (c, p)
        {
            H.olay(c, "durduruldu");
            p.send("§aArena kapatıldı");
        }
    },
    zayiflat:
    {
        is: function (c, p)
        {
            var boss = B.bul(c);

            if (boss) boss.setHp(1);

            p.send("§aBoss'un 1 canı kaldı");
        }
    }
};

function yetkiliMi(p)
{
    return !!p && p.isPlayer() && AYAR.yetkililer.indexOf(String(p.getName()).toLowerCase()) >= 0;
}

function calis(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).split(" "),
        k = KOMUTLAR[parca[1]];

    if (parca[0] !== "!arena") return;

    c.cancel();

    if (!k) return p.send("§7Kullanım: !arena durum");
    if (!k.herkes && !yetkiliMi(p)) return p.send("§cBunu yapmaya yetkin yok.");

    k.is(c, p);
}

module.exports = {calis: calis};
`,
};
/** Bir scriptte metin değiştirir; bulamazsa ders derlenmez */
const DEG = (l, ad, ...d) => ({...l, [ad]: d.reduce((a, [e, y]) => { if (!a.includes(e)) throw new Error(`${ad} içinde yok: ${e}`); return a.replace(e, () => y); }, l[ad])});
const UYE_ESKI = '    // Ortaya uzaklığı yarıçaptan en çok 2 blok fazla olan içeridedir\n    return true;\n', UYE = '    return uzak(v, AYAR.merkez) <= AYAR.yaricap + 2;\n', DON_ESKI = '    // Arenanın dışında kalan üyeyi bırak\n\n', DON = '    // Dışarı ışınlanan artık savaşta değildir\n    U.liste(c).forEach(function (p) { if (!U.alanda(p)) birak(p); });\n\n';
const ODE = '    O.ode(c, p);\n', GIRDI_SON = '    O.ode(c, p);\n}\n\n// Oyuncu: sohbet mesajı', GIRDI_ESKI = '    // Arenanın içinde uyandıysa kapıya\n\n', GIRDI = '    // Yeni giren hiçbir savaşta değildir; arenanın içinde uyandıysa kapıya\n    if (U.alanda(p)) U.kapiya(p);\n';
const KAPI_ESKI = '    if (k.yonetici && !yetkiliMi(p)) return p.send("§cBunu yapmaya yetkin yok.");\n', KAPI = '    if (!k.herkes && !yetkiliMi(p)) return p.send("§cBunu yapmaya yetkin yok.");\n', DURUM_ESKI = '    durum:\n    {\n', DURUM = DURUM_ESKI + '        herkes: true,\n';
const TIK = (n) => `    c.scheduleScript(${n}, function (c2) { don(c2, no); });\n`, BUL = '    var kimlik = defter(c).getString("arena_boss");\n\n    return kimlik ? c.getServer().getEntity(kimlik) : null;\n', BUL_ESKI = '    var l = c.getWorld().getEntities(AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z, 40),\n        i;\n\n    for (i = 0; i < l.size(); i++)\n    {\n        if (benim(c, l.get(i))) return l.get(i);\n    }\n\n    return null;\n';
const VURDU = '    mappet.getLogger().info("Arena: " + p.getName() + " " + c.getValue("damage") + " vurdu");\n', YAZ = '    O.yaz(c, p, Math.min(', BAK_ = '    B.asamaBak(c, boss);\n    E.boss(', DONER = '    // Savrulup ringden çıkan boss ortaya döner\n    if (!U.alanda(boss)) boss.setPosition(AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z);\n\n';
const HERKES = '// Herkese açık olan "herkes: true" yazar. Yazmayan yalnız yetkiliye açıktır.\n', KAPAT_ = '    kapat:\n    {\n', YONET = KAPAT_ + '        yonetici: true,\n', DONGU = '// ---- Döngü: yarım saniyede bir ----', HERTIK = '// ---- Döngü: her tick, can çubuğu akıcı olsun diye ----';
const A2 = ARENA, A2S = DEG(DEG(A2, 'arena/uye', [UYE_ESKI, UYE]), 'arena', [DON_ESKI, DON]), A3 = DEG(A2S, 'arena', [GIRDI_SON, GIRDI_SON.replace(ODE, ODE + '\n' + GIRDI_ESKI)]), A3S = DEG(A3, 'arena', [GIRDI_ESKI, GIRDI]);
const A4 = DEG(A3S, 'arena/komut', [HERKES, ''], [DURUM, DURUM_ESKI], [KAPAT_, YONET], [KAPI, KAPI_ESKI]), A5 = DEG(DEG(A3S, 'arena', [DONGU, HERTIK], [TIK(9), TIK(0)]), 'arena/boss', [BUL, BUL_ESKI]), A6 = DEG(A3S, 'arena', [YAZ, VURDU + YAZ]), A6S = DEG(A3S, 'arena', [BAK_, DONER + BAK_]);
// ---- Kurulumlar ----
const TT = (fonksiyon) => [{tur: 'script', siklik: 1, ad: 'arena', fonksiyon}], OLAY5 = {entity_death: TT('oldu'), player_death: TT('dustu'), player_logout: TT('dustu'), server_load: TT('acildi')}, OLAYLAR = {...OLAY5, entity_damaged: TT('vuruldu'), player_login: TT('girdi'), player_chat: TT('sohbet')};
const GARD = (olcek, ten, hiz, hasar, gec) => ({morph: `{Name:"blockbuster.fred",Scale:${olcek}f,Skin:${ten ? `[{Path:"b.a:fred/skins/muhafiz.png",Color:${ten}}]` : '"b.a:fred/skins/muhafiz.png"'}}`, enCokCan: 80, hiz, hasar, hasarGecikme: gec, yol: 40, dusme: false});
const NPCS = {gardiyan: {durumlar: {default: GARD(1.5, 0, 0.9, 3, 30), ofke: GARD(1.6, -24512, 1.05, 4, 25), kudurma: GARD(1.75, -46536, 1.2, 4, 25)}}, yardimci: {durumlar: {default: {morph: '{Name:"minecraft:zombie",Scale:0.7f}', enCokCan: 8, hiz: 1.1, hasar: 2, hasarGecikme: 20, yol: 40}}}};
const HUDS = {boss: {morphlar: [{morph: '{Name:"label",Label:"",Shadow:1b,AnchorX:0.5f}', orto: true, ox: 0.5, oy: 0.81, olcek: [48, 48, 48]}]}}, TAS = (ad, x, sagYazi, f) => ({id: 'trigger', x, y: 64, z: 3, ad, sagYazi, sag: TT(f)}), BLOKLAR = [TAS('Kapı taşı', 2, 'Kapı taşına tıkla', 'gir'), TAS('Pano', -2, 'Panoya bak', 'pano')];
const BETIK = Object.fromEntries(Object.keys(ARENA).slice(1).map((a) => [a, {benzersiz: false}])), KUR = (scripts, o) => ({araclar: ['ayar'], betik: BETIK, scripts, settings: OLAYLAR, npcs: NPCS, huds: HUDS, blocks: BLOKLAR, ...o});
const MOD = Object.fromEntries(['mappet', 'mclib', 'metamorph'].map((x) => [`mods/${x}-1.12.2.jar`, {boy: 1, gun: '1 Aralık'}])), SNC = (dosya) => ({dosya: {...MOD, ...dosya}, konsol: ['[Server thread/INFO]: Done (4.812s)! For help, type "help" or "?"'], yedeksiz: true});
const DUN = (yol, l, son) => Object.fromEntries(Object.entries(l).map(([ad, ic]) => [`world/mappet/${yol}/${ad}.${son}`, {ic, gun: 'dün'}])), KAYNAK = {...DUN('scripts', A6S, 'js'), ...DUN('npcs', NPCS, 'json'), ...DUN('huds', HUDS, 'json'), 'world/mappet/quests/eski_deneme.json': {ic: {baslik: 'deneme', oyku: 'yarım kaldı', hedefler: [], oduller: []}, gun: 'geçen ay'}, 'world/mappet/states.json': {ic: {arena: 'savas', arena_no: 214, arena_hafta: '{"bas":"2026-12-21","tablo":{"b1":{"ad":"Deneme","hasar":9999}}}'}, gun: 'bugün'}};
const K2 = KUR(A2), K3 = KUR(A3), K4 = KUR(A4), K5 = KUR(A5, {kalabalikYeri: [0.5, -3.5]}), K6 = KUR(A6), K8 = KUR({}, {settings: {...OLAY5, player_chat: TT('sohbet')}, npcs: {}, huds: {}, quests: {}, guvenlik: {ben: 'Kaptan', opler: ['Kaptan'], acik: false, onay: {}}, sunucu: {arkadas: SNC({'world/mappet-packs': {klasor: true}, 'world/level.dat': {boy: 1, gun: 'bugün'}}), seninki: SNC(KAYNAK)}});
export const KURULUM = {2: K2, 3: K3, 4: K4, 5: K5, 6: K6, 8: K8};
// ---- Ortamlar (adımların ortam satırlarıyla aynı) ----
const ECE = (elde, ara) => ({ad: 'Ece', x: 2.5, z: 1.5, elde, savasci: {npc: ['gardiyan', 'yardimci'], ara, kacar: true}}), KAPIDAN = ['kapi', 'Ece', 0, 'Ece de girsin'], VUR = ['dovus', ['gardiyan', 'yardimci'], 'Bossa vur'], KAC = ['kac', 'Çemberden çık'], ISIN = ['isinla', 18, -6, 'Uzağa ışınlan'], KAPAT_AC = ['kapat', 5, 'Sunucuyu kapat aç'], ZIRH = ['iron_helmet', 'iron_chestplate', 'iron_leggings', 'iron_boots'];
const OO = (kontrol, o, elde = 'iron_sword', ara = 16) => ({ad: 'Oyuncu', dunya: 'arena', taze: true, gercekHasar: true, hasarSayisi: true, elde: 'diamond_sword', can: 40, enCok: 40, oyuncular: [ECE(elde, ara)], kontrol, defterGoster: ['arena'], varliklar: [], ...o});
const O2 = OO(['blok:0', KAPIDAN, ISIN, VUR, KAC]), O3 = OO(['blok:0', KAPIDAN, ['cik', 'Ece', 'Ece çıksın'], ['gir', 'Ece', 'Ece dönsün'], KAPAT_AC, KAC]), O4 = OO(['blok:0', KAPIDAN, ['soyle', 'Ece', '!arena kapat', 'Ece: !arena kapat'], ['soyle', 'Ece', '!arena zayiflat', 'Ece: !arena zayiflat'], VUR, 'sohbet'], {}, 'stone_sword'), OSON = OO(['blok:0', ISIN, KAPAT_AC, VUR, KAC], {zirh: ZIRH, oyuncular: []});
const KAAN = {ad: 'Kaan', x: -1.5, z: 1.5, elde: 'wooden_sword', savasci: {npc: 'gardiyan', ara: 40, kacar: true}}, O5 = OO(['kalabalik:11', 'blok:0', KAPIDAN, ['kapi', 'Kaan', 0, 'Kaan da girsin'], 'ilerlet', 'sohbet'], {elde: 'iron_sword', zirh: ZIRH, oyuncular: [ECE('wooden_sword', 40), KAAN], defterGoster: undefined}), O6 = OO(['blok:0', 'blok:1', KAPIDAN, ['kapi', 'Kaan', 0, 'Kaan da girsin'], VUR, KAC, ['cik', 'Ece', 'Ece çıksın'], ['gir', 'Ece', 'Ece dönsün'], ISIN, KAPAT_AC, 'sohbet'], {zirh: ZIRH, oyuncular: [ECE('iron_sword', 13), {...KAAN, x: -0.5, elde: 'stone_sword', savasci: {npc: 'gardiyan', ara: 16, kacar: true}}], defterGoster: undefined}), O8 = OO(['sunucu', 'blok:0', 'blok:1', KAPIDAN, VUR, KAC], {zirh: ZIRH, defterGoster: undefined});
/** Gösteride geri sayım kısa: boss hemen doğar */
const CABUK = (l, sn = 1) => KUR(DEG(l, 'arena/ayar', ['bekliyor: 5', `bekliyor: ${sn}`]));
// ---- Gösterilerin buz pisti: deftere yazılan ile gerçek yer ----
const DOLU = (b, x0, x1, y0, y1, z0, z1, m) => { const l = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) l.push(m === undefined ? [b, x, y, z] : [b, x, y, z, m]); return l; };
const ORTADAN = (x) => Math.hypot(x[1], x[3] - 9), BUZ = DOLU('ice', -7, 7, 63, 63, 2, 16).filter((x) => ORTADAN(x) <= 6.6).map((x) => (ORTADAN(x) > 5.4 ? ['quartz_block', ...x.slice(1)] : x)), DIREK = [[-5, 5], [5, 5], [-5, 13], [5, 13]].flatMap(([x, z]) => [['fence', x, 64, z], ['fence', x, 65, z], ['sea_lantern', x, 66, z]]);
const SURU = Array.from({length: 60}, (_, i) => ['chicken', +(-8 + ((i * 7) % 17) + 0.3).toFixed(1), +(4 + ((i * 5) % 12) + 0.4).toFixed(1)]).filter(([, x, z]) => Math.hypot(x - 0.5, z - 9.5) > 6.6);
const OP = {kontrol: [['isinla', 16, -8, 'Uzağa ışınlan']], bloklar: [...BUZ, ...DIREK], varliklar: [], konum: [0.5, 1.5], defterGoster: ['pist'], taze: true}, OP2 = {...OP, taze: undefined, kontrol: ['kalabalik:11', 'ilerlet', 'sohbet'], varliklar: SURU, defterGoster: undefined};
const ORTA = 'var ORTA = {x: 0.5, y: 64, z: 9.5},';
const PIST = [ORTA, '    YARICAP = 5;', '', 'function main(c)', '{', '    var p = c.getSubject();', '', '    p.getStates().setNumber("pist", 1);', '    p.setPosition(ORTA.x, ORTA.y, ORTA.z - 3);', '    don(c);', '}', '', 'function don(c)', '{', '    var p = c.getSubject();', '', '    if (!p.getStates().has("pist")) return;', '', '    p.sendActionBar("§bPisttesin, iyi kaymalar!");', '    c.scheduleScript(10, function (c2) { don(c2); });', '}', '', 'function uzak(p)', '{', '    var k = p.getPosition();', '', '    return Math.sqrt(Math.pow(k.x - ORTA.x, 2) + Math.pow(k.z - ORTA.z, 2));', '}'], SOR = '    if (uzak(p) > YARICAP + 1)\n        return p.getStates().reset("pist");';
const PIST2 = [ORTA, '    BEKLE = 1;', '', 'function main(c)', '{', '    don(c, c.getServer().getStates().add("pist_no", 1));', '}', '', 'function don(c, no)', '{', '    if (c.getServer().getStates().getNumber("pist_no") !== no) return;', '', '    var l = c.getWorld().getEntities(ORTA.x, ORTA.y, ORTA.z, 40),', '        n = 0;', '', '    for (var i = 0; i < l.size(); i++) if (l.get(i).isPlayer()) n++;', '', '    c.getSubject().sendActionBar("§bPistte " + n + " kişi var");', '    c.scheduleScript(BEKLE, function (c2) { don(c2, no); });', '}'];
const KP2 = {...S({pist: PIST2}), kalabalikYeri: [0.5, 9.5]};
/** Dokunma sorusu: komutların kapısı */
const KAPIKOD = A4['arena/komut'].slice(A4['arena/komut'].indexOf('function calis')).split('\n').slice(0, 15);
// ---- Tahta ----
const OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 4, bak: [[0, 0.5, 0.6, 0, 1]], ...o}), B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), ALT = (l, y = 890, punto = 104) => l.map(([yazi, r, an, son]) => B(0, 1920, y, yazi, punto, r, an, son)), KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o});
const KAGIT = (x, y, w, baslik, isler, an, son, o) => ({t: 'kagit', x, y, w, baslik, gir: an, goster: an, ...(son ? {gizle: son} : {}), isler, ...o}), KOD = (x, y, w, satirlar, r, an, son, punto = 58) => ({t: 'kod', x, y, w, punto, an, r, satirlar, ...(son ? {son} : {})});
const KOPRU = [...DOLU('water', -12, 12, 63, 63, 6, 16), ...DOLU('stonebrick', -12, 12, 65, 65, 9, 10), ...[-6, 0, 6].flatMap((x) => DOLU('stonebrick', x, x, 63, 64, 9, 10)), ...DOLU('stone_slab', -12, 12, 66, 66, 11, 11)];
/** Kamyon: kırmızı kabin, odun yükü. x: arka ucu, sağa (eksi x) gider */
const KAMYON = (x) => [...DOLU('wool', x - 4, x - 4, 66, 67, 9, 9, 14), ...DOLU('coal_block', x - 3, x, 66, 66, 9, 9), ...DOLU('log', x - 3, x, 67, 68, 9, 9)], SIL = (x) => KAMYON(x).map(([, ...y]) => ['air', ...y.slice(0, 3)]);
const YOL = [11, 9, 7, 5, 3, 2, 0, -2, -4, -7], SURUS = YOL.map((x, i) => [i < 6 ? `@0:köprü+${i * 13}` : `@0:çatlasın+${8 + (i - 6) * 14}`, [...(i ? SIL(YOL[i - 1]) : []), ...KAMYON(x)]]), CATLAK = [-1, 0, 1].map((x) => ['stonebrick', x, 65, 9, 2]);
// ---- Kısa yollar ----
/** Kendini yeniden kuran kodu cümleyi dondurmadan çalıştırır */
const KOS = (z) => [[z, 'fare', 'calistir'], [z + '+16', 'sohbet']], BAS = (z, ...l) => l.map((x) => [z, 'panelbas', x]);
/** Bir dakikalık ölçüm. Düğme basışı 0,6 sn önceden yola çıkar, komut yazılmadan sarmasın diye araya zaman konur */
const OLC = (z, k = 0) => [[`${z}+${k}`, 'sohbetyaz', '/mp profile start 60'], [`${z}+${k + 26}`, 'panelbas', 'ilerlet'], [`${z}+${k + 28}`, 'sohbetyaz', '/mp profile top 5']], SATIR = (z, n = 1) => [[z, 'fare', `panel:profil/satir/${n}`], [z, 'isaret', `panel:profil/satir/${n}`]];
// ---- Görevler: kurulumun JSON yazısındaki yerler ----
const LS = (k, ad) => k[ad].split('\n'), NO = (l, y) => { const i = l.findIndex((x) => x.includes(y)); if (i < 0) throw new Error('satır yok: ' + y); return i + 1; }, CIKAR = (l, no, n) => [...l.slice(0, no - 1), ...l.slice(no - 1 + n)];
const HARF = '(?:[^"\\\\]|\\\\.)', G = HARF + '*', BOS = '(?:\\\\n| )*', IN = (ad, x) => `"${ad}":"${G}${x}`, FN = (ad, f, x) => IN(ad, `function ${f}\\((?:(?!\\\\nfunction )${HARF})*${x}`), KY = (ad) => 'kayit/' + ad, AU = 'arena/uye', AK = 'arena/komut', AB = 'arena/boss', AA = 'arena/ayar';
const ACIK = {acik: true}, SON = {kod: '^$'}, KUT = ['@0', 'kutla', 'oyun'], IS = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], DOS = (z, ad) => IS(z, KY(ad)), DE = (z, metin) => [z, 'etiket', 'gorev', metin, 'sari', '@0+900'], ED = (z) => [z, 'fare', 'editor'], SOHK = (z, yazi) => [[z, 'fare', 'sohbetKutusu'], [z, 'etiket', 'sohbetKutusu', yazi, 'sari', '@0+900']];
/** Script hatası: hem oyunda çıkanı hem denetimde çıkanı yakalar */
const ER = (ad, neden, o) => [{hata: 'oyunda', neden, ...o, ad}, {neden, ...o, ad}], ERG = [...ER('s-yazim', 'Expected|bekleniyordu|beklenmiyordu'), ...ER('s-hata', 'satırda hata')], TANI = {hata: 's-yazim', mainyok: 's-hata', taninmadi: 's-hata'};
const ALANDA = IN('arena', 'alanda\\('), OLCU = FN(AU, 'alanda', '(?:<|>|return uzak)'), GIR = (x) => FN('arena', 'girdi', x), CAL = (x) => FN(AK, 'calis', x), KOMB = (ad, x) => IN(AK, `${ad}:${BOS}\\{(?:(?!is:)${HARF})*${x}`), DURK = KOMB('durum', 'herkes: *"?true');
const TIKLI = {kod: FN('arena', 'don', 'scheduleScript\\((?!0,)')}, KIMLIK = {kod: FN(AB, 'bul', 'getEntity\\(')}, GOS = (x) => FN('arena', 'goster', x), YAPTI = (x) => ({yapti: x});
// ---- Sunucu paneli ----
const SON_ = (y) => `${y}${G}"\\]`, KAPALI = '"Sunucu kapa(?:ndı\\.|lı: konsol[^"]*)"\\]', KOMUTSUZ = '(?:' + SON_('Bu kopyadaki konsol şunları bilir') + '|' + SON_('Kullanım: /?mp ') + ')', SONK = (y) => `"> (?:/)?${y}${G}"(?:,"(?!> )${G}")*\\]`, BASILI = (yol) => ({panel: `${yol}"][aria-pressed="true"][data-p="${yol}`});
const ARK = (x) => `"arkadas":\\{(?:(?!"seninki":\\{).)*${x}`, SEN = (x) => `"seninki":\\{.*${x}`, ZIPI = '"world/mappet-packs/arena\\.zip"', ARKZIP = {kod: ARK(ZIPI)}, SENZIP = {kod: SEN(ZIPI)}, HAS = '"entity_damaged":\\[[^\\]]*"fonksiyon":"vuruldu"', GIRS = '"player_login":\\[[^\\]]*"fonksiyon":"girdi"', HASAD = '"entity_damaged":\\[[^\\]]*"ad":"arena"', MOD8 = [{panel: 'blok+'}, {panel: 'alan/ad'}];
const EX = 'mp pack export arena', EXT = EX + ' scripts npcs huds', IM = 'mp pack import arena', AP = 'mp security approve all', PK = 'dosya/world/mappet-packs', ZIPY = PK + '/arena.zip', WM = ['dosya/world', PK], KOMUT = (z, yazi) => [[z, 'fare', 'panel:snc/komut'], [z, 'etiket', 'panel:snc/komut', yazi, 'sari', '@0+900']], KN = (z, yazi) => [[z, 'panelyaz', 'snc/komut', yazi], [z, 'panelbas', 'snc/gonder']];
// ---- Denemelerin yanlış kodları ----
const T = (k, ad, ...d) => ['kod', LS(DEG(k, ad, ...d), ad)], TAM = (k, ad) => ['kod', LS(k, ad)], b = (...l) => l.map((x) => ['bas', x]), yaz = (p, m) => ['yaz', p, m], IPU = ['ipucu'], KD = ['bas', 'kaydet'], AC = ['bas', 'panelAc'], KPT = ['bas', 'kapat'], BSN = ['bas', 'bastan'], KAY = (ad) => ['bas', KY(ad)], SOH = (x) => ['sohbet', x], KNS = (...l) => l.flatMap((x) => [yaz('snc/komut', x), ['bas', 'snc/gonder']]);
const U2 = (y) => T(A2, AU, [UYE_ESKI, y]), N2 = (y) => T(A2, 'arena', [DON_ESKI, `    U.liste(c).forEach(function (p) { ${y} });\n\n`]), G3 = (y) => T(A3, 'arena', [GIRDI_ESKI, y]), K4K = (...d) => T(A4, AK, ...d), H4 = [DURUM_ESKI, DURUM], S4 = (k) => [KAPI_ESKI, `    if (${k}) return p.send("§cBunu yapmaya yetkin yok.");\n`];
const D5 = (n) => T(A5, 'arena', [TIK(0), typeof n === 'number' ? TIK(n) : n]), B5 = (...d) => T(DEG(A5, AB, [BUL_ESKI, BUL]), AB, ...d), R6 = (y, g = '') => T(A6, 'arena', [VURDU, g], [BAK_, y + BAK_]), D6 = (y) => R6(`    if (!U.alanda(boss)) ${y};\n\n`), ST = '/mp profile start 60', TOP = '/mp profile top 5', OLCD = [SOH(ST), ['bas', 'ilerlet'], SOH(TOP)];

export default ders(oku({
  slug: 'yayina-hazirlik', no: 125, seviye: 'zor', baslik: 'Yayına hazırlık',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 6, kurulum: CABUK(A6S, 2), ortam: OSON, duzen: 'oyun', on: 0.9, art: 1.2, c: [
      'Arenan çalışıyor. Şimdi onu bilerek bozmaya çalışacağım.',
      ['Savaşın ortasında uzağa ışınlandım. Can çubuğu gitti, arena da kendini kapattı.', null, 0.6],
      ['Yeniden girdim. Bu kez sunucuyu kapatıp açıyorum. Kapının önünde uyandım, içeride kimse kalmadı!', null, 0.6],
    ], i: [...BAS('@0-18', 'blok/0'), ...BAS('@1:uzağa', 'isinla/18/-6'), ...BAS('@2-8', 'blok/0'), ...BAS('@2:sunucuyu', 'kapat/5'), ['@2:kimse', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: PIST, ortam: OP, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Üç ders önce elinde yedi cümle vardı. Şimdi koca bir arenan var.',
      'Bugün onu bilerek bozacak, hataların kökünü bulacaksın. Kaça mal olduğunu ölçüp arkadaşının dünyasına kuracaksın.',
    ], perde: {gorsel: GIRIS(125, 'Zor', 'Yayına hazırlık', [['Bilerek boz', '@1:bilerek'], ['Hatanın kökünü bul', '@1:hataların'], ['Ne kadara mal oluyor, ölç', '@1:kaça'], ['Boş bir dünyaya kur', '@1:arkadaşının']])}},
    {ad: 'kopru', kisim: 'anlat', bolum: 'Bozma listesi', gosteri: true, adim: 1, kod: PIST, ortam: OP, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Yeni köprü açılmadan üstünden dolu kamyonlar geçirilir. Çatlayacaksa bugün çatlasın, içinde insan varken değil.',
      'Sen arenanda hep aynı yolu yürüdün. Kapıdan gir, boss’u yen, bekle. Oyuncular o yolu yürümez.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Yeni köprü', {gizle: '@1-4', bak: [[0, 0.5, -1, 0, 2]], ek: [[0, KOPRU], ...SURUS, ['@0:çatlasın', CATLAK]].sort((a, b) => (a[0] === 0 ? -1 : b[0] === 0 ? 1 : 0)), parcacik: [['@0:çatlasın', 'crit', 0.5, 66, 8.6, 30, 1, 0.4]]}),
      ...ALT([['Dolu kamyonla denenir', 'sari', '@0:dolu', '@0:çatlayacaksa-4'], ['Çatlayacaksa bugün çatlasın', 'turuncu', '@0:çatlayacaksa', '@1-4']]),
      KAGIT(260, 110, 1400, 'Hep aynı yol', [['Kapıdan gir', '@1:kapıdan'], ['Boss’u yen', '@1:boss'], ['Bekle, altınını al', '@1:bekle']], '@1'), B(0, 1920, 800, 'Oyuncular bu yolu yürümez', 120, 'pembe', '@1:oyuncular'),
    ]}},
    {ad: 'bes', gosteri: true, adim: 1, kod: PIST, ortam: OP, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'O yüzden kendine beş soru sor. Biri çıkarsa? Biri ölürse? Biri ışınlanırsa? Sunucu kapanırsa? Biri zorlarsa?',
      'Bu beş sorudan yirmi maddelik bir bozma listesi çıkar.',
      'Bence oldu demek bir duygudur. Yirmide yirmi ise bir cevap.',
    ], perde: {gorsel: [
      KAGIT(210, 90, 1500, 'Bozma listesi', [['Biri çıkarsa?', '@0:çıkarsa'], ['Biri ölürse?', '@0:ölürse'], ['Biri ışınlanırsa?', '@0:ışınlanırsa'], ['Sunucu kapanırsa?', '@0:sunucu'], ['Biri zorlarsa?', '@0:zorlarsa']], 4, '@2-4'), B(0, 1920, 860, '20 maddelik bozma listesi', 116, 'sari', '@1:yirmi', '@2-4'),
      B(0, 1920, 200, '“Bence oldu”', 170, 'pembe', '@2', undefined, {alt: 'bir duygu', altAn: '@2:duygudur'}), B(0, 1920, 580, '20 / 20', 230, 'yesil', '@2:yirmide', undefined, {alt: 'bir cevap', altAn: '@2:cevap'}),
    ]}},
    {ad: 'soru1', soru: 1, duzen: 'soru', on: 0.4, c: ['Kısa bir soru. Sence bu arena ne zaman yayına hazır sayılır?']},
    // ---- Hata 1: ışınlanan ----
    {ad: 'isinla', bolum: 'Hata 1: ışınlanan', gosteri: true, adim: 2, kurulum: CABUK(A2), ortam: O2, duzen: 'oyun', on: 0.5, art: 1, c: [
      ['İlk kamyon geliyor. Savaşın ortasında bir yetkili beni yanına ışınladı. Arenada artık kimse yok.', null, 0.8],
      ['Ama can çubuğu hâlâ ekranımda. Kapı taşına tıklıyorum, savaş sürüyor diyor. Arena üç dakika kilitli!', null, 0.3],
    ], i: [...BAS('@0-18', 'blok/0'), ...BAS('@0:yanına', 'isinla/18/-6'), ['@1:çubuğu', 'fare', 'oyun'], ...BAS('@1:kapı', 'blok/0'), ['@1:arena', 'fare', 'defter']]},
    {ad: 'otel', gosteri: true, adim: 1, kod: PIST, ortam: OP, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Otelin defterinde iki yüz dört numara dolu yazıyor. Misafir sabah çıkıp gitmiş, ama kimse odaya bakmamış.',
      'Arena da senin içeride olduğunu defterden biliyor. Deftere yazan ile gerçek yerini karşılaştıran yok.',
      'Can çubuğunu gizlersen belirtiyi örtersin. Kök neden, bakılmayan oda.',
    ], perde: {gorsel: [
      KAGIT(230, 110, 640, 'Otelin defteri', [['203: boş', 6], ['204: dolu', '@0:dolu'], ['205: boş', 14]], 4, '@2-4', {okuma: [[2, '@0:dolu'], [2, '@1:defterden']]}),
      OYUN(910, 110, 780, 620, '204 numara', {gizle: '@2-4', bak: [[0, 0.5, 2.4, 0, 6]], ek: [[0, [...DOLU('air', -8, 8, 64, 70, 1, 12), ...DOLU('planks', -4, 4, 63, 63, 3, 9), ...DOLU('planks', -4, 4, 64, 67, 10, 10, 1), ...DOLU('wool', 1, 2, 64, 64, 8, 9, 14), ['wool', 1, 64, 9, 0], ['wool', 2, 64, 9, 0], ['chest', -3, 64, 9, 2], ['glowstone', -1, 67, 10], ['bookshelf', -3, 65, 10]]]], canlilar: [KIM('Misafir', 0.2, 6.6, {bit: '@0:gitmiş', yol: [[4, 0.2, 6.6], ['@0:misafir', 0.2, 6.6], ['@0:gitmiş', -9, 5.4]]})]}),
      ...ALT([['Oda boş, defter hâlâ dolu', 'pembe', '@0:kimse', '@1-4'], ['Defter başka, gerçek başka', 'turuncu', '@1:deftere', '@2-4']], 860, 118),
      B(0, 1920, 210, 'Can çubuğu ekranda', 150, 'turuncu', '@2', undefined, {alt: 'belirti', altAn: '@2:belirtiyi'}), B(0, 1920, 600, 'Odaya bakan yok', 170, 'yesil', '@2:kök', undefined, {alt: 'kök neden', altAn: '@2:kök+8'}),
    ]}},
    {ad: 'pist', gosteri: true, adim: 1, kod: PIST, ortam: {...OP, sira: 2}, duzen: 'esit', on: 0.5, art: 1.6, c: [
      ['Bir buz pistinde deneyelim. Çalıştırınca adım deftere yazılıyor, yarım saniyede bir de selam geliyor.', null, 0.2],
      ['Uzağa ışınlandım. Ortada pist yok, hâlâ pisttesin diyor!', null, 0.3],
      ['Döngüye bir soru ekliyorum. Pistin ortasından yarıçaptan fazla uzaktaysa, onu defterden sil.', null, 0.2],
      'Bir blok da pay bıraktım. Kenarda sendeleyen, dışarıda sayılmasın.',
      ['Yeniden kayıyorum, yine ışınlanıyorum. Defter temizlendi, yazı sustu!', null, 0.3],
    ], i: [...KOS('@0:çalıştırınca'), ['@0:deftere', 'fare', 'defter'], ...BAS('@1', 'isinla/16/-8'), ['@1:hâlâ', 'fare', 'oyun'], ['@2:döngüye', 'ekle', 17, SOR], ['@3:pay', 'isaret', '18:YARICAP + 1', '@4'], ...KOS('@4'), ...BAS('@4:yine', 'isinla/16/-8'), ['@4:defter', 'fare', 'defter'], ['@4:sustu', 'kutla', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Açık olan scriptte, alanda fonksiyonu herkese içeridesin diyor. Ona gerçek ölçüyü ver, iki blok pay bırak.',
      'Sonra ana scriptin döngüsünde, alanın dışında kalan üyeleri bırak.',
    ], i: [['@0:alanda', 'fare', 'editor'], ['@0:gerçek', 'fare', 'gorev'], ['@1:ana', 'fare', 'panel:kayit/arena']]},
    // ---- Hata 2: içeride uyanan ----
    {ad: 'uyanan', bolum: 'Hata 2: içeride uyanan', gosteri: true, adim: 3, kurulum: CABUK(A3, 2), ortam: O3, duzen: 'oyun', on: 1.6, art: 0.9, c: [
      ['İkinci kamyon. Ece ile savaştayız, boss’a vurup duruyor. Birden oyundan çıktı, sonra geri döndü.', null, 1],
      'Bak, arenanın ortasında uyandı! Üye değil, kapı kapalı, duvarlar yüksek. Dışarı çıkamıyor.',
    ], i: [...BAS('@0-40', 'blok/0'), ...BAS('@0-14', 'kapi/Ece/0'), ['@0-24', 'kamera', {x: 4.2, z: 8.6, yon: 30, egim: 3}, 0.3], ...BAS('@0:çıktı', 'cik/Ece'), ...BAS('@0:döndü', 'gir/Ece'), ['@1:ortasında', 'fare', 'oyun']]},
    {ad: 'sinema', gosteri: true, adim: 1, kod: PIST, ortam: OP, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Filmde uyuyakaldın, salonu kilitleyip gittiler. Minecraft da oyuncuyu çıktığı yerde uyandırır.',
      'Sunucu açılırken baksak? O anda içeride hiç oyuncu yoktur, gezdiğin liste boştur.',
      'Doğru an, oyuncunun girdiği an. Yeni giren hiçbir savaşta değildir. Arenanın içinde uyandıysa yeri kapının önüdür.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 790, 'Sinema', {gizle: '@1-4', bak: [[0, 0.5, 0.2, 0, 10]], ek: [[0, [...DOLU('air', -10, 10, 64, 72, 1, 14), ...DOLU('planks', -8, 8, 63, 63, 1, 13, 5), ...DOLU('planks', -8, 8, 64, 70, 13, 13, 5), ...DOLU('quartz_block', -4, 4, 65, 69, 12, 12), ...[5, 8].flatMap((z) => DOLU('wool', -4, 4, 64, 64, z, z, 14))]], ['@0:filmde', DOLU('wool', -4, 4, 65, 69, 12, 12, 3)], ['@0:uyuyakaldın', DOLU('wool', -4, 4, 65, 69, 12, 12, 4)], ['@0:salonu', DOLU('coal_block', -4, 4, 65, 69, 12, 12)]],
        canlilar: [KIM('Sen', 0.5, 6.8, {yon: 180, y: 64, unlem: '@0:uyandırır'}), ...[[3.2, 6.8], [-2.6, 6.8], [-0.8, 9.6]].map(([x, z], i) => KIM(undefined, x, z, {yon: 0, bit: `@0:gittiler+${i * 4}`, yol: [[4, x, z], ['@0:salonu', x, z], ['@0:gittiler', -11, z]]}))]}),
      ...ALT([['Herkes gitti, sen içeride kaldın', 'pembe', '@0:kilitleyip', '@0:minecraft-4'], ['Çıktığın yerde uyanıyorsun', 'turuncu', '@0:minecraft', '@1-4']]),
      B(0, 1920, 210, 'Sunucu açılıyor', 150, 'mavi', '@1', '@2-4', {alt: 'içerideki oyuncu: 0', altAn: '@1:hiç'}), B(0, 1920, 620, 'Bakacak kimse yok', 150, 'pembe', '@1:gezdiğin', '@2-4'),
      B(0, 1920, 210, 'Ece girdi', 170, 'yesil', '@2:oyuncunun', undefined, {alt: 'tam bu anda bak', altAn: '@2:girdiği'}), B(0, 1920, 620, 'İçerideyse, kapıya', 160, 'sari', '@2:arenanın'),
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Girdi fonksiyonu en altta. Arenanın içinde uyanan oyuncuyu kapının önüne götürsün.',
      'İçeride mi diye soran fonksiyonu az önce sen yazdın. Köyde giren ise olduğu yerde kalsın.',
    ], i: [['@0:girdi', 'fare', '153:Arenanın'], ['@0:girdi', 'isaret', '153:Arenanın içinde uyandıysa kapıya'], ['@0:kapının', 'fare', 'gorev']]},
    // ---- Hata 3: unutulan komut ----
    {ad: 'komut', bolum: 'Hata 3: unutulan komut', gosteri: true, adim: 4, kurulum: CABUK(A4, 2), ortam: O4, duzen: 'oyun', on: 1.6, art: 1.2, c: [
      ['Denemeyi hızlandırmak için üç sohbet komutu eklenmişti. Ece arenayı kapatmak istedi, yetkin yok cevabını aldı.', null, 0.8],
      ['Bir de zayıflatmayı deniyor. Boss’un tek canı kaldı, Ece tek vuruşta kazandı!', null, 0.3],
      'O satıra yetki yazmak unutulmuş.',
    ], i: [...BAS('@0-40', 'blok/0'), ...BAS('@0-14', 'kapi/Ece/0'), ['@0-24', 'kamera', {x: 4.2, z: 8.6, yon: 30, egim: 3}, 0.3], ...BAS('@0:ece', 'soyle/Ece/!arena kapat'), ...BAS('@1:zayıflatmayı', 'soyle/Ece/!arena zayiflat')]},
    {ad: 'kapici', gosteri: true, adim: 1, kod: PIST, ortam: OP, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'O satıra yetki yazarsan belirti gider. Yarın yeni bir komut eklersin, yine unutursun.',
      'Kapıcının elinde yasaklılar listesi varsa, unutulan içeri girer. Davetliler listesi varsa, unutulan dışarıda kalır.',
      'Seninki davetliler listesi olsun. Herkese açık komut bunu kendisi söylesin, söylemeyen yetki istesin.',
    ], perde: {gorsel: [
      KOD(260, 180, 1400, ['durum'], 'yesil', 6, '@1-4', 84), KOD(260, 360, 1400, ['kapat      yetki ister'], 'yesil', 12, '@1-4', 84), KOD(260, 540, 1400, ['zayiflat   yetki ister'], 'sari', '@0:yetki', '@1-4', 84), KOD(260, 720, 1400, ['yeni komut   ???'], 'pembe', '@0:yeni', '@1-4', 84),
      ...[['Kapıda yasaklılar listesi', '@1', '@1:davetliler-4', 6.4, 9.6], ['Kapıda davetliler listesi', '@1:davetliler', '@2-4', 6.4, 6]].map(([ad, an, son, , dur], i) => OYUN(210, 40, 1500, 790, ad, {goster: an, gizle: son, bak: [[0, 0.5, -0.4, 0, 4]], ek: [[0, [...DOLU('air', -8, 8, 64, 70, 1, 12), ...DOLU('stonebrick', -6, 6, 64, 67, 8, 8), ...DOLU('air', 0, 1, 64, 66, 8, 8), ...DOLU('planks', -6, 6, 63, 63, 3, 12), ['glowstone', -1, 67, 8], ['glowstone', 2, 67, 8]]]], canlilar: [KIM('Kapıcı', -1.6, 6.8, i ? {salla: ['@1:unutulan#2']} : {}), KIM('zayiflat', 4.6, 3.6, {yon: 0, yol: [[0, 4.6, 3.6], [an, 4.6, 3.6], [an + '+30', 1, 5.4], [`@1:unutulan${i ? '#2' : ''}`, 1, 5.6], [`@1:${i ? 'dışarıda' : 'girer'}`, i ? 3.4 : 1, i ? 4.2 : dur]]})]})),
      ...ALT([['Listede adı yok, içeri girdi', 'pembe', '@1:unutulan', '@1:davetliler-4'], ['Listede adı yok, dışarıda kaldı', 'yesil', '@1:unutulan#2', '@2-4']]),
      B(0, 1920, 220, 'Unutulan, kapalı doğar', 126, 'yesil', '@2'), KOD(260, 560, 1400, ['herkes: true'], 'sari', '@2:herkese', undefined, 100), B(0, 1920, 860, 'yazmıyorsa yetki ister', 110, 'mavi', '@2:söylemeyen'),
    ]}},
    {ad: 'dokun', gosteri: true, adim: 1, kod: KAPIKOD, ortam: {sira: 3, varliklar: []}, duzen: 'kod', c: ['Küçük bir soru. Yetkisi yazılmamış komutu içeri alan satır hangisi? Üstüne dokun.'],
      dokun: {dogru: ['12:if (k.yonetici'], yakin: ['11:if (!k)', '14:k.is', '5:k = KOMUTLAR'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Kapıdaki soruyu ters çevir. Herkese açık yazmıyorsa yetki sorulsun.',
      'Durum komutu herkese açık kalsın, onun satırına da bunu yaz.',
    ], i: [['@0:kapıdaki', 'fare', 'editor'], ['@0:herkese', 'fare', 'gorev']]},
    // ---- Tick ----
    {ad: 'fatura', bolum: 'Kaça mal oluyor?', gosteri: true, adim: 1, kod: PIST, ortam: OP, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Ekranda her şey güzel. Peki sunucu bu arena için ne ödüyor?',
      'Elektrik faturana bakarsın, küçücük. Merdivenin ışığı ise ortak giderde yazar.',
      'Döngünün içinde yerinde yazılan iş de öyle. Kendi satırı olmaz, mappet server tick satırına yazılır.',
    ], perde: {gorsel: [
      B(0, 1920, 330, 'Güzel. Kaça?', 220, 'sari', 6, '@1-4', {alt: 'ölçmeden bilinmez', altAn: '@0:ne'}),
      KOD(210, 130, 1500, ['Senin dairen        12 lira'], 'yesil', '@1', '@2-4', 76), KOD(210, 340, 1500, ['Ortak gider        980 lira'], 'pembe', '@1:merdivenin', '@2-4', 76), B(0, 1920, 640, 'Merdivenin ışığı burada', 120, 'turuncu', '@1:ortak', '@2-4'),
      KOD(210, 130, 1500, ['arena                 küçücük'], 'yesil', '@2', undefined, 76), KOD(210, 340, 1500, ['mappet server tick    şişer'], 'pembe', '@2:mappet', undefined, 76), B(0, 1920, 640, 'scheduleScript burada', 120, 'turuncu', '@2:satırına'),
    ]}},
    {ad: 'olcum', gosteri: true, adim: 5, kurulum: KP2, panel: 'scripts/pist', ortam: OP2, duzen: 'oyun', on: 0.5, art: 1.2, c: [
      ['Pistin sayacı her tick dönüyor, her seferinde de bütün canlılara tek tek bakıyor. Çalıştırdım.', null, 0.2],
      'On bir kişi geldi, bir dakika ölçüyorum.',
      ['İşte ortak satır, en üstte.', null, 0.3],
      'Yarım saniyede bire indirdim. Aynı ölçümü bir daha yapıyorum.',
      ['Yazı aynı, toplam yarıdan aza indi!', null, 0.3],
    ], i: [['@0:sayacı', 'fare', '2:BEKLE'], ['@0:sayacı', 'isaret', '2:BEKLE = 1', '@0:bütün'], ['@0:bütün', 'fare', '13:getEntities'], ['@0:bütün', 'isaret', '13:getEntities', '@0:çalıştırdım'], ...BAS('@0:çalıştırdım', 'calistir'), ['@1-4', 'panelkapat'], ...BAS('@1:on+10', 'kalabalik'), ...OLC('@1:ölçüyorum'), ...SATIR('@2:ortak'),
      ['@3-6', 'panelac', 'scripts/pist'], ['@3:yarım+16', 'degistir', 2, '1', '10'], ...BAS('@3:indirdim', 'calistir'), ['@3:indirdim+20', 'panelkapat'], ...OLC('@3:ölçümü', 20), ...SATIR('@4:toplam'), ['@4:indi', 'kutla', 'oyun']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. On bir oyuncuyla bugünkü hali ölç. Sonra döngüyü yarım saniyede bire indir, boss’u da kimliğiyle buldur.',
      'Kaydet ve aynı ölçümü bir daha yap. En az otuz saniye sürsün.',
    ], i: [['@0:on', 'fare', 'gorev'], ['@0:döngüyü', 'fare', 'editor'], ['@0:boss', 'fare', 'panel:kayit/arena/boss']]},
    // ---- Yirmi madde ----
    {ad: 'gunluk', bolum: 'Yirmi madde', gosteri: true, adim: 1, kod: PIST, ortam: OP, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Şimdi listenin tamamı. Her kaydettiğinde yirmi madde baştan oynatılır. On sekizi yeşil, ikisi kırmızı.',
      'Kırmızıyı oyunda kendin gör, nedenini bul, düzelt. Sonra bütün listeyi yeniden çalıştır.',
      'İkisinden biri günlük. Kaptan seyir defterine her dalgayı yazmaz, limana vardığını yazar.',
    ], perde: {gorsel: [
      B(0, 1920, 170, '20 madde', 160, 'sari', 6, '@1-4'), ...Array.from({length: 20}, (_, i) => B(235 + (i % 10) * 145, 145, 430 + Math.floor(i / 10) * 180, i === 10 || i === 19 ? '✗' : '✓', 120, i === 10 || i === 19 ? 'pembe' : 'yesil', i === 10 || i === 19 ? '@0:ikisi' : `@0:madde+${(i * 3)}`, '@1-4')),
      KAGIT(260, 110, 1400, 'Kırmızı madde', [['Oyunda kendin gör', '@1:oyunda'], ['Nedenini bul', '@1:nedenini'], ['O yeri düzelt', '@1:düzelt'], ['Bütün listeyi yeniden çalıştır', '@1:bütün']], '@1', '@2-4'),
      KOD(210, 100, 1500, ['Kaptanın defteri'], 'sari', '@2', undefined, 80), ...['dalga', 'dalga', 'dalga', 'dalga'].map((y, i) => KOD(310, 280 + i * 130, 1300, [y], 'pembe', `@2:kaptan+${10 + i * 9}`, '@2:limana-6', 66)), KOD(310, 330, 1300, ['Akşam altıda limana vardık'], 'yesil', '@2:limana', undefined, 72), B(0, 1920, 620, 'Olayı yaz, vuruşu değil', 140, 'yesil', '@2:vardığını'),
    ]}},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. İki kırmızı maddenin yazısını oku. Biri dolup taşan günlük, öteki ringden dışarı düşen boss.',
      'Savaş sonundaki tek satırlık özet kalsın. Boss dışarıdaysa ortaya dönsün.',
    ], i: [['@0:iki', 'fare', 'denetim'], ['@0:günlük', 'fare', 'editor'], ['@1:özet', 'fare', 'gorev']]},
    // ---- Kurulum notu ----
    {ad: 'notu', bolum: 'Kurulum notu', gosteri: true, adim: 1, kod: PIST, ortam: OP, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Arenan artık bir başkasına verilebilir. Yanına bir kurulum notu koy. Paketin taşımadığı her şey orada bir satır olsun.',
      'Her parçaya sırayla sor. Panelde mi hazırladın, dünyaya mı koydun? Yeni yerde sayısı değişir mi? Yoksa senin oyuncularının kaydı mı?',
    ], perde: {gorsel: [
      B(0, 1920, 200, 'arena.zip', 190, 'mavi', 6, '@1-4', {alt: 'paket', altAn: '@0:verilebilir'}), B(0, 1920, 600, 'Kurulum notu', 170, 'sari', '@0:kurulum', '@1-4', {alt: 'paketin taşımadığı her şey', altAn: '@0:paketin'}),
      KAGIT(210, 90, 1500, 'Bu parça nereye?', [['Panelde hazırladım', '@1:panelde'], ['Dünyaya ya da ayarlara koydum', '@1:dünyaya'], ['Yeni yerde sayısı değişir', '@1:yeni'], ['Benim oyuncularımın kaydı', '@1:yoksa']], '@1'),
    ]}},
    {ad: 'sira7', gorev: 7, duzen: 'soru', c: ['Sıra sende. Arenanın dokuz parçası var. Her birini doğru yere koy.'], i: [['@0:dokuz', 'fare', 'parca-0'], ['@0:doğru', 'fare', 'kutu-0']]},
    // ---- Arkadaşına kurdur ----
    {ad: 'kurdur', bolum: 'Arkadaşına kurdur', gosteri: true, adim: 1, kod: PIST, ortam: OP, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Son kamyon en ağırı. Arkadaşın notunu okudu, ringi yaptı, taşları koydu ve bitti dedi. Ama paket daha kurulmamış, yedi olaydan ikisi de eksik.',
      'Sırayı biliyorsun. Dışa aktar, kopyala, içe al, onayla, sonra dene.',
      'Defterini ise götürme. İçinde arena savaşta yazıyor. Onun arenası kilitli açılır.',
    ], perde: {gorsel: [
      KAGIT(260, 90, 1400, 'Arkadaşının kâğıdı', [['Ring ve duvarlar', '@0:ringi'], ['Kapı taşı ve pano', '@0:taşları'], ['Paket: yok', '@0:paket'], ['Yedi olay: beşi var', '@0:yedi']], 4, '@1-4'), KAGIT(260, 90, 1400, 'Senin sıran', [['Dışa aktar', '@1:dışa'], ['Kopyala', '@1:kopyala'], ['İçe al', '@1:içe'], ['Onayla', '@1:onayla'], ['Dene', '@1:dene']], '@1', '@2-4'),
      B(0, 1920, 160, 'states.json', 170, 'pembe', '@2', undefined, {alt: 'senin defterin', altAn: '@2+8'}), KOD(260, 470, 1400, ['arena = "savas"'], 'turuncu', '@2:arena', undefined, 90), B(0, 1920, 780, 'Onda kilitli açılır', 130, 'pembe', '@2:onun'),
    ]}},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      ['Sıra sende. seninki konsolunda üç türle paketle, arkadas sunucusuna kur, scriptleri orada onayla.', 'Sıra sende. Seninki konsolunda üç türle paketle, arkadaş sunucusuna kur, scriptleri orada onayla.'],
      ['Sonra Sunucu ayarlarına geç. Hasar olayına vuruldu, giriş olayına girdi fonksiyonunu bağla. En son bir savaş kazan.', null, 0.2],
    ], i: [['@0:seninki', 'fare', 'panel:snc/seninki'], ['@0:arkadas', 'fare', 'panel:snc/arkadas'], ['@1', 'fare', 'gorev']]},
    {ad: 'sira9', bolum: 'Kendi oyununda', gorev: 9, duzen: 'soru', c: ['Şimdi aynı listeyi kendi arenanda, gerçek insanlarla dene. Bir arkadaşına bunu bozabilir misin diye sor. İnsanlar bu soruya bayılır.'], i: [['@0:listeyi', 'fare', 'madde-1'], ['@0:arkadaşına', 'fare', 'madde-8']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 1, kod: PIST, ortam: OP, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Hazır demek, listenin tamamı geçti ve boş dünyaya kuruldu demek.',
      'Belirtiyi değil, kök nedeni düzelt. Unutulan şey de kapalı doğsun.',
      'Hızlandırmadan önce ölç. Yerinde yazılan zamanlanmış işin süresi ortak satırdadır.',
      'Paketin taşımadığı her şey, kurulum notunda bir satırdır.',
    ], perde: {gorsel: OZET([['20 / 20 ve boş dünyada kuruldu', '@0:hazır'], ['Belirtiyi değil nedeni düzelt', '@1'], ['Unutulan kapalı doğsun', '@1:unutulan'], ['Hızlandırmadan önce ölç', '@2'], ['Taşınmayan her şey notta', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Arenan sağlam, hafif ve taşınabilir. Eline sağlık! Bu proje bizimdi, sıradaki proje senin. Konuyu sen seçecek, planı sen yazacaksın.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {soru: ['s1-birkez', 's1-log', 's1-begeni', 's1-dogru'], ipucu: ['s1-ipucu']},
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false, kod: {[AU]: A2S[AU], arena: A2S.arena}, tani: TANI,
      kilavuz: [{ad: 'k-panel', bitti: [ACIK]}, {ad: 'k2-alanda', bitti: {kod: OLCU}}, {ad: 'k2-arena', bitti: [BASILI(KY('arena')), {kod: ALANDA}]}, {ad: 'k2-dongu', bitti: {kod: ALANDA}}, {ad: 'k-kaydet', bitti: SON}],
      durum: [
        ...ER('s2-modul', '"U" is not defined'), ...ER('s2-onek', '"alanda" is not defined'), ...ER('s2-bos', 'getPosition'), ...ERG,
        {neden: '^İçeride', kod: IN('arena', 'if \\(U\\.alanda\\('), ad: 's2-ters'}, {neden: '^İçeride', kod: FN(AU, 'alanda', 'uzak\\([^;]*>'), ad: 's2-yon'}, {neden: '^İçeride', yok: FN(AU, 'alanda', 'return'), ad: 's2-return'}, {neden: '^İçeride', ad: 's2-dar', iyi: true},
        {neden: '^Arenadaki tek', kod: FN('arena', 'don', 'alanda\\([^;]*E\\.kapat\\('), ad: 's2-uyelik'}, {neden: '^Arenadaki tek', kod: ALANDA, yok: OLCU, ad: 's2-true', iyi: true}, {neden: '^Arenadaki tek', kod: OLCU, yok: ALANDA, ad: 's2-dongu', iyi: true}, {neden: '^Arenadaki tek', kod: ALANDA, ad: 's2-genis'},
        {neden: '^Arenadaki tek', kod: `savas: (?!180)\\d|${IN(AB, 'filter\\(')}|${FN('arena', 'don', 'E\\.kapat')}`, ad: 's2-belirti'}, {neden: '^Arenadaki tek', ad: 's2-basla', iyi: true}, {neden: '^Duvarın dibinde', ad: 's2-duvar', iyi: true}, {neden: '^Duvarın üstüne', ad: 's2-pay', iyi: true}, {neden: 'can çubuğu ekranında kaldı', ad: 's2-cubuk'}, {neden: '^Ece uzağa', ad: 's2-tek'}, {neden: '^Ece gitti', ad: 's2-hepsi'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false, kod: {arena: A3S.arena}, tani: TANI,
      kilavuz: [{ad: 'k-panel', bitti: [ACIK]}, {ad: 'k3-soru', bitti: {kod: GIR('alanda\\(')}}, {ad: 'k3-kapi', bitti: {kod: GIR('kapiya\\(')}}, {ad: 'k-kaydet', bitti: SON}],
      durum: [
        ...ER('s3-onek', '"(?:alanda|kapiya|icinde)" is not defined'), ...ER('s3-cp', '[gs]etPosition'), ...ERG,
        {kod: GIR('icinde\\('), ad: 's3-uye'}, {neden: '^Ece savaşta', kod: GIR('if \\(!U\\.alanda\\(p\\)\\) U'), ad: 's3-ters'}, {neden: 'senin savaşın da bitti', ad: 's3-savas'}, {kod: FN('arena', 'acildi', 'kapiya\\('), ad: 's3-acildi'}, {kod: FN('arena', 'dustu', 'kapiya\\('), ad: 's3-cikis'}, {kod: GIR('(?:hal\\(|getString\\()'), ad: 's3-hal'},
        {neden: '^Ece köyde', ad: 's3-herkes', iyi: true}, {neden: '^(?:Ece savaşta|Sunucu)', kod: GIR('(?:birak|cikar)\\('), ad: 's3-birak', iyi: true}, {neden: '^(?:Ece savaşta|Sunucu)', ad: 's3-basla', iyi: true},
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false, kod: {[AK]: DEG(A4, AK, [KAPI_ESKI, KAPI], [DURUM_ESKI, DURUM])[AK]}, tani: TANI,
      kilavuz: [{ad: 'k-panel', bitti: [ACIK]}, {ad: 'k4-kapi', bitti: {kod: CAL('k\\.herkes')}}, {ad: 'k4-durum', bitti: {kod: DURK}}, {ad: 'k-kaydet', bitti: SON}],
      durum: [
        ...ER('s4-virgul', 'Expected|bekleniyordu|beklenmiyordu', {kod: IN(AK, `herkes: *true${BOS}is:`)}), ...ERG, {yok: `zayiflat:${BOS}\\{`, ad: 's4-sildi'}, {kod: IN(AA, 'yetkililer: \\[[^\\]]*ece'), ad: 's4-liste'}, {kod: KOMB('zayiflat', 'herkes: *true'), ad: 's4-yanlis'}, {kod: CAL('if \\(k\\.herkes &&'), ad: 's4-unlem'}, {neden: 'hal savas kaldı', ad: 's4-yetkili'}, {neden: 'nedeni söylenmedi', ad: 's4-sessiz'},
        {kod: CAL('if \\(!k\\.herkes && !yetkiliMi\\(p\\)\\)(?:\\\\n| |\\{)*p\\.send'), yok: CAL('yetkin yok[^;]*;(?:\\\\n| )*return;'), neden: '^Yetkisi', ad: 's4-return'}, {neden: '^Ece !arena durum', kod: CAL('k\\.herkes'), ad: 's4-durum', iyi: true}, {neden: '^Ece !arena durum', ad: 's4-kilit'},
        {neden: '^Tabloya', kod: KOMB('zayiflat', 'yonetici: *true'), ad: 's4-belirti', iyi: true}, {neden: '^Yetkisi', kod: DURK, ad: 's4-kapi', iyi: true}, {neden: '^(?:Yetkisi|Tabloya)', ad: 's4-basla', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false, kod: {arena: DEG(A5, 'arena', [TIK(0), TIK(9)]).arena, [AB]: A3S[AB]}, tani: TANI,
      kilavuz: [
        {ad: 'k5-ilk', bitti: [{acik: false}, YAPTI('^kalabalik:'), TIKLI, KIMLIK]}, {ad: 'k5-kalabalik', bitti: [YAPTI('^kalabalik:'), TIKLI, KIMLIK]}, {ad: 'k5-olc', bitti: [YAPTI('^profil:top:'), TIKLI, KIMLIK]}, {ad: 'k-panel', bitti: [ACIK, {kod: `${TIKLI.kod}.*${KIMLIK.kod}`}]},
        {ad: 'k5-tick', bitti: TIKLI}, {ad: 'k5-boss', bitti: [BASILI(KY(AB)), KIMLIK]}, {ad: 'k5-bul', bitti: KIMLIK}, {ad: 'k5-kaydet', bitti: {acik: false}}, {ad: 'k5-yine', bitti: YAPTI('^kalabalik:')}, {ad: 'k5-son', bitti: SON},
      ],
      durum: [
        ...ER('s5-uuid', 'Invalid UUID'), ...ER('s5-sunucu', 'getEntity is not a function'), ...ERG, {yok: FN('arena', 'don', 'scheduleScript'), ad: 's5-durdu'}, {neden: 'fazla seyrek|ekrandan kayboldu|arenada boss yok', kod: FN('arena', 'don', 'scheduleScript\\((?:[2-9]\\d|\\d{3,})'), ad: 's5-seyrek'}, {neden: 'fazla seyrek|ekrandan kayboldu', ad: 's5-bulunmuyor'},
        {neden: 'mappet server tick[\\s\\S]*bütün varlıklara[\\s\\S]*ölçüm görünmüyor', ad: 's5-basla', iyi: true}, {neden: 'mappet server tick[\\s\\S]*bütün varlıklara', ad: 's5-olctun', iyi: true}, {neden: 'bütün varlıklara', ad: 's5-dongu', iyi: true}, {neden: 'mappet server tick', ad: 's5-bul', iyi: true}, {neden: 'ölçüm görünmüyor', ad: 's5-olc', iyi: true}, {neden: 'düzeltmeden önceki ölçüm', ad: 's5-yeniden', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false, kod: {arena: A6S.arena}, tani: TANI,
      kilavuz: [{ad: 'k-panel', bitti: [ACIK]}, {ad: 'k6-gunluk', bitti: {yok: 'vurdu\\\\"\\)'}}, {ad: 'k6-boss', bitti: {kod: GOS('setPosition\\(')}}, {ad: 'k-kaydet', bitti: SON}],
      durum: [
        ...ER('s6-uc', 'invoke method setPosition'), ...ER('s6-nul', 'null has no such function|of null|getPosition'), ...ERG, {neden: 'Günlük bütünüyle', ad: 's6-sustu'}, {kod: GOS('B\\.dogur\\('), ad: 's6-dogur'}, {neden: 've kayboldu', ad: 's6-sil'}, {neden: 'blok uzakta', kod: GOS('U\\.kapiya\\(boss'), ad: 's6-kapi'}, {neden: 'blok uzakta', kod: GOS('if \\(U\\.alanda\\(boss'), ad: 's6-ters'},
        {neden: '[Aa]ltın', ad: 's6-bozdu'}, {neden: 'blok uzakta[\\s\\S]*günlüğe', ad: 's6-basla', iyi: true}, {neden: 'günlüğe', ad: 's6-gunluk', iyi: true}, {neden: 'blok uzakta', ad: 's6-boss', iyi: true},
      ],
    },
    7: {dogru: ['s7-dogru'], tasi: {0: 's7-script', 1: 's7-npc', 2: 's7-hud', 3: 's7-olay', 4: 's7-tas', 5: 's7-duvar', 6: 's7-merkez', 7: 's7-yetkili', 8: 's7-defter'}},
    8: {
      dogru: ['s8-dogru'], goster: 's8-goster', baska: false,
      kilavuz: [
        {ad: 'k8-ac', bitti: [{panel: 'snc/komut'}, {kod: '"onay":\\{"arena'}]}, {ad: 'k8-seninki', bitti: [BASILI('snc/seninki'), SENZIP, ARKZIP]}, {ad: 'k8-export', bitti: [SENZIP, ARKZIP]}, {ad: 'k8-klasor', bitti: [{panel: ZIPY}, {panel: 'snc/panosil'}, ARKZIP]}, {ad: 'k8-kopya', bitti: [{panel: 'snc/panosil'}, ARKZIP]}, {ad: 'k8-arkadas', bitti: [BASILI('snc/arkadas'), ARKZIP]},
        {ad: 'k8-klasor2', bitti: [{panel: 'snc/geri'}, ARKZIP]}, {ad: 'k8-yapistir', bitti: ARKZIP}, {ad: 'k8-import', bitti: {kod: '"scripts":\\{"arena"'}}, {ad: 'k8-onay', bitti: {kod: '"onay":\\{"arena'}}, {ad: 'k8-panel', bitti: [{panel: 'bolum/settings'}, ...MOD8]}, {ad: 'k8-ayar', bitti: [{panel: 'tetik/entity_damaged'}, ...MOD8, {kod: HAS}]}, {ad: 'k8-tetik', bitti: [...MOD8, {kod: HAS}]},
        {ad: 'k8-ekle', bitti: [{panel: 'alan/ad'}, {kod: HASAD}]}, {ad: 'k8-ad', bitti: {kod: HASAD}}, {ad: 'k8-fonk', bitti: {kod: HAS}}, {ad: 'k8-giris', bitti: [{panel: 'tetik/player_login'}, {kod: '"player_login":\\[\\{'}]}, {ad: 'k8-girdi', bitti: {kod: GIRS}}, {ad: 'k8-kapat', bitti: SON},
      ],
      durum: [
        {kod: KAPALI, ad: 'k-kapali', iyi: true}, {kod: ARK(SONK('mp pack export')), yok: SENZIP.kod, ad: 's8-yanlisex'}, {neden: '^arena\\.zip', kod: SEN(SONK('mp pack import')), yok: ARK('arena\\.zip":\\{'), ad: 's8-yanlisim'}, {neden: '^arena\\.zip', kod: SON_('diye bir paket yok'), ad: 's8-bos'}, {neden: '^arkadas', kod: SON_('diye bir paket yok'), ad: 's8-ad'}, {kod: SON_('bir içerik türü değil'), ad: 's8-turad'}, {kod: KOMUTSUZ, ad: 's-komut'}, {neden: 'Kendi defterini', ad: 's8-defter'},
        {neden: '^arena\\.zip', kod: ARK('arena\\.zip":\\{'), ad: 's8-klasor'}, {neden: '^arena\\.zip', kod: SENZIP.kod, ad: 's8-tasi', iyi: true}, {neden: '^arena\\.zip', kod: SEN('"world/mappet-packs/[^"]+\\.zip"'), ad: 's8-paketad'}, {neden: '^arena\\.zip', ad: 's8-basla', iyi: true}, {neden: 'arena\\.zip boş', ad: 's8-yanlisex'}, {neden: 'eksik: scripts/arena,.*huds/boss', ad: 's8-al', iyi: true}, {neden: 'sunucusunda eksik', ad: 's8-tur'}, {neden: 'Onay bekleyen', ad: 's8-onay', iyi: true},
        {kod: '"entity_damaged":\\[[^\\]]*"fonksiyon":"girdi"|"player_login":\\[[^\\]]*"fonksiyon":"vuruldu"', ad: 's8-yerdeg'}, {kod: '"entity_damaged":\\[\\{(?![^\\]]*"fonksiyon":"vuruldu")|"player_login":\\[\\{(?![^\\]]*"fonksiyon":"girdi")', ad: 's8-fonk'}, {neden: 'altın geldi', ad: 's8-vuruldu', iyi: true}, {neden: '^Ece savaşta', ad: 's8-girdi', iyi: true},
      ],
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    'k-panel': {c: ['Panel kapalı. Oyunun altındaki düğmeyle aç, kaldığın yerden sürdürelim.'], i: IS('@0:düğmeyle', 'panelAc')},
    'k-kaydet': {c: ['Her şey yerinde görünüyor. Kaydet düğmesine bas, bakalım liste ne diyecek.'], i: IS('@0:kaydet', 'kaydet')},
    's-yazim': {c: ['Bu satırda bir işaret eksik ya da fazla. Parantezleri ve virgülleri say, bulacaksın.'], i: [['@0', 'isaret', '$yer']]},
    's-hata': {c: ['Kırmızı yazıdaki satırda bir ad tutmuyor. Harf harf bak. Başındaki U nokta ya da B nokta yerinde mi?'].map((x) => [x, x.replace('B nokta', 'be nokta')]), i: [ED('@0:kırmızı')]},
    // ---- 1. Ne zaman hazır ----
    's1-dogru': {c: ['Evet! Listenin geçmesi arenanın sağlam olduğunu gösterir. Boş bir dünyaya kurulması da sana bağlı olmadığını.']},
    's1-birkez': {c: ['O yalnız bir yol. Köprüden boş bir bisiklet geçti, kamyonlar daha gelmedi. Listede yirmi madde var.']},
    's1-log': {c: ['Güzel bir işaret, ama yetmez. Işınlanan oyuncu hiçbir hata satırı yazmaz, arena yine de kilitlenir.']},
    's1-begeni': {c: ['Beğenmek başka, bozulmamak başka. Arkadaşından beğenmesini değil, bozmasını iste.']},
    's1-ipucu': {c: ['İki şeyi birden söyleyen şıkkı ara. Arena hem sağlam olacak, hem de sensiz çalışacak.']},
    // ---- 2. Işınlanan ----
    's2-dogru': {c: ['Tek kural iki belirtiyi birden giderdi. Can çubuğu kapandı, arena kendini açtı. Kök neden buydu!'], i: [KUT, ['@0:can', 'fare', 'oyun']]},
    's2-modul': {c: ['Üye dosyasının içindesin, burada U diye bir kutu yok. Uzak fonksiyonu hemen üstte, onu yalın adıyla çağır.'], i: [ED('@0:uzak'), DE('@0:yalın', 'uzak(v, AYAR.merkez)')]},
    's2-onek': {c: ['Alanda fonksiyonu başka bir dosyada. Ana scriptten çağırırken başına U nokta koy.'], i: [ED('@0:ana'), DE('@0:başına', 'U.alanda(p)')]},
    's2-bos': {c: ['Alanda, kime bakacağını bilemedi. Parantezin içine oyuncuyu yaz, adı p.'], i: [ED('@0:parantezin'), DE('@0:oyuncuyu', 'U.alanda(p)')]},
    's2-ters': {c: ['Döngü ters işledi, içeridekini bıraktı. Koşulun başına ünlem koy. Alanda değilse, bırak.'], i: [...DOS('@0:döngü', 'arena'), DE('@0:ünlem', 'if (!U.alanda(p)) birak(p);')]},
    's2-yon': {c: ['Alanda tersini söylüyor. Uzaklık, yarıçap artı ikiden küçükse ya da ona eşitse oyuncu içeridedir.'], i: [...DOS('@0:alanda', AU), DE('@0:küçükse', 'uzak(v, AYAR.merkez) <= AYAR.yaricap + 2')]},
    's2-return': {c: ['Uzaklığı ölçüyorsun, ama sonucu kimseye söylemiyorsun. Ölçünün başına return yaz.'], i: [...DOS('@0:ölçüyorsun', AU), DE('@0:return', 'return uzak(v, AYAR.merkez) <= ...')]},
    's2-dar': {c: ['Daha savaş başlamadan atıldın. Kapının içi, ortaya altı blok uzakta. Sınırın ondan dar, yarıçapa iki blok ekle.'], i: [...DOS('@0:sınırın', AU), DE('@0:iki', 'AYAR.yaricap + 2')]},
    's2-duvar': {c: ['Işınlanan gidiyor, güzel. Ama duvarın dibinde duran da atıldı. Sınır yarıçaptan küçük olmasın, üstüne iki blok pay koy.'], i: [...DOS('@0:sınır', AU), DE('@0:iki', 'AYAR.yaricap + 2')]},
    's2-pay': {c: ['Sınır tam duvarda bitiyor. Boss’un savurduğu oyuncu duvarın üstüne düşüyor, onu da atıyorsun. Yarıçapa iki blok pay ekle.'], i: [...DOS('@0:sınır', AU), DE('@0:iki', 'AYAR.yaricap + 2')]},
    's2-uyelik': {c: ['Can çubuğunu gizledin, ama defterde hâlâ üyesin. Birak fonksiyonu ikisini birden yapar, onu çağır.'], i: [...DOS('@0:birak', 'arena'), DE('@0:ikisini', 'birak(p)')]},
    's2-cubuk': {c: ['Üyelik silindi, can çubuğu ekranda asılı kaldı. Birak fonksiyonu ikisini birden yapar, onu çağır.'], i: [...DOS('@0:birak', 'arena'), DE('@0:ikisini', 'birak(p)')]},
    's2-hepsi': {c: ['Ece gitti, seni de yanında götürdü. Her üyeye ayrı ayrı bak. Dışarıda olanı bırak, içeride savaşan kalsın.'], i: [...DOS('@0:üyeye', 'arena'), DE('@0:ayrı', 'U.liste(c).forEach(function (p) { ... });')]},
    's2-tek': {c: ['Sen bırakılıyorsun, Ece kalıyor. Döngü tek kişiye değil, üye listesindeki herkese baksın.'], i: [...DOS('@0:döngü', 'arena'), DE('@0:üye', 'U.liste(c).forEach(function (p) { ... });')]},
    's2-dongu': {c: ['Ölçü hazır, alanda artık doğruyu söylüyor. Ama ona soran yok. Ana scriptin döngüsünde, dışarıda kalanı bırak.'], i: DOS('@0:ana', 'arena')},
    's2-true': {c: ['Döngü artık soruyor. Alanda ise hâlâ herkese içeridesin diyor. Üye dosyasına dön, gerçek ölçüyü koy.'], i: DOS('@0:üye', AU)},
    's2-genis': {c: ['Soru yerinde, ama sınır çok geniş. Koca köy arena sayılıyor. Yarıçapa yalnız iki blok ekle.'], i: [...DOS('@0:sınır', AU), DE('@0:iki', 'AYAR.yaricap + 2')]},
    's2-belirti': {c: ['Belirtiyi örttün, kök neden duruyor. Defterdeki üye gerçekten içeride mi, ona bakan bir satır gerek.'], i: DOS('@0:bakan', AU)},
    's2-basla': {c: ['Arena hâlâ boş odayı dolu sanıyor. İki yere dokunacaksın. Biri alanda fonksiyonu, öteki ana scriptin döngüsü.'], i: [...DOS('@0:alanda', AU), ['@0:ana', 'fare', 'panel:' + KY('arena')]]},
    'k2-alanda': {c: ['Üye dosyasında alanda fonksiyonunu bul. Return true yerine gerçek ölçüyü yaz. Uzaklık, yarıçap artı ikiyi geçmesin.'], i: [...DOS('@0', AU), ED('@0:return'), DE('@0:gerçek', 'return uzak(v, AYAR.merkez) <= AYAR.yaricap + 2;')]},
    'k2-arena': {c: ['Ölçü tamam. Şimdi soldan ana scripti aç, adı arena.'], i: DOS('@0:soldan', 'arena')},
    'k2-dongu': {c: ['Don fonksiyonunda yorumun yerine yaz. Üye listesini gez, alanda olmayanı bırak.'], i: [ED('@0'), DE('@0:gez', 'U.liste(c).forEach(function (p) { if (!U.alanda(p)) birak(p); });')]},
    's2-goster': {gosteri: true, kurulum: K2, panel: 'scripts/' + AU, ortam: O2, c: [
      ['Alanda artık gerçek uzaklığa bakıyor. İki blok da pay var.', null, 0.2],
      ['Döngü her turda bütün üyelere soruyor. Alanda olmayanı bırakıyor.', null, 0.2],
      ['Kaydediyorum. Boş odayı artık döngünün kendisi buluyor!', null, 0.3],
    ], i: [['@0', 'kod', CIKAR(LS(A2S, AU), NO(LS(A2S, AU), 'return uzak('), 1)], ['@0:gerçek', 'ekle', NO(LS(A2S, AU), 'return uzak(') - 1, UYE.trimEnd()], ...BAS('@1-16', KY('arena')), ['@1:turda', 'degistir', 73, DON_ESKI.trim(), DON.split('\n')[0].trim()], ['@1:bütün', 'ekle', 73, DON.split('\n')[1]], ...BAS('@2', 'kaydet'), ['@2:döngünün', 'kutla', 'oyun']]},
    // ---- 3. İçeride uyanan ----
    's3-dogru': {c: ['Artık herkes kapının önünde uyanıyor. Kopan bağlantı da kapanan sunucu da aynı satırdan geçti!'], i: [KUT]},
    's3-onek': {c: ['Bu fonksiyonlar üye dosyasında. Ana scriptten çağırırken başlarına U nokta koy.'], i: [ED('@0:ana'), DE('@0:başlarına', 'U.alanda(p)   U.kapiya(p)')]},
    's3-cp': {c: ['Parantezin içine oyuncunun kendisi gelecek. Adı p, hemen üstteki satırda duruyor.'], i: [ED('@0:parantezin'), DE('@0:adı', 'U.alanda(p)   U.kapiya(p)')]},
    's3-uye': {c: ['Üye mi diye sordun. Köyde giren de üye değil, onu da taşırsın. Üyeliğini değil, durduğu yeri sor.'], i: [ED('@0:üye'), DE('@0:durduğu', 'U.alanda(p)')]},
    's3-ters': {c: ['Köydekini kapıya taşıdın, arenadaki yerinde kaldı. Soru tersine dönmüş, baştaki ünlemi sil.'], i: [ED('@0:soru'), DE('@0:ünlemi', 'if (U.alanda(p)) U.kapiya(p);')]},
    's3-savas': {c: ['Ece döndü, senin savaşın bitti. Arenanın haline dokunma, yalnız giren oyuncunun yerini değiştir.'], i: [ED('@0:yalnız')]},
    's3-acildi': {c: ['Sunucu açılırken içeride daha kimse yok, gezdiğin liste boş. Doğru an oyuncunun girdiği an. Satırını girdi fonksiyonuna taşı.'], i: [ED('@0:sunucu'), DE('@0:girdi', 'function girdi(c)')]},
    's3-cikis': {c: ['Çıkarken taşımak yetmiyor. Köyde çıkanı da taşıdın, kapanan sunucudakine ise yetişemedin. Aynı işi girdi fonksiyonunda yap.'], i: [ED('@0:çıkarken'), DE('@0:girdi', 'function girdi(c)')]},
    's3-hal': {c: ['Arenanın haline baktın. Oysa savaş sürerken de içeride uyanan var. Hale değil, oyuncunun durduğu yere bak.'], i: [ED('@0:arenanın'), DE('@0:durduğu', 'U.alanda(p)')]},
    's3-herkes': {c: ['İçerideki artık kapıda uyanıyor. Ama köyde giren de taşındı. Yalnız arenanın içinde duranı taşı.'], i: [ED('@0:yalnız'), DE('@0:arenanın', 'if (U.alanda(p)) ...')]},
    's3-birak': {c: ['Onu savaştan çıkardın, yeri ise değişmedi. Bir de kapının önüne götür.'], i: [ED('@0:kapının'), DE('@0:önüne', 'U.kapiya(p);')]},
    's3-basla': {c: ['Ece hâlâ arenanın ortasında uyanıyor. Girdi fonksiyonunda, yorumun yerine bir soru yaz. İçerideyse kapıya götür.'], i: [ED('@0:girdi'), DE('@0:soru', 'if (U.alanda(p)) ...')]},
    'k3-soru': {c: ['En alttaki girdi fonksiyonuna in. Yorumun yerine bir soru yaz. Bu oyuncu arenanın içinde mi?'], i: [['@0:girdi', 'isaret', '153:Arenanın içinde uyandıysa kapıya'], DE('@0:soru', 'if (U.alanda(p)) ...')]},
    'k3-kapi': {c: ['Soru tamam. Cevap evetse kapının önüne götür. Bunu yapan fonksiyon üye dosyasında hazır.'], i: [ED('@0:cevap'), DE('@0:götür', 'if (U.alanda(p)) U.kapiya(p);')]},
    's3-goster': {gosteri: true, kurulum: K3, panel: 'scripts/arena', ortam: O3, c: [
      ['Girdi fonksiyonunda ödülü ödeyen satır kalıyor. Altına tek bir soru yazıyorum.', null, 0.2],
      ['İçerideyse, kapıya. Köyde giren olduğu yerde kalıyor.', null, 0.2],
      ['Kaydettim. Uyuyakalan artık kapının önünde uyanıyor!', null, 0.3],
    ], i: [['@0', 'kod', CIKAR(LS(A3, 'arena'), 154, 1)], ['@0:altına', 'degistir', 153, GIRDI_ESKI.trim(), GIRDI.split('\n')[0].trim()], ['@0:soru', 'ekle', 153, GIRDI.split('\n')[1]], ...BAS('@2', 'kaydet'), ['@2:kapının', 'kutla', 'oyun']]},
    // ---- 4. Unutulan komut ----
    'dokun-dogru': {c: ['Evet! Yönetici yazıyorsa soruyor, yazmıyorsa kimse sormuyor. Yazmayı unutunca kapı açık kaldı.'], i: [['@0:yönetici', 'isaret', '12:k.yonetici']]},
    'dokun-yakin': {c: ['O satır da kapının yanında, ama yetkiyi soran o değil. Yönetici sözcüğünün geçtiği satırı ara.'], i: [['@0:yönetici', 'odak', [11, 12]]]},
    'dokun-uzak': {c: ['Orası değil. Bir satır, yetkin yok deyip geri çeviriyor. İşte onu bul.'], i: [['@0:yetkin', 'odak', [11, 12]]]},
    's4-dogru': {c: ['Kapıda artık davetliler listesi var. Yarın bir komuta yetki yazmayı unutursan, o komut kapalı doğacak!'], i: [KUT]},
    's4-virgul': {c: ['Herkes true satırının sonuna virgül koy. Altında bir satır daha var, araları ayrılsın.'], i: [ED('@0'), DE('@0:virgül', 'herkes: true,')]},
    's4-sildi': {c: ['Zayıflat komutunu silmek bu seferi kurtarır, yarınki yine açık kalır. Baştan başla düğmesiyle geri getir, sonra kapıdaki soruyu değiştir.'], i: IS('@0:baştan', 'bastan')},
    's4-liste': {c: ['Ece’yi yetkililer listesine almışsın, kapı ona artık açık. Oradan çıkar. Değişecek olan kapıdaki soru.'], i: DOS('@0:kapıdaki', AK)},
    's4-yanlis': {c: ['Herkes true, zayıflat komutuna yazılmış. Boss’u herkes zayıflatır! O satır yalnız durum komutunda olsun.'], i: [ED('@0:zayıflat')]},
    's4-unlem': {c: ['Davetliye yetki soruyorsun, davetsiz ise geçip gidiyor. Baştaki koşula ünlem koy. Herkese açık değilse, sor.'], i: [ED('@0:koşula'), DE('@0:ünlem', 'if (!k.herkes && !yetkiliMi(p)) ...')]},
    's4-yetkili': {c: ['Yetkili de kapıda kaldı. Geri çevirmek için iki şart birden gerek. Komut herkese açık değil, soran da yetkili değil.'], i: [ED('@0:geri'), DE('@0:birden', '!k.herkes && !yetkiliMi(p)')]},
    's4-sessiz': {c: ['Ece durdu ama nedenini öğrenemedi. Geri çevirirken ona yetkin yok yazısını da gönder.'], i: [ED('@0:geri'), DE('@0:yetkin', 'return p.send("§cBunu yapmaya yetkin yok.");')]},
    's4-return': {c: ['Ece yazıyı aldı, ama komut yine çalıştı. Göndermenin başına return koy ki kapıda dursun.'], i: [ED('@0:göndermenin'), DE('@0:return', 'return p.send(...)')]},
    's4-durum': {c: ['Kapı tamam, unutulan artık kapalı. Ama durum komutu da dışarıda kaldı. Onun satırına herkes true yaz.'], i: [ED('@0:onun'), DE('@0:herkes', 'herkes: true,')]},
    's4-kilit': {c: ['Kapı herkesi çeviriyor, yalnız hali soranı bile. Herkese açık yazan komuta yetki sorma.'], i: [ED('@0:herkese'), DE('@0:yetki', '!k.herkes && !yetkiliMi(p)')]},
    's4-belirti': {c: ['Ece artık zayıflatamıyor, ama giden yalnız belirti. Listeye yetkisi unutulmuş yeni bir komut koyduk, o yine açık. Kural kapıda olsun.'], i: [ED('@0:kural'), DE('@0:kapıda', '!k.herkes && !yetkiliMi(p)')]},
    's4-kapi': {c: ['Durum artık davetli, güzel. Kapı ise bu listeye hiç bakmıyor. Calis içinde, herkes yazmıyorsa yetki sorulsun.'].map((x) => [x, x.replace('Calis', 'Çalış')]), i: [ED('@0:kapı'), DE('@0:herkes', '!k.herkes && !yetkiliMi(p)')]},
    's4-basla': {c: ['Ece hâlâ zayıflatabiliyor. Calis içindeki kapıya bak. Yönetici yazmıyorsa, kimseye bir şey sormuyor.'].map((x) => [x, x.replace('Calis', 'Çalış')]), i: [ED('@0:kapıya')]},
    'k4-kapi': {c: ['En alttaki calis fonksiyonunda yetkiyi soran satırı değiştir. Herkes yazmıyorsa ve soran yetkili değilse, geri çevir.'].map((x) => [x, x.replace('calis', 'çalış')]), i: [['@0:yetkiyi', 'isaret', '50:k.yonetici'], DE('@0:herkes', 'if (!k.herkes && !yetkiliMi(p)) return ...')]},
    'k4-durum': {c: ['Kapı hazır. Yukarıdaki durum komutuna herkes true yaz, sonuna virgül koy.'], i: [['@0:durum', 'isaret', '8:durum'], DE('@0:herkes', 'herkes: true,')]},
    's4-goster': {gosteri: true, kurulum: K4, panel: 'scripts/' + AK, ortam: O4, c: [
      ['Kapıdaki soruyu ters çeviriyorum. Herkese açık yazmıyorsa, yetki sorulsun.', null, 0.2],
      ['Durum komutu herkese açık, bunu kendi satırında söylüyor.', null, 0.2],
      ['Kaydettim. Unutulan komut artık kapalı doğuyor!', null, 0.3],
    ], i: [['@0:ters', 'degistir', 50, 'k.yonetici', '!k.herkes'], ['@1', 'ekle', 9, '        herkes: true,'], ...BAS('@2', 'kaydet'), ['@2:kapalı', 'kutla', 'oyun']]},
    // ---- 5. Tick ----
    's5-dogru': {c: ['Aynı arena, aynı görüntü, neredeyse beşte bir süre! Ortak satırın toplamına bir bak, nasıl düşmüş.'], i: [KUT, ['@0:toplamına', 'fare', 'sohbet']]},
    's5-yeniden': {c: ['Düzeltme yerinde! Ama listedeki ölçüm eski kodun. Paneli kapat, bir daha ölç, iki sayıyı yan yana koy.'], i: [...IS('@0:paneli', 'kapat'), ['@0:ölç', 'fare', 'sohbet']]},
    's5-uuid': {c: ['Boss yokken defterdeki satır boş. Boş kimlikle arama hata verir. Kimlik varsa ara, yoksa null döndür.'], i: [...DOS('@0:kimlik', AB), DE('@0:varsa', 'return kimlik ? ... : null;')]},
    's5-sunucu': {c: ['Kimlikle aramayı dünya değil, sunucu yapar. getWorld yerine getServer yaz.'], i: [...DOS('@0:kimlikle', AB), DE('@0:sunucu', 'c.getServer().getEntity(kimlik)')]},
    's5-durdu': {c: ['Döngü kendini yeniden çağırmıyor, bir kez dönüp duruyor. Zamanlayan satırı geri koy. Bu kez sıfır yerine dokuz olsun.'], i: [...DOS('@0:döngü', 'arena'), DE('@0:zamanlayan', 'c.scheduleScript(9, function (c2) { don(c2, no); });')]},
    's5-seyrek': {c: ['Çok ucuzladı, ama arena uyuklamaya başladı. Boss’un hali geç değişiyor. Yarım saniyede bir bol bol yeter, dokuz yaz.'], i: [...DOS('@0:yarım', 'arena'), DE('@0:dokuz', 'c.scheduleScript(9, ...')]},
    's5-bulunmuyor': {c: ['Boss hiç bulunamadı, çubuğu da bu yüzden yok. İki şeye bak. Aramanın başında return var mı, defterdeki satırın adı doğru mu?'], i: [...DOS('@0:iki', AB), DE('@0:return', 'return kimlik ? ...'), DE('@0:satırın', '"arena_boss"')]},
    's5-basla': {c: ['İki pahalı yer var. Döngü her tick dönüyor. Boss da çevredeki bütün varlıklara tek tek bakılarak bulunuyor.'], i: [...DOS('@0:döngü', 'arena'), ['@0:boss', 'fare', 'panel:' + KY(AB)]]},
    's5-olctun': {c: ['Bugünkü hali ölçtün, toplamı aklında tut. Şimdi döngüyü seyrelt, boss’u da kimliğiyle buldur.'], i: IS('@0:döngüyü', 'panelAc')},
    's5-dongu': {c: ['Döngü yavaşladı, güzel. Ama her turda hâlâ bütün varlıklara bakılıyor. Boss’un kimliği defterde duruyor, onunla ara.'], i: [...DOS('@0:boss', AB), DE('@0:kimliği', 'defter(c).getString("arena_boss")')]},
    's5-bul': {c: ['Boss artık kimliğiyle bulunuyor. Döngü ise hâlâ çok sık dönüyor. Dokuz yaz, yarım saniyede bir dönsün.'], i: [...DOS('@0:döngü', 'arena'), DE('@0:dokuz', 'c.scheduleScript(9, ...')]},
    's5-olc': {c: ['Kod tamam! Şimdi kanıtla. Paneli kapat, on bir oyuncu girsin, altmış saniyelik ölçümü yap.'], i: [...IS('@0:paneli', 'kapat'), ['@0:on', 'fare', 'panel:kalabalik']]},
    'k5-ilk': {c: ['İlk iş bugünkü hali ölçmek. Paneli kapat, düğmeler oyunun altında.'], i: IS('@0:paneli', 'kapat')},
    'k5-kalabalik': {c: ['Boş arenada ölçüm yanıltır. On bir oyuncu girsin düğmesine bas.'], i: IS('@0:on', 'kalabalik')},
    'k5-olc': {c: ['Sohbete altmış saniyelik ölçümü yaz. Sonra bir dakika ilerlet, en son listeyi iste.'], i: [...SOHK('@0', ST), ['@0:bir', 'fare', 'panel:ilerlet'], ...SOHK('@0:listeyi', TOP)]},
    'k5-tick': {c: ['Don fonksiyonunun sonuna bak. Sıfır, her tick demek. Yerine dokuz yaz, yarım saniyede bir dönsün.'], i: [...DOS('@0', 'arena'), DE('@0:dokuz', 'c.scheduleScript(9, function (c2) { don(c2, no); });')]},
    'k5-boss': {c: ['Döngü tamam. Şimdi soldan boss dosyasını aç.'], i: DOS('@0:soldan', AB)},
    'k5-bul': {c: ['Bul fonksiyonunda varlıkları gezen döngüyü sil. Kimliği defterden oku, boss’u o kimlikle sunucudan iste.'], i: [ED('@0:bul'), DE('@0:kimliği', 'var kimlik = defter(c).getString("arena_boss");'), DE('@0:sunucudan', 'return kimlik ? c.getServer().getEntity(kimlik) : null;')]},
    'k5-kaydet': {c: ['İki satır da yerinde. Kaydet, sonra paneli kapat.'], i: [['@0:kaydet', 'fare', 'panel:kaydet'], ['@0:paneli', 'fare', 'panel:kapat'], ['@0:paneli', 'isaret', 'panel:kapat']]},
    'k5-yine': {c: ['Kod hazır, sıra kanıtta. Oyuncular varken ölçeceğiz, on bir oyuncu girsin düğmesine bas.'], i: IS('@0:on', 'kalabalik')},
    'k5-son': {c: ['Oyuncular içerideyse ölçümü yap. Altmış saniye başlat, bir dakika ilerlet, en son listeyi iste.'], i: [...SOHK('@0:ölçümü', ST), ['@0:bir', 'fare', 'panel:ilerlet'], ...SOHK('@0:listeyi', TOP)]},
    's5-goster': {gosteri: true, kurulum: K5, panel: 'scripts/arena', ortam: O5, c: [
      ['Döngü artık yarım saniyede bir dönecek.', null, 0.2],
      ['Boss’u da kimliğiyle buluyorum. Varlıkları gezen döngüye gerek kalmadı.', null, 0.2],
      ['Kaydedip ölçüyorum. On bir oyuncu, altmış saniye.', null, 0.3],
      ['Bitti. Görüntü aynı, sunucu ise rahat bir nefes aldı!', null, 0.3],
    ], i: [['@0:yarım', 'degistir', 77, 'scheduleScript(0', 'scheduleScript(9'], ...BAS('@1-16', KY(AB)), ['@1+4', 'kod', CIKAR(LS(A3S, AB), NO(LS(A3S, AB), 'var kimlik = '), 3)], ['@1:kimliğiyle', 'ekle', NO(LS(A3S, AB), 'var kimlik = ') - 1, BUL.replace(/\n$/, '')], ...BAS('@2', 'kaydet'), ['@2+26', 'panelkapat'], ...BAS('@2+40', 'kalabalik'), ...OLC('@2:altmış'), ['@3:görüntü', 'fare', 'sohbet'], ['@3:nefes', 'kutla', 'oyun']]},
    // ---- 6. Yirmi madde ----
    's6-dogru': {c: ['Yirmide yirmi! Arenan artık senin yürüdüğün yolda değil, her yolda çalışıyor.'], i: [KUT]},
    's6-uc': {c: ['setPosition üç ayrı sayı ister. Merkezin üç sayısını da tek tek yaz.'], i: [ED('@0'), DE('@0:üç#2', 'AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z')]},
    's6-nul': {c: ['Boss yokken de yerine bakmaya kalktın. Sorunu birkaç satır aşağı al. Boss yoksa çıkan satırın altına.'], i: [ED('@0:sorunu'), DE('@0:altına', 'if (h !== "savas" || !boss) return;')]},
    's6-sustu': {c: ['Günlük bütünüyle sustu. Savaş bitince yazılan özet kalsın, yalnız her vuruşu yazan satır gitsin.'], i: [ED('@0:özet'), DE('@0:yalnız', 'function vuruldu(c)')]},
    's6-dogur': {c: ['Yeni bir boss doğurdun, vurulan bütün hasar boşa gitti. Var olanı ortaya taşı, canı kaldığı yerden sürsün.'], i: [ED('@0'), DE('@0:ortaya', 'boss.setPosition(...)')]},
    's6-sil': {c: ['Boss’u silince duvarın dışında kimse kalmaz, ama savaşı bitirecek kimse de kalmaz. Onu silme, ortaya koy.'], i: [ED('@0'), DE('@0:ortaya', 'boss.setPosition(...)')]},
    's6-kapi': {c: ['Kapının önü ringin dışında, boss orada da ulaşılmaz kalır. Kapıya değil, arenanın ortasına koy.'], i: [ED('@0'), DE('@0:ortasına', 'boss.setPosition(AYAR.merkez.x, ...)')]},
    's6-ters': {c: ['Boss içerideyken ortaya çekiliyor, dışarı düşünce orada kalıyor. Koşulun başına ünlem koy.'], i: [ED('@0:koşulun'), DE('@0:ünlem', 'if (!U.alanda(boss)) ...')]},
    's6-bozdu': {c: ['Altın hesabı da kırmızıya döndü. Hasarı deftere yazan satır yanlışlıkla gitmiş olabilir. Vuruldu içinde yalnız günlük satırını sil.'], i: [ED('@0:vuruldu'), DE('@0:hasarı', 'O.yaz(c, p, Math.min(...));')]},
    's6-basla': {c: ['İki madde hâlâ kırmızı. Biri vuruldu içindeki günlük satırı, öteki ringden dışarı düşen boss.'], i: [ED('@0:vuruldu')]},
    's6-gunluk': {c: ['Boss artık ortaya dönüyor, on dokuz yeşil! Kalan madde günlük. Vuruldu içinde her vuruşu yazan satırı sil.'], i: [ED('@0:vuruldu')]},
    's6-boss': {c: ['Günlük sakinleşti, on dokuz yeşil! Kalan madde boss. Goster içinde yerine bak, dışarıdaysa ortaya koy.'].map((x) => [x, x.replace('Goster', 'Göster')]), i: [ED('@0:goster'), DE('@0:dışarıdaysa', 'if (!U.alanda(boss)) boss.setPosition(...);')]},
    'k6-gunluk': {c: ['İlk kırmızı, dolup taşan günlük. Vuruldu fonksiyonunda günlüğe yazan satırı bul ve sil.'], i: [['@0:vuruldu', 'isaret', '133:mappet.getLogger()']]},
    'k6-boss': {c: ['Günlük tamam. Şimdi goster fonksiyonunda, boss’un yerine bak. Dışarıdaysa onu arenanın ortasına koy.'].map((x) => [x, x.replace('goster', 'göster')]), i: [['@0:goster', 'isaret', '102:B.asamaBak'], DE('@0:dışarıdaysa', 'if (!U.alanda(boss)) boss.setPosition(AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z);')]},
    's6-goster': {gosteri: true, kurulum: K6, panel: 'scripts/arena', ortam: O6, c: [
      ['Her vuruşu yazan satırı sildim, günlük artık yalnız savaşın sonunu yazıyor.', null, 0.2],
      ['Döngü boss’un da yerine bakıyor. Ringden düştüyse, ortaya.', null, 0.2],
      ['Kaydettim, bütün liste yeniden oynadı. Yirmisi de yeşil!', null, 0.3],
    ], i: [['@0', 'kod', LS(A3S, 'arena')], ['@1', 'ekle', 101, DONER.replace(/\n$/, '')], ...BAS('@2', 'kaydet'), ['@2:bütün', 'fare', 'denetim'], ['@2:yeşil', 'kutla', 'oyun']]},
    // ---- 7. Kurulum notu ----
    's7-dogru': {c: ['Kurulum notun hazır. Bunu okuyan kişi, sana tek soru sormadan arenayı kurabilir!']},
    's7-script': {c: ['Bunları panelde yazdın, scripts klasöründe duruyorlar. Panelde hazırlanan içerik nasıl yolculuk eder?']},
    's7-npc': {c: ['Gardiyan da yardımcı da NPC bölümünde duruyor. Üç durumlarıyla birlikte aynı kutuya girerler.']},
    's7-hud': {c: ['Bu bir sahne, huds klasöründe bir dosya. Scriptler hangi yoldan gidiyorsa bu da oradan gider.']},
    's7-olay': {c: ['Olaylar sunucu ayarlarında durur ve paket ayarları taşımaz. Hangi olay, hangi fonksiyon, biri tek tek bağlayacak.']},
    's7-tas': {c: ['Bunlar dünyada duran bloklar. Paket blok taşımaz, yeni dünyada yerlerine birinin koyması gerek.']},
    's7-duvar': {c: ['Duvarlar dünyanın parçası. Herkes ringini kendi köyüne göre yapar.']},
    's7-merkez': {c: ['Yeni dünyada ringin yeri başka. Kod okumadan değişsin diye bu sayıları nereye toplamıştık?']},
    's7-yetkili': {c: ['Yeni sahibi buraya kendi adını yazmalı, yoksa arenasını kapatamaz. Adlar, sayılarla aynı yerde duruyor.']},
    's7-defter': {c: ['Bunlar senin oyuncularının kaydı. Yeni dünyadakiler bu adları tanımaz bile. Onların işine yarar mı?']},
    // ---- 8. Arkadaşına kurdur ----
    'k-kapali': {c: ['Sunucuyu durdurdun, konsol artık komut almaz. Yukarıdan yeniden başlat, kaldığın yerden sürdürelim.'], i: IS('@0:başlat', 'snc/baslat')},
    's-komut': {c: ['Konsol bu komutu tanımadı. Paket komutları mp pack diye başlar, onay mp security diye. Harflerine bak.'], i: [['@0:harflerine', 'fare', 'panel:snc/komut']]},
    's8-dogru': {c: ['Boş bir dünyada, senin elin değmeden, baştan sona bir savaş. Arenan yola çıkmaya hazır!'], i: [KUT]},
    's8-yanlisex': {c: ['Bu sunucuda paketlenecek bir arena yok ki. Yukarıdan seninki sunucusuna geç, paketi orada yap.'], i: IS('@0:seninki', 'snc/seninki')},
    's8-yanlisim': {c: ['İçe alma komutunu kendi sunucuna yazdın, arena orada zaten var. Zip dosyası arkadas sunucusuna gidecek.'], i: IS('@0:arkadas', 'snc/arkadas')},
    's8-bos': {c: ['Bu sunucuya daha zip gelmedi. Dosyayı kopyala, mappet-packs klasörüne yapıştır. İçe alma ondan sonra.'], i: IS('@0:klasörüne', 'dosya/world')},
    's8-ad': {c: ['Bu adda bir paket bulunamadı. Paketin adı yalnız arena, sonuna zip yazılmaz.'], i: KOMUT('@0:arena', IM)},
    's8-turad': {c: ['Tür adlarından biri tutmadı. Klasörlerin adıyla aynı yazılırlar. scripts, npcs ve huds.'], i: KOMUT('@0:scripts', EXT)},
    's8-defter': {c: ['Kendi defterini de götürmüşsün. İçinde senin savaşın, senin panon var. arkadas sunucusunda states.json dosyasını sil.'], i: IS('@0:arkadas', 'snc/arkadas')},
    's8-klasor': {c: ['Zip geldi, ama yanlış klasöre kondu. Onun yeri world içindeki mappet-packs klasörü.'], i: IS('@0:world', 'dosya/world')},
    's8-tasi': {c: ['Paket hazır, ama hâlâ senin bilgisayarında. Zip dosyasını kopyala, arkadas sunucusunda aynı klasöre yapıştır.'], i: [['@0:zip', 'fare', 'panel:dosya/world'], ['@0:arkadas', 'fare', 'panel:snc/arkadas']]},
    's8-paketad': {c: ['Paket oldu, adı başka. Kurulum notunda arena yazıyor, arkadaşın onu arayacak. Aynı komutu arena adıyla yaz.'], i: KOMUT('@0:komutu', EXT)},
    's8-basla': {c: ['İşe seninki sunucusundan başla. Konsola, arenayı üç türle paketleyen komutu yaz.'], i: [...IS('@0:seninki', 'snc/seninki'), ['@0:konsola', 'fare', 'panel:snc/komut']]},
    's8-al': {c: ['Zip yerinde duruyor, ama kapağı daha açılmadı. arkadas konsoluna içe alma komutunu yaz.'], i: KOMUT('@0:konsoluna', IM)},
    's8-tur': {c: ['Paket eksik gelmiş. Scriptler, gardiyanla yardımcısı, bir de can çubuğu sahnesi gerek. Üç türü aynı komuta yaz, yeniden taşı.'], i: [...IS('@0:yeniden', 'snc/seninki')]},
    's8-onay': {c: ['İçerik geldi, scriptler ise onay bekliyor. Onaylanmayan hiçbiri çalışmaz. Aynı konsola onay komutunu yaz.'], i: KOMUT('@0:konsola', AP)},
    's8-yerdeg': {c: ['İki fonksiyon yer değiştirmiş. Hasar aldı olayına vuruldu, giriş yaptı olayına girdi gelecek.'], i: [['@0:hasar', 'fare', 'panel:' + KY('entity_damaged')], ['@0:giriş', 'fare', 'panel:' + KY('player_login')]]},
    's8-fonk': {c: ['Olay bağlı, ama fonksiyon kutusu boş ya da başka bir ad yazıyor. Hasar olayında vuruldu, giriş olayında girdi olmalı.'], i: [['@0:hasar', 'fare', 'panel:' + KY('entity_damaged')], ['@0:giriş', 'fare', 'panel:' + KY('player_login')]]},
    's8-vuruldu': {c: ['Paket kuruldu! Ama boss öldü, altın gelmedi. Kim vurdu, yazan yok. Sunucu ayarlarında hasar aldı olayına vuruldu fonksiyonunu bağla.'], i: [...IS('@0:sunucu', 'panelAc'), ['@0:hasar', 'fare', 'panel:' + KY('entity_damaged')]]},
    's8-girdi': {c: ['Hasar olayı bağlandı! Savaşta çıkan Ece ise dönünce altınını alamadı. Giriş yaptı olayına girdi fonksiyonunu bağla.'], i: IS('@0:giriş', KY('player_login'))},
    'k8-ac': {c: ['Oyunun altındaki sunucu bilgisayarı düğmesine bas.'], i: IS('@0:düğmesine', 'sunucu')},
    'k8-seninki': {c: ['Arena senin sunucunda. Yukarıdan seninki sunucusunu seç.'], i: IS('@0:yukarıdan', 'snc/seninki')},
    'k8-export': {c: ['Konsola paketleme komutunu yaz. Paketin adı arena, arkasında üç tür. scripts, npcs ve huds.'], i: KOMUT('@0:konsola', EXT)},
    'k8-klasor': {c: ['Paket oldu. World klasörüne, oradan mappet-packs klasörüne gir.'], i: IS('@0:klasörüne', 'dosya/world')},
    'k8-kopya': {c: ['Arena zip dosyasını seç, sonra kopyala düğmesine bas.'], i: IS('@0:zip', ZIPY)},
    'k8-arkadas': {c: ['Kopya elinde. Şimdi yukarıdan arkadas sunucusuna geç.'], i: IS('@0:yukarıdan', 'snc/arkadas')},
    'k8-klasor2': {c: ['Burada da world içindeki mappet-packs klasörüne gir. Zip yalnız orada bulunur.'], i: IS('@0:world', 'dosya/world')},
    'k8-yapistir': {c: ['Mappet-packs klasöründeysen, buraya yapıştır düğmesine bas.'].map((x) => [x, x.replace('Mappet-packs', 'Mappet peks')]), i: IS('@0:yapıştır', 'snc/yapistir')},
    'k8-import': {c: ['Zip yerinde. Bu sunucunun konsoluna, arenayı içe al diye yaz.'], i: KOMUT('@0:konsoluna', IM)},
    'k8-onay': {c: ['İçerik geldi. Bu sunucuda başka script yok, hepsini birden onaylayabilirsin.'], i: KOMUT('@0:hepsini', AP)},
    'k8-panel': {c: ['Paket kuruldu. Sunucu ekranını kapat, paneli aç düğmesine bas.'], i: IS('@0:paneli', 'panelAc')},
    'k8-ayar': {c: ['Sunucu ayarları bölümüne geç. Listeden hasar aldı olayını seç.'], i: [...IS('@0:sunucu', 'bolum/settings'), ['@0:hasar', 'fare', 'panel:' + KY('entity_damaged')]]},
    'k8-tetik': {c: ['Tetikleyicileri düzenle düğmesine bas.'], i: IS('@0:düğmesine', 'tetik/entity_damaged')},
    'k8-ekle': {c: ['Ekle de ve türünü script seç.'], i: [...IS('@0:ekle', 'blok+'), ['@0:script', 'fare', 'panel:tur/script']]},
    'k8-ad': {c: ['Script kutusundan arena seç.'], i: IS('@0:kutusundan', 'alan/ad')},
    'k8-fonk': {c: ['Fonksiyon kutusuna vuruldu yaz.'], i: IS('@0:kutusuna', 'alan/fonksiyon')},
    'k8-giris': {c: ['Hasar olayı tamam. Pencereyi tamam ile kapat, listeden giriş yaptı olayını seç.'], i: [['@0:pencereyi', 'fare', 'panel:bitti'], ['@0:listeden', 'fare', 'panel:' + KY('player_login')], ['@0:listeden', 'isaret', 'panel:' + KY('player_login')]]},
    'k8-girdi': {c: ['Aynısını burada yap. Tetikleyici ekle, script arena, fonksiyon girdi.'], i: [['@0:tetikleyici', 'fare', 'panel:tetik/player_login'], ['@0:girdi', 'fare', 'panel:alan/fonksiyon']]},
    'k8-kapat': {c: ['İki olay da bağlı. Tamam de, sonra paneli kapat.'], i: [['@0:tamam#2', 'fare', 'panel:bitti'], ['@0:paneli', 'fare', 'panel:kapat']].map(([z, ...k]) => [z.replace('#2', ''), ...k])},
    's8-goster': {gosteri: true, kurulum: K8, panel: 'sunucu', ortam: O8, duzen: 'oyun', c: [
      ['seninki sunucusunda paketi yapıyor, zip dosyasını kopyalıyorum.', null, 0.2],
      ['arkadas sunucusunda aynı klasöre yapıştırıyorum. İçe alıyor, onaylıyorum.', null, 0.2],
      ['Eksik iki olay kaldı. Hasar olayına vuruldu, giriş olayına girdi.', null, 0.2],
      ['Paneli kapatıyor, kapı taşına dokunuyorum. Boş dünyada ilk geri sayım başladı!', null, 0.5],
    ], i: [...BAS('@0', 'snc/seninki'), ...KN('@0:paketi', EXT), ...BAS('@0:zip', ...WM, ZIPY, 'snc/kopyala'), ...BAS('@1', 'snc/arkadas', ...WM, 'snc/yapistir'), ...KN('@1:içe', IM), ...KN('@1:onaylıyorum', AP), ['@2', 'panelkapat'], ...BAS('@2+14', 'panelAc', 'bolum/settings'), ...[['entity_damaged', 'vuruldu', '@2:hasar'], ['player_login', 'girdi', '@2:giriş']].flatMap(([o, f, z]) => [...BAS(z, KY(o), 'tetik/' + o, 'blok+', 'tur/script'), [z, 'panelsec', 'alan/ad', 'arena'], [z, 'panelyaz', 'alan/fonksiyon', f], ...BAS(z, 'bitti')]), ['@3', 'panelkapat'], ...BAS('@3:dokunuyorum', 'blok/0'), ['@3:ilk', 'kutla', 'oyun']]},
    // ---- 9. Kendi oyununda ----
    's9-dogru': {c: ['Bozan her arkadaşın sana bir hata hediye etti. Listen artık gerçek insanlardan geçti, arenan yayında!']},
  },
  dene: {
    1: [['s1-ipucu', [IPU]], ['s1-birkez', 0], ['s1-log', 1], ['s1-begeni', 2], ['s1-dogru', 3]],
    2: [
      ['k2-alanda', [IPU]], ['k-panel', [KPT, IPU]], ['s2-basla', [AC, U2('    // sonra bakacağım\n    return true;\n'), KD]], ['s2-dongu', [U2(UYE), KD]], ['k2-arena', [IPU]], ['k2-dongu', [KAY('arena'), IPU]],
      ['s2-onek', [N2('if (!alanda(p)) birak(p);'), KD]], ['s2-bos', [N2('if (!U.alanda()) birak(p);'), KD]], ['s2-ters', [N2('if (U.alanda(p)) birak(p);'), KD]], ['s2-uyelik', [N2('if (!U.alanda(p)) E.kapat(p);'), KD]], ['s2-cubuk', [N2('if (!U.alanda(p)) U.cikar(p);'), KD]],
      ['s2-tek', [T(A2, 'arena', [DON_ESKI, '    var p = c.getSubject();\n\n    if (!U.alanda(p)) birak(p);\n\n']), KD]], ['s2-hepsi', [T(A2, 'arena', [DON_ESKI, '    if (U.liste(c).some(function (p) { return !U.alanda(p); })) U.liste(c).forEach(birak);\n\n']), KD]], ['s-hata', [N2('if (!U.alanda(p)) brak(p);'), KD]], ['s-yazim', [N2('if (!U.alanda(p) birak(p);'), KD]],
      ['s2-true', [BSN, KAY('arena'), TAM(A2S, 'arena'), KD]], ['s2-modul', [KAY(AU), U2(UYE.replace('uzak', 'U.uzak')), KD]], ['s2-yon', [U2(UYE.replace('<=', '>=')), KD]], ['s2-return', [U2(UYE.replace('return ', '')), KD]], ['s2-dar', [U2(UYE.replace('+ 2', '- 4')), KD]], ['s2-duvar', [U2(UYE.replace('+ 2', '- 2')), KD]], ['s2-pay', [U2(UYE.replace(' + 2', '')), KD]], ['s2-genis', [U2(UYE.replace('+ 2', '+ 20')), KD]],
      ['s2-belirti', [BSN, KAY(AA), T(A2, AA, ['savas: 180', 'savas: 20']), KD]], ['k-kaydet', [BSN, KAY(AU), TAM(A2S, AU), KAY('arena'), TAM(A2S, 'arena'), IPU]], ['s2-dogru', [KD]],
    ],
    3: [
      ['k3-soru', [IPU]], ['k-panel', [KPT, IPU]], ['s3-basla', [AC, G3('    // sonra bakacağım\n\n'), KD]], ['s3-onek', [G3('    if (alanda(p)) kapiya(p);\n'), KD]], ['s3-cp', [G3('    if (U.alanda(c)) U.kapiya(p);\n'), KD]], ['s3-uye', [G3('    if (!U.icinde(c, p)) U.kapiya(p);\n'), KD]], ['s3-ters', [G3('    if (!U.alanda(p)) U.kapiya(p);\n'), KD]],
      ['s3-savas', [G3('    if (U.alanda(p)) { U.kapiya(p); H.olay(c, "durduruldu"); }\n'), KD]], ['s3-hal', [G3('    if (H.hal(c) === "kapali") U.kapiya(p);\n'), KD]], ['s3-herkes', [G3('    U.kapiya(p);\n'), KD]], ['s3-birak', [G3('    birak(p);\n'), KD]],
      ['s3-acildi', [T(A3, 'arena', ['    defter(c).setString("arena", "kapali");\n', '    defter(c).setString("arena", "kapali");\n    U.liste(c).forEach(function (p) { U.kapiya(p); });\n']), KD]], ['s3-cikis', [T(A3, 'arena', ['    birak(c.getSubject());\n', '    birak(c.getSubject());\n    U.kapiya(c.getSubject());\n']), KD]],
      ['s-hata', [G3('    if (U.alanda(p)) U.kapya(p);\n'), KD]], ['s-yazim', [G3('    if (U.alanda(p) U.kapiya(p);\n'), KD]], ['k3-kapi', [G3('    if (U.alanda(p)) return;\n'), IPU]], ['k-kaydet', [G3(GIRDI), IPU]], ['s3-dogru', [KD]],
    ],
    4: [
      ['k4-kapi', [IPU]], ['k-panel', [KPT, IPU]], ['s4-basla', [AC, K4K(['// Sohbetten', '// Sohbetten bakalım. Sohbetten']), KD]], ['s4-belirti', [K4K(['    zayiflat:\n    {\n', '    zayiflat:\n    {\n        yonetici: true,\n']), KD]], ['s4-kapi', [K4K(H4), KD]], ['s4-durum', [K4K(S4('!k.herkes && !yetkiliMi(p)')), KD]], ['k4-durum', [IPU]],
      ['s4-kilit', [K4K(H4, S4('!yetkiliMi(p)')), KD]], ['s4-unlem', [K4K(H4, S4('k.herkes && !yetkiliMi(p)')), KD]], ['s4-yetkili', [K4K(H4, S4('!k.herkes || !yetkiliMi(p)')), KD]], ['s4-sessiz', [K4K(H4, [KAPI_ESKI, '    if (!k.herkes && !yetkiliMi(p)) return;\n']), KD]], ['s4-return', [K4K(H4, [KAPI_ESKI, KAPI.replace('return ', '')]), KD]],
      ['s4-virgul', [K4K([DURUM_ESKI, DURUM.replace('true,', 'true')], [KAPI_ESKI, KAPI]), KD]], ['s4-yanlis', [K4K(['    zayiflat:\n    {\n', '    zayiflat:\n    {\n        herkes: true,\n'], [KAPI_ESKI, KAPI]), KD]], ['s4-sildi', [['kod', (() => { const l = LS(A4, AK), i = NO(l, '    zayiflat:'); return CIKAR(l, i, 11).map((x, j) => (j === i - 2 ? '    }' : x)); })()], KD]],
      ['s4-liste', [BSN, KAY(AA), ['kod', LS(A4, AA).map((x) => x.replace(/yetkililer: \[/, 'yetkililer: ["ece", '))], KD]], ['s-hata', [BSN, K4K(H4, S4('!k.herkes && !yetkilimi(p)')), KD]], ['s-yazim', [K4K(H4, S4('!k.herkes && !yetkiliMi(p')), KD]], ['k-kaydet', [K4K(H4, [KAPI_ESKI, KAPI]), IPU]], ['s4-dogru', [KD]],
    ],
    5: [
      ['k5-ilk', [IPU]], ['s5-basla', [T(A5, 'arena', [HERTIK, '// ---- Döngü ----']), KD]], ['k5-kalabalik', [KPT, IPU]], ['k5-olc', [['bas', 'kalabalik'], IPU]], ['s5-olctun', OLCD], ['k-panel', [IPU]], ['k5-tick', [AC, IPU]], ['s5-dongu', [D5(9), KD]], ['k5-boss', [IPU]], ['k5-bul', [KAY(AB), IPU]],
      ['s5-uuid', [B5(['    return kimlik ? c.getServer().getEntity(kimlik) : null;', '    return c.getServer().getEntity(kimlik);']), KD]], ['s5-sunucu', [B5(['getServer().getEntity', 'getWorld().getEntity']), KD]], ['s5-bulunmuyor', [B5(['return kimlik ?', 'kimlik ?']), KD]], ['s-hata', [B5(['kimlik ? c', 'kimlk ? c']), KD]], ['s-yazim', [B5(['"arena_boss");', '"arena_boss";']), KD]],
      ['s5-yeniden', [BSN, KPT, ['bas', 'kalabalik'], ...OLCD, AC, KAY('arena'), D5(9), KAY(AB), B5(), KD]], ['s5-bul', [BSN, KAY(AB), B5(), KD]], ['s5-seyrek', [KAY('arena'), D5(40), KD]], ['s5-durdu', [D5(''), KD]], ['k5-kaydet', [BSN, D5(9), KAY(AB), B5(), IPU]], ['s5-olc', [KD]], ['k5-yine', [KPT, IPU]], ['k5-son', [['bas', 'kalabalik'], IPU]], ['s5-dogru', OLCD],
    ],
    6: [
      ['k6-gunluk', [IPU]], ['k-panel', [KPT, IPU]], ['s6-basla', [AC, T(A6, 'arena', [VURDU, VURDU.replace('vurdu', 'vurdu ')]), KD]], ['s6-boss', [R6(''), KD]], ['k6-boss', [IPU]], ['s6-gunluk', [R6(DONER, VURDU), KD]], ['s6-uc', [D6('boss.setPosition(AYAR.merkez)'), KD]], ['s6-nul', [T(A6S, 'arena', [DONER, ''], ['    var boss = B.bul(c);\n', '    var boss = B.bul(c);\n\n' + DONER]), KD]],
      ['s6-sil', [D6('boss.remove()'), KD]], ['s6-dogur', [D6('B.dogur(c)'), KD]], ['s6-kapi', [D6('U.kapiya(boss)'), KD]], ['s6-ters', [R6(DONER.replace('!U', 'U')), KD]], ['s6-sustu', [['kod', LS(A6S, 'arena').filter((x) => !x.includes('getLogger()'))], KD]], ['s6-bozdu', [T(A6S, 'arena', ['    O.yaz(c, p, Math.min(c.getValue("damage"), boss.getHp()));\n', '']), KD]],
      ['s-hata', [D6('boss.setPosition(AYAR.orta.x, AYAR.orta.y, AYAR.orta.z)'), KD]], ['s-yazim', [D6('boss.setPosition(AYAR.merkez.x, AYAR.merkez.y, AYAR.merkez.z'), KD]], ['k-kaydet', [R6(DONER), IPU]], ['s6-dogru', [KD]],
    ],
    7: [...['script', 'npc', 'hud', 'olay', 'tas', 'duvar', 'merkez', 'yetkili', 'defter'].map((ad, i) => ['s7-' + ad, [['tasi', i + 1, [2, 4, 3, 1, 3, 1, 1, 2, 3][i]]]]), ['s7-dogru', [1, 1, 1, 2, 2, 2, 3, 3, 4].map((k, i) => ['tasi', i + 1, k])]],
    8: [
      ['k8-ac', [...b('kapat'), IPU]], ['s8-bos', [...b('sunucu'), ...KNS(IM)]], ['s8-yanlisex', KNS(EXT)], ['s-komut', KNS('mp paket import arena')], ['s8-yanlisex', KNS('list')], ['k-kapali', b('snc/durdur')], ['k8-seninki', [BSN, ...b('sunucu'), IPU]], ['k8-export', [...b('snc/seninki'), IPU]], ['s8-basla', KNS('list')], ['s8-turad', KNS(EX + ' script npcs huds')], ['s8-paketad', KNS('mp pack export boss_arenasi scripts npcs huds')], ['s8-tasi', KNS(EXT)], ['s8-yanlisim', KNS(IM)],
      ['k8-klasor', [IPU]], ['k8-kopya', [...b(...WM, ZIPY), IPU]], ['k8-arkadas', [...b('snc/kopyala'), IPU]], ['k8-klasor2', [...b('snc/arkadas'), IPU]], ['s8-klasor', b('snc/yapistir')], ['k8-yapistir', [...b('snc/seninki', ...WM, ZIPY, 'snc/kopyala', 'snc/arkadas', ...WM), IPU]], ['s8-al', b('snc/yapistir')], ['k8-import', [IPU]], ['s8-ad', KNS(IM + '.zip')], ['s8-onay', KNS(IM)], ['k8-onay', [IPU]], ['s8-vuruldu', KNS(AP)],
      ['k8-panel', [...b('kapat'), IPU]], ['k8-ayar', [AC, ...b('bolum/settings'), IPU]], ['k8-tetik', [...b(KY('entity_damaged')), IPU]], ['k8-ekle', [...b('tetik/entity_damaged'), IPU]], ['k8-ad', [...b('blok+', 'tur/script'), IPU]], ['k8-fonk', [['sec', 'alan/ad', 'arena'], IPU]], ['s8-fonk', [yaz('alan/fonksiyon', 'vurdu'), ...b('bitti'), KPT]], ['s8-yerdeg', [AC, ...b('tetik/entity_damaged', 'blok/0'), yaz('alan/fonksiyon', 'girdi'), ...b('bitti'), KPT]],
      ['s8-girdi', [AC, ...b('tetik/entity_damaged', 'blok/0'), yaz('alan/fonksiyon', 'vuruldu'), ...b('bitti'), KPT]], ['k8-giris', [AC, IPU]], ['k8-girdi', [...b(KY('player_login')), IPU]], ['k8-kapat', [...b('tetik/player_login', 'blok+', 'tur/script'), ['sec', 'alan/ad', 'arena'], yaz('alan/fonksiyon', 'girdi'), IPU]], ['s8-tur', [BSN, ...b('sunucu', 'snc/seninki'), ...KNS(EX + ' scripts npcs'), ...b(...WM, ZIPY, 'snc/kopyala', 'snc/arkadas', ...WM, 'snc/yapistir'), ...KNS(IM)]],
      ['s8-defter', b('snc/seninki', 'dosya/world', 'dosya/world/mappet', 'dosya/world/mappet/states.json', 'snc/kopyala', 'snc/arkadas', 'dosya/world', 'dosya/world/mappet', 'snc/yapistir')], ['s8-dogru', [BSN, ...b('sunucu', 'snc/seninki'), ...KNS(EXT), ...b(...WM, ZIPY, 'snc/kopyala', 'snc/arkadas', ...WM, 'snc/yapistir'), ...KNS(IM, AP), KPT, AC, ...b('bolum/settings'), ...[['entity_damaged', 'vuruldu'], ['player_login', 'girdi']].flatMap(([o, f]) => [...b(KY(o), 'tetik/' + o, 'blok+', 'tur/script'), ['sec', 'alan/ad', 'arena'], yaz('alan/fonksiyon', f), ...b('bitti')]), KPT]],
    ],
  },
}));
