/*
 * yakindaki-npcler.js
 * Harita yapımcısı için araç: çevredeki NPC'leri listeler; ışınlar, iyileştirir, durumunu değiştirir, siler.
 *
 * Çalıştırma: /mp script exec @s yakindaki-npcler
 */

var YARICAP = 48;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    ac(c, p, "", "");
}

// Çevredeki NPC'ler, yakından uzağa. haric: az önce silinen (bu tikte hâlâ listede görünür)
function topla(c, p, haric)
{
    var y = p.getPosition();
    var hepsi = c.getWorld().getEntities(y.x, y.y, y.z, YARICAP);
    var npcler = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        var v = hepsi.get(i);

        if (v.isNPC() && String(v.getUniqueId()) !== haric) npcler.push({ npc: v, uzak: uzaklik(y, v.getPosition()) });
    }

    return npcler.sort(function (a, b) { return a.uzak - b.uzak; });
}

function satir(no, npc, uzak)
{
    return no + ". " + npc.getNpcId() + " [" + (String(npc.getNpcState()) || "default") + "] " +
        Math.round(npc.getHp()) + "/" + Math.round(npc.getMaxHp()) + " HP, " + Math.round(uzak) + " m";
}

// secili: listede işaretli gelecek NPC'nin kimliği (sıra uzaklığa göre değiştiği için numara yetmez)
function ac(c, p, secili, haric)
{
    var npcler = topla(c, p, haric), satirlar = [], kimlikler = [];

    for (var i = 0; i < npcler.length; i++)
    {
        kimlikler.push(String(npcler[i].npc.getUniqueId()));
        satirlar.push(satir(i + 1, npcler[i].npc, npcler[i].uzak));
    }

    if (satirlar.length === 0) { p.closeUI(); p.send("§7" + YARICAP + " blok içinde Mappet NPC'si yok."); return; }

    mappet.set("npcler." + p.getName(), JSON.stringify(kimlikler));

    var ui = mappet.createUI(c, "handler").background();
    var butonlar = [["git", "Yanına git"], ["getir", "Yanıma getir"], ["iyi", "İyileştir"], ["sil", "Sil"]];

    ui.label("§lYakındaki NPC'ler (" + satirlar.length + ")").rx(0.5, -150).ry(0.5, -100).wh(300, 14).labelAnchor(0.5, 0.5);
    ui.stringList(satirlar, Math.max(0, kimlikler.indexOf(secili))).id("liste").rx(0.5, -150).ry(0.5, -82).wh(300, 110);

    for (var b = 0; b < butonlar.length; b++)
    {
        ui.button(butonlar[b][1]).id(butonlar[b][0]).rx(0.5, -150 + b * 76).ry(0.5, 34).wh(72, 20);
    }

    ui.textbox("default", 40).id("durum").rx(0.5, -150).ry(0.5, 60).wh(148, 20);
    ui.button("Durumu uygula").id("uygula").rx(0.5, 2).ry(0.5, 60).wh(148, 20);
    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var is = String(ctx.getLast() || "");

    if (is === "" || is === "liste" || is === "durum") return;              // liste seçimi ve yazı kutusu

    var veri = ctx.getData();
    var sira = veri.getInt("liste.index");
    var kimlikler = JSON.parse(String(mappet.get("npcler." + p.getName()) || "[]"));
    var npc = kimlikler[sira] ? c.getServer().getEntity(kimlikler[sira]) : null;

    if (!npc) { p.send("§7Bu NPC artık yok, liste yenilendi."); ac(c, p, "", ""); return; }

    var n = npc.getPosition(), y = p.getPosition();

    if (is === "git") { p.closeUI(); p.setPosition(n.x, n.y, n.z); return; }

    if (is === "getir") npc.setPosition(y.x, y.y, y.z);
    if (is === "iyi") npc.setHp(npc.getMaxHp());

    if (is === "uygula")
    {
        var durum = String(veri.getString("durum")).trim();

        npc.setNpcState(durum);                                             // böyle bir durum yoksa "default" durumuna döner
    }

    if (is === "sil")
    {
        var anahtar = "npcsil." + p.getName() + "." + kimlikler[sira];

        if (Date.now() - Number(mappet.get(anahtar) || 0) > 4000)           // yanlış tıklamaya karşı iki aşamalı
        {
            mappet.set(anahtar, Date.now());
            p.send("§e" + npc.getNpcId() + " silinecek. Emin isen 4 saniye içinde bir daha bas.");
            return;
        }

        npc.remove();
        ac(c, p, "", kimlikler[sira]);
        return;
    }

    ac(c, p, kimlikler[sira], "");
}

function uzaklik(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
