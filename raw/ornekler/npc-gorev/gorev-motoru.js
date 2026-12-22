/*
 * gorev-motoru.js
 * Panelde görev dosyası açmadan, bütün görevleri tek bir tablodan yürüten görev sistemi.
 *
 * Bağlama:
 *   Görev veren ve konuşulan NPC'lerin NPC etkileşim tetikleyicisi -> fonksiyon "npc"
 *   Genel tetikleyiciler > Varlık: öldü                            -> fonksiyon "olum"
 *   Genel tetikleyiciler > Sunucu: tik                             -> fonksiyon "tik", Sıklık 20
 *   Genel tetikleyiciler > Oyuncu: sohbet mesajı                   -> fonksiyon "sohbet" (.gorev günlüğü açar)
 */

// veren / alan: NPC panel kimliği. onkosul: önce bitmesi gereken görevler.
// Hedef türleri: oldur (varlik), topla (esya, teslimde alınır), konus (npc, soz), git (x, y, z, r, isteğe bağlı boyut)
var GOREVLER = {
    kayip_koyun: {
        ad: "Kayıp Koyun", veren: "coban", alan: "coban",
        teklif: "Koyunlarımdan biri gece kaçtı. Tepedeki pınara bakıp bana haber verir misin?",
        bitis: "Demek pınardaymış... Kurt izleri de mi vardı?",
        hedefler: [{ tur: "git", x: 210, y: 78, z: -60, r: 8, yazi: "Tepedeki pınara bak" }],
        odul: { xp: 20 }
    },
    kurt_izi: {
        ad: "Kurt İzi", veren: "coban", alan: "koruyucu", onkosul: ["kayip_koyun"],
        teklif: "Kurtları azalt, kanıt olarak kemik getir. Sonra koruyucuya anlat olanları.",
        bitis: "Çoban haklıymış. Bunları iyi bilirim, sürü büyümüş.",
        hedefler: [
            { tur: "oldur", varlik: "minecraft:wolf", adet: 4, yazi: "Kurt avla" },
            { tur: "topla", esya: "minecraft:bone", adet: 3, yazi: "Kemik topla" }
        ],
        odul: { xp: 60, esya: [["minecraft:emerald", 3]] }
    },
    eski_dost: {
        ad: "Eski Dost", veren: "koruyucu", alan: "koruyucu", onkosul: ["kurt_izi"],
        teklif: "Kasabadaki demirciye selamımı söyle, bir de ok ucu iste.",
        bitis: "Osman hâlâ sağ demek! Bu yay senin olsun.",
        hedefler: [{ tur: "konus", npc: "demirci", adet: 1, yazi: "Demirciyle konuş", soz: "Koruyucu mu yolladı seni? Al götür şunları." }],
        odul: { xp: 40, esya: [["minecraft:bow", 1], ["minecraft:arrow", 32]] }
    }
};

/* Kayıt: aktif görevler oyuncunun state'inde JSON olarak durur -> { gorevId: [ilerleme, ...] } */

function aktif(p)
{
    var ham = String(p.getStates().getString("motor.aktif"));

    return ham ? JSON.parse(ham) : {};
}

function yaz(p, a) { p.getStates().setString("motor.aktif", JSON.stringify(a)); }
function bitti(p, id) { return p.getStates().getNumber("motor.bitti." + id) === 1; }

function alinabilir(p, id)
{
    var g = GOREVLER[id], kos = g.onkosul || [];

    if (bitti(p, id) || aktif(p)[id]) return false;

    for (var i = 0; i < kos.length; i++) if (!bitti(p, kos[i])) return false;

    return true;
}

function ilerleme(p, h, kayitli)
{
    return h.tur === "topla" ? Math.min(h.adet, esyaSay(p, h.esya)) : kayitli;
}

function tamam(p, id, a)
{
    var h = GOREVLER[id].hedefler;

    for (var i = 0; i < h.length; i++) if (ilerleme(p, h[i], a[id][i] || 0) < (h[i].adet || 1)) return false;

    return true;
}

// Uyan hedefi 1 artırır. uyar(h): bu olay bu hedefi ilgilendiriyor mu?
function artir(p, uyar)
{
    var a = aktif(p), degisti = null;

    for (var id in a)
    {
        if (!GOREVLER[id]) continue;                        // görev tablodan silinmiş

        var h = GOREVLER[id].hedefler;

        for (var i = 0; i < h.length; i++)
        {
            if ((a[id][i] || 0) >= (h[i].adet || 1) || !uyar(h[i])) continue;

            a[id][i] = (a[id][i] || 0) + 1;
            degisti = h[i];
            p.sendActionBar("§e" + h[i].yazi + " §f" + a[id][i] + "/" + (h[i].adet || 1));

            if (tamam(p, id, a)) p.send("§a✔ " + GOREVLER[id].ad + ": hedefler tamam, teslim edebilirsin.");
        }
    }

    if (degisti) yaz(p, a);

    return degisti;
}

/* Tetikleyiciler */

function olum(c)
{
    var olen = c.getSubject(), vuran = c.getObject();

    if (!olen || !vuran || !vuran.isPlayer()) return;

    var kimlik = String(olen.isNPC() ? olen.getNpcId() : olen.getEntityId());

    artir(vuran, function (h) { return h.tur === "oldur" && h.varlik === kimlik; });
}

function tik(c)
{
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++) konumBak(liste.get(i));
}

