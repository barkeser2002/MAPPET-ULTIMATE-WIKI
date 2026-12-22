/*
 * yetenekli-boss.js
 * Arena boss'u: önceden belli olan saldırılar, yandaş kalkanı, öfke süresi, can çubuğu ve sıfırlanma.
 *
 * Bağlama (boss NPC'sinin tetikleyicileri):
 *   NPC tik tetikleyicisi   -> fonksiyon "tik", Sıklık 5
 *   NPC ölüm tetikleyicisi  -> fonksiyon "oldu"
 * Barışçıl (Peaceful) zorlukta yetenekler hasar vermez.
 */

var AD = "Kül Lordu";
var ARENA = { x: 500.5, y: 40, z: 500.5, r: 28 };
var ARA_SN = 6;                         // iki yetenek arası
var OFKE_DK = 6;                        // bu süreden sonra hasarı ikiye katlanır, araları kısalır
var BOS_SN = 10;                        // arenada kimse kalmazsa bu kadar sonra sıfırlanır
var YANDAS = "kul_muhafizi";            // çağrılan NPC'nin panel kimliği
var KALKAN_ORANI = 0.5;                 // canı buraya inince bir kez yandaş çağırıp kalkan açar

var ZAFER = "boss.kul_lordu";           // arenadakilerin yenme sayısı bu state'e yazılır

var YETENEKLER = [sarsinti, hucum, atesYagmuru];

function tik(c)
{
    var npc = c.getSubject();

    if (!npc || !npc.isNPC() || npc.getHp() <= 0) return;

    // Savaş bilgisi NPC'nin kendi verisinde: canıyla birlikte kaydedilir, sunucu kapanınca ikisi ayrı düşmez
    var veri = npc.getEntityData();
    var ekip = arenadakiler(c);

    // Arena bir süre boş kaldıysa (herkes öldü, kaçtı, sunucu kapandı) savaş baştan başlar
    if (veri.getDouble("basla") > 0 && Date.now() - veri.getDouble("gorulen") > BOS_SN * 1000) sifirla(c, npc, veri);
    if (ekip.length === 0) return;

    veri.setDouble("gorulen", Date.now());

    if (veri.getDouble("basla") === 0)
    {
        veri.setDouble("basla", Date.now());
        veri.setDouble("sonraki", Date.now() + ARA_SN * 1000);
        herkese(ekip, "§4§l" + AD + ": §r§cKüle dönmeye mi geldiniz?");
    }

    var ofke = Date.now() - veri.getDouble("basla") > OFKE_DK * 60000;
    var kalkan = kalkanDurumu(c, npc, veri, ekip);

    cubuk(npc, ekip, kalkan, ofke);

    if (uzaklik(npc.getPosition(), ARENA) > ARENA.r) npc.setPosition(ARENA.x, ARENA.y, ARENA.z);
    if (Date.now() < veri.getDouble("sonraki")) return;

    var sira = veri.getInt("sira");

    veri.setInt("sira", sira + 1);
    veri.setDouble("sonraki", Date.now() + (ofke ? ARA_SN / 2 : ARA_SN) * 1000);
    YETENEKLER[sira % YETENEKLER.length](c, npc, ekip, ofke ? 2 : 1);
}

/* Yetenekler: önce uyarı (telegraf), kısa süre sonra vuruş. Oyuncunun kaçacak zamanı olur. */

// Yerdeki halka genişler; vuruş anında havada olan (zıplayan) kurtulur
function sarsinti(c, npc, ekip, kat)
{
    var y = npc.getPosition();

    herkese(ekip, "§6⚠ Yer titriyor! §eZıpla!");

    for (var i = 1; i <= 4; i++) halkaPlanla(c, y, i * 2, i * 7);

    c.scheduleScript(32, function (c)
    {
        if (npc.getHp() <= 0) return;

        c.getWorld().playSound("minecraft:entity.generic.explode", y.x, y.y, y.z, 1.5, 0.6);

        var hedef = arenadakiler(c);

        for (var i = 0; i < hedef.length; i++)
        {
            if (!hedef[i].isOnGround() || uzaklik(hedef[i].getPosition(), y) > 9) continue;

            hedef[i].damageAs(npc, 7 * kat);
            hedef[i].addMotion(0, 0.7, 0);
        }
    });
}

function halkaPlanla(c, y, r, gecikme)
{
    c.scheduleScript(gecikme, function (c) { halka(c, "flame", y, r); });
}

// En uzaktaki oyuncuya doğru bir çizgi çizilir, boss o çizgi boyunca fırlar
function hucum(c, npc, ekip, kat)
{
    var y = npc.getPosition(), hedef = ekip[0];

    for (var i = 1; i < ekip.length; i++)
    {
        if (uzaklik(ekip[i].getPosition(), y) > uzaklik(hedef.getPosition(), y)) hedef = ekip[i];
    }

    var n = hedef.getPosition(), dx = n.x - y.x, dz = n.z - y.z;
    var boy = Math.max(1, Math.sqrt(dx * dx + dz * dz));

    hedef.sendTitleDurations(0, 25, 5);
    hedef.sendTitle("§c⚠");
    hedef.sendSubtitle("§eSana geliyor, yana kaç!");

    for (var j = 0; j <= boy; j++)
    {
        c.getWorld().spawnParticles(mappet.getParticleType("reddust"), true, y.x + dx * j / boy, y.y + 0.2, y.z + dz * j / boy, 3, 0.1, 0, 0.1, 0);
    }

    c.scheduleScript(20, function (c)
    {
        if (npc.getHp() > 0) npc.moveTo("quad_out", 10, n.x, n.y, n.z, true);
    });

    c.scheduleScript(30, function (c)
    {
        if (npc.getHp() <= 0) return;

        halka(c, "sweepAttack", n, 2);
        vur(c, npc, n, 3, 9 * kat);
    });
}

