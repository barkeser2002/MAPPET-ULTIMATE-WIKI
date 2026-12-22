/*
 * dedektif-gorevi.js
 * İz ve tanık toplanan, sonunda bir şüphelinin suçlandığı soruşturma görevi.
 *
 * Bağlama:
 *   Genel tetikleyiciler > Blok: oyuncu etkileşime girdi     -> fonksiyon "iz"
 *   Tanık NPC'lerin NPC etkileşim tetikleyicisi              -> fonksiyon "tanik"
 *   Komiser NPC'sinin NPC etkileşim tetikleyicisi            -> fonksiyon "defter"
 */

var OLAY = "degirmen";                                  // state öneki, her olay için farklı olmalı
var BASLIK = "Değirmendeki Yangın";
var GEREKEN = 3;                                        // suçlama için gereken en az ipucu
var CEZA_DK = 15;                                       // yanlış suçlamadan sonra

// blok: sağ tıklanınca bulunur. npc: panel kimliği bu olan NPC söyler.
var IPUCLARI = {
    gaz:    { ad: "Boş gaz yağı şişesi", blok: { x: 82, y: 66, z: -214 }, not: "Üstünde hanın mührü var." },
    ayak:   { ad: "Islak ayak izi",      blok: { x: 90, y: 64, z: -220 }, not: "Dereye doğru gidiyor, sağ ayak sürüklenmiş." },
    borc:   { ad: "Yırtık borç senedi",  blok: { x: 120, y: 65, z: 78 },  not: "Değirmencinin tüccara borcu varmış." },
    cocuk:  { ad: "Çocuğun gördüğü",     npc: "koylu_cocuk", not: "\"Topallayan bir adam dereye bir şey attı.\"" },
    hanci:  { ad: "Hancının sözü",       npc: "hanci", not: "\"O gece tüccar bir şişe gaz yağı aldı benden.\"" }
};

var SUPHELILER = { degirmenci: "Değirmenci Hasan", tuccar: "Tüccar Behzat", hanci: "Hancı Rıza" };
var SUCLU = "tuccar";

function iz(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getStates().getNumber(OLAY + ".acik") !== 1) return;

    for (var id in IPUCLARI)
    {
        var b = IPUCLARI[id].blok;

        if (b && c.getValue("x") === b.x && c.getValue("y") === b.y && c.getValue("z") === b.z) bul(p, id);
    }
}

function tanik(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var acik = p.getStates().getNumber(OLAY + ".acik") === 1;

    for (var id in IPUCLARI)
    {
        if (IPUCLARI[id].npc !== String(npc.getNpcId())) continue;

        p.send("§7" + (acik ? IPUCLARI[id].not : "\"Yangın mı? Komiserle konuş, ben karışmam.\""));

        if (acik) bul(p, id);
    }
}

function bul(p, id)
{
    var st = p.getStates();

    if (st.has(OLAY + ".iz." + id)) return;                 // iki el için iki kez gelen tıklama da burada durur

    st.setNumber(OLAY + ".iz." + id, 1);
    p.send("§e✎ Deftere yazıldı: §f" + IPUCLARI[id].ad + " §8(" + kacTane(st) + "/" + sayisi(IPUCLARI) + ")");
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1);
}

function defter(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var st = p.getStates();
    var durum = st.getNumber(OLAY + ".acik");

    if (durum === 2) { p.send("§9[Komiser] §fSuçlu parmaklıklar ardında, eline sağlık."); return; }

    if (durum === 0)
    {
        st.setNumber(OLAY + ".acik", 1);
        p.send("§9[Komiser] §fDeğirmen dün gece yandı. Çevreye bak, tanıklarla konuş, sonra bana gel.");
        return;
    }

    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics();

    g.rx(0.5, -150).ry(0.5, -100).wh(300, 200);
    g.rect(0, 0, 300, 200, 0xf0261d14);
    g.text("§6" + BASLIK, 10, 8, 0xffffff);

    var y = 26;

    for (var id in IPUCLARI)
    {
        var bulundu = st.has(OLAY + ".iz." + id);

        g.text(bulundu ? "§e• " + IPUCLARI[id].ad : "§8• ???", 10, y, 0xffffff);

        if (bulundu) g.text("§7  " + IPUCLARI[id].not, 10, y + 10, 0xffffff);

        y += 22;
    }

    var yeter = kacTane(st) >= GEREKEN;
    var x = -145;

    ui.label(yeter ? "Kimi suçluyorsun?" : "Suçlama için en az " + GEREKEN + " ipucu gerek.")
        .rx(0.5, -140).ry(0.5, 46).wh(280, 12);

    for (var s in SUPHELILER)
    {
        ui.button(SUPHELILER[s]).id("suc_" + s).rx(0.5, x).ry(0.5, 66).wh(94, 20).enabled(yeter);
        x += 98;
    }

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");
    var kim = son.substring(4);
    var st = p.getStates();

    if (son.indexOf("suc_") !== 0 || !SUPHELILER.hasOwnProperty(kim)) return;
    if (st.getNumber(OLAY + ".acik") !== 1 || kacTane(st) < GEREKEN) return;

    p.closeUI();

    var kalan = Math.ceil((st.getNumber(OLAY + ".ceza") - Date.now()) / 60000);

    if (kalan > 0) { p.send("§9[Komiser] §fÖnce kanıtlarını gözden geçir. §8(" + kalan + " dk)"); return; }

    if (kim !== SUCLU)
    {
        st.setNumber(OLAY + ".ceza", Date.now() + CEZA_DK * 60000);
        p.send("§9[Komiser] §f" + SUPHELILER[kim] + " o gece başka yerdeydi. Masum birini suçladın!");
        p.playStaticSound("minecraft:entity.villager.no", 1, 0.7);
        return;
    }

    st.setNumber(OLAY + ".acik", 2);
    p.addXp(150);
    p.sendTitle("§6Olay çözüldü");
    p.sendSubtitle("§7Suçlu: " + SUPHELILER[SUCLU]);
    p.playStaticSound("minecraft:ui.toast.challenge_complete", 0.8, 1);
}

function kacTane(st)
{
    var n = 0;

    for (var id in IPUCLARI) if (st.has(OLAY + ".iz." + id)) n++;

    return n;
}

function sayisi(o)
{
    var n = 0;

    for (var k in o) n++;

    return n;
}