function konumBak(p)
{
    var y = p.getPosition();

    artir(p, function (h)
    {
        if (h.tur !== "git" || p.getDimension() !== (h.boyut || 0)) return false;

        var dx = y.x - h.x, dy = y.y - h.y, dz = y.z - h.z;

        return dx * dx + dy * dy + dz * dz <= h.r * h.r;
    });
}

function npc(c)
{
    var n = c.getSubject();
    var p = c.getPlayer();

    if (!n || !n.isNPC() || !p) return;

    var kimlik = String(n.getNpcId());
    var a = aktif(p), id;

    // 1) Teslim
    for (id in a)
    {
        if (GOREVLER[id] && GOREVLER[id].alan === kimlik && tamam(p, id, a)) { teslim(p, id, a); return; }
    }

    // 2) Bu NPC ile konuşma hedefi
    var h = artir(p, function (x) { return x.tur === "konus" && x.npc === kimlik; });

    if (h) { p.send("§6» §f" + h.soz); return; }

    // 3) Yeni görev teklifi
    for (id in GOREVLER)
    {
        if (GOREVLER[id].veren === kimlik && alinabilir(p, id)) { teklifEt(c, p, id); return; }
    }

    p.send("§7Şu an konuşacak bir şey yok.");
}

function teslim(p, id, a)
{
    var g = GOREVLER[id], odul = g.odul || {}, esya = odul.esya || [];

    for (var i = 0; i < g.hedefler.length; i++)
    {
        if (g.hedefler[i].tur === "topla") esyaAl(p, g.hedefler[i].esya, g.hedefler[i].adet);
    }

    delete a[id];
    yaz(p, a);
    p.getStates().setNumber("motor.bitti." + id, 1);

    if (odul.xp) p.addXp(odul.xp);

    for (var j = 0; j < esya.length; j++) p.giveItem(mappet.createItem(esya[j][0], esya[j][1]), true, true);

    p.send("§6» §f" + g.bitis);
    p.sendTitle("§6" + g.ad);
    p.sendSubtitle("§aGörev tamamlandı");
    p.playStaticSound("minecraft:ui.toast.challenge_complete", 0.6, 1.1);
}

/* Arayüz */

function teklifEt(c, p, id)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§6" + GOREVLER[id].ad).rx(0.5, -120).ry(0.5, -56).wh(240, 14).labelAnchor(0.5, 0.5);
    ui.text(GOREVLER[id].teklif).rx(0.5, -110).ry(0.5, -36).wh(220, 44);
    ui.button("Kabul et").id("al_" + id).rx(0.5, -110).ry(0.5, 18).wh(106, 20).background(0x2e7d32);
    ui.button("Sonra").id("kapat").rx(0.5, 4).ry(0.5, 18).wh(106, 20);
    p.openUI(ui, true);
}

function sohbet(c)
{
    if (String(c.getValue("message")).trim() !== ".gorev") return;

    c.cancel();
    gunluk(c, c.getSubject());
}

function gunluk(c, p)
{
    var a = aktif(p), y = 26;
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics();

    g.rx(0.5, -130).ry(0.5, -90).wh(260, 180);
    g.rect(0, 0, 260, 180, 0xe8141a22);
    g.text("§6§lGörev günlüğü", 10, 8, 0xffffff);

    for (var id in a)
    {
        if (!GOREVLER[id] || y > 140) continue;

        g.text("§e" + GOREVLER[id].ad, 10, y, 0xffffff);
        ui.button("Bırak").id("birak_" + id).rx(0.5, 80).ry(0.5, -90 + y - 3).wh(42, 14);
        y += 12;

        var h = GOREVLER[id].hedefler;

        for (var i = 0; i < h.length; i++)
        {
            var n = ilerleme(p, h[i], a[id][i] || 0), top = h[i].adet || 1;

            g.text((n >= top ? "§a✔ " : "§7• ") + h[i].yazi + " " + n + "/" + top, 16, y, 0xffffff);
            y += 11;
        }

        y += 5;
    }

    if (y === 26) g.text("Aktif görevin yok.", 10, 30, 0x888888);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || ""), a = aktif(p), id;

    if (son === "kapat") { p.closeUI(); return; }

    if (son.indexOf("al_") === 0)
    {
        id = son.substring(3);

        if (!GOREVLER.hasOwnProperty(id) || !alinabilir(p, id)) return;

        a[id] = GOREVLER[id].hedefler.map(function () { return 0; });
        yaz(p, a);
        p.closeUI();
        p.send("§e✎ Yeni görev: §f" + GOREVLER[id].ad + " §8(günlük: .gorev)");
    }
    else if (son.indexOf("birak_") === 0 && a[son.substring(6)])
    {
        delete a[son.substring(6)];
        yaz(p, a);
        gunluk(c, p);
    }
}

/* Envanter */

function esyaSay(p, id)
{
    var env = p.getInventory(), toplam = 0;

    for (var i = 0; i < env.size(); i++)
    {
        var y = env.getStack(i);

        if (!y.isEmpty() && String(y.getItem().getId()) === id) toplam += y.getCount();
    }

    return toplam;
}

function esyaAl(p, id, adet)
{
    var env = p.getInventory();

    for (var i = 0; i < env.size() && adet > 0; i++)
    {
        var y = env.getStack(i);

        if (y.isEmpty() || String(y.getItem().getId()) !== id) continue;

        var dus = Math.min(adet, y.getCount());

        if (dus === y.getCount()) env.removeStack(i);
        else y.setCount(y.getCount() - dus);

        adet -= dus;
    }
}