// Her oyuncunun o anda durduğu yer işaretlenir, bir saniye sonra orası patlar
function atesYagmuru(c, npc, ekip, kat)
{
    herkese(ekip, "§6⚠ Gökyüzü tutuşuyor! §eOlduğun yerden ayrıl!");

    for (var i = 0; i < ekip.length; i++) dusur(c, npc, ekip[i].getPosition(), kat);
}

function dusur(c, npc, n, kat)
{
    halka(c, "lava", n, 2);

    c.scheduleScript(24, function (c)
    {
        if (npc.getHp() <= 0) return;

        c.getWorld().spawnParticles(mappet.getParticleType("largeexplode"), true, n.x, n.y + 0.5, n.z, 4, 1, 0.3, 1, 0);
        c.getWorld().playSound("minecraft:entity.firework.large_blast", n.x, n.y, n.z, 1, 0.8);
        vur(c, npc, n, 2.5, 8 * kat);
    });
}

function vur(c, npc, n, r, hasar)
{
    var ekip = arenadakiler(c);

    for (var i = 0; i < ekip.length; i++)
    {
        if (uzaklik(ekip[i].getPosition(), n) <= r) ekip[i].damageAs(npc, hasar);
    }
}

/* Kalkan: yandaşlar yaşadıkça boss hasar almaz */

function kalkanDurumu(c, npc, veri, ekip)
{
    var liste = JSON.parse(String(veri.getString("yandas")) || "[]");

    if (veri.getInt("cagirdi") === 0 && npc.getHp() / npc.getMaxHp() <= KALKAN_ORANI)
    {
        veri.setInt("cagirdi", 1);
        herkese(ekip, "§6⚠ Muhafızlar yaşadıkça " + AD + " yaralanmaz!");

        for (var i = 0; i < 3; i++)
        {
            var aci = Math.PI * 2 * i / 3;
            var m = c.getWorld().spawnNpc(YANDAS, ARENA.x + Math.cos(aci) * 8, ARENA.y + 1, ARENA.z + Math.sin(aci) * 8);

            if (m) liste.push(String(m.getUniqueId()));
        }
    }

    var sag = [];

    for (var j = 0; j < liste.length; j++)
    {
        var y = c.getServer().getEntity(liste[j]);

        if (y && y.getHp() > 0) sag.push(liste[j]);
    }

    veri.setString("yandas", JSON.stringify(sag));

    if (npc.isInvincible() !== sag.length > 0) npc.setInvincible(sag.length > 0);
    if (sag.length > 0) halka(c, "enchantmenttable", npc.getPosition(), 1.5);

    return sag.length;
}

/* Arena, can çubuğu, sıfırlanma */

function sifirla(c, npc, veri)
{
    yandasSil(c, veri);
    veri.setDouble("basla", 0);
    veri.setInt("cagirdi", 0);
    veri.setInt("sira", 0);
    npc.setTarget(null);
    npc.setInvincible(false);
    npc.setHp(npc.getMaxHp());
    npc.setPosition(ARENA.x, ARENA.y, ARENA.z);
}

function yandasSil(c, veri)
{
    var liste = JSON.parse(String(veri.getString("yandas")) || "[]");

    for (var i = 0; i < liste.length; i++)
    {
        var y = c.getServer().getEntity(liste[i]);

        if (y) y.remove();
    }

    veri.setString("yandas", "[]");
}

function oldu(c)
{
    yandasSil(c, c.getSubject().getEntityData());

    var ekip = arenadakiler(c);

    herkese(ekip, "§a§l" + AD + " kül oldu!");

    for (var i = 0; i < ekip.length; i++) ekip[i].getStates().add(ZAFER, 1);
}

function cubuk(npc, ekip, kalkan, ofke)
{
    var oran = npc.getHp() / npc.getMaxHp(), dolu = Math.ceil(oran * 30);
    var s = (ofke ? "§4§l" : "§c") + AD + " " + (kalkan ? "§b" : "§c");

    for (var i = 0; i < 30; i++) s += (i === dolu ? "§8" : "") + "|";

    s += kalkan ? " §bkalkan: " + kalkan : " §f%" + Math.ceil(oran * 100);

    for (var j = 0; j < ekip.length; j++) ekip[j].sendActionBar(s);
}

function arenadakiler(c)
{
    var hepsi = c.getServer().getAllPlayers(), sonuc = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), mod = p.getGameMode();

        if (mod === 1 || mod === 3 || p.getHp() <= 0) continue;     // yaratıcı ve izleyici sayılmaz
        if (p.getDimension() === c.getWorld().getDimensionId() && uzaklik(p.getPosition(), ARENA) <= ARENA.r) sonuc.push(p);
    }

    return sonuc;
}

function halka(c, tur, n, r)
{
    var adet = Math.ceil(r * 8);

    for (var i = 0; i < adet; i++)
    {
        var a = Math.PI * 2 * i / adet;

        c.getWorld().spawnParticles(mappet.getParticleType(tur), true, n.x + Math.cos(a) * r, n.y + 0.2, n.z + Math.sin(a) * r, 1, 0, 0, 0, 0);
    }
}

function herkese(ekip, metin)
{
    for (var i = 0; i < ekip.length; i++) ekip[i].send(metin);
}

function uzaklik(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
