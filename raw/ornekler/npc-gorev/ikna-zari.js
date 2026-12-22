/*
 * ikna-zari.js
 * Masaüstü rol oyunlarındaki gibi zarlı ikna: 20'lik zar + yetenek, zorluğu geçerse NPC razı olur.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "ikna-zari", fonksiyon "main"
 */

var AD = "Zindancı";
var ANAHTAR = "zindan_izni";              // başarınca 1 olan state
var BEKLEME_DK = 10;                      // başarısız denemeden sonra

// yetenek: oyuncunun state'i, her puanı zara +1 ekler
var YOLLAR = {
    ikna:   { yazi: "İkna et",         zorluk: 14, yetenek: "karizma", olur: "Haklısın galiba... Geç hadi.", olmaz: "Bu masalı başkasına anlat." },
    tehdit: { yazi: "Gözünü korkut",   zorluk: 16, yetenek: "guc",     olur: "T-tamam! Anahtar burada!",     olmaz: "Güldürme beni." },
    rusvet: { yazi: "Rüşvet ver",      zorluk: 7,  yetenek: "karizma", olur: "Ben bir şey görmedim.",        olmaz: "Parayı aldım ama fikrim değişmedi.",
              bedel: { id: "minecraft:gold_ingot", ad: "altın", adet: 3 } }
};

function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var st = p.getStates();

    if (st.getNumber(ANAHTAR) === 1) { soyle(p, "Geçebilirsin dedim ya, oyalanma."); return; }

    var kalan = Math.ceil((st.getNumber("ikna_bekle." + ANAHTAR) - Date.now()) / 60000);

    if (kalan > 0) { soyle(p, "Seninle konuşacak bir şeyim kalmadı. §8(" + kalan + " dk)"); return; }

    mappet.set("ikna." + p.getName(), String(npc.getUniqueId()));

    var ui = mappet.createUI(c, "handler").background();
    var satir = 0;

    ui.label("§6" + AD + " yolunu kesiyor.").rx(0.5, -110).ry(0.5, -62).wh(220, 14).labelAnchor(0.5, 0.5);

    for (var kimlik in YOLLAR)
    {
        var yol = YOLLAR[kimlik];
        var yazi = yol.yazi + " (%" + sans(yol, p) + ")";

        if (yol.bedel) yazi += " - " + yol.bedel.adet + " " + yol.bedel.ad;

        ui.button(yazi).id(kimlik).rx(0.5, -110).ry(0.5, -40 + satir * 24).wh(220, 20)
            .enabled(!yol.bedel || say(p, yol.bedel.id) >= yol.bedel.adet);
        satir++;
    }

    p.openUI(ui, true);
}

function bonus(yol, p)
{
    return Math.floor(p.getStates().getNumber(yol.yetenek));
}

// 1 her zaman kaybeder, 20 her zaman kazanır: şans %5 ile %95 arasındadır
function sans(yol, p)
{
    return Math.max(1, Math.min(19, 21 - yol.zorluk + bonus(yol, p))) * 5;
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var kimlik = String(ctx.getLast() || "");
    var yol = YOLLAR.hasOwnProperty(kimlik) ? YOLLAR[kimlik] : null;
    var st = p.getStates();

    if (!yol || st.getNumber(ANAHTAR) === 1 || st.getNumber("ikna_bekle." + ANAHTAR) > Date.now()) return;

    p.closeUI();

    if (yol.bedel && !al(p, yol.bedel.id, yol.bedel.adet)) return;

    var zar = 1 + Math.floor(Math.random() * 20);
    var ek = bonus(yol, p);
    var oldu = zar === 20 || (zar !== 1 && zar + ek >= yol.zorluk);

    p.send("§7Zar: §f" + zar + (ek ? " §7+ " + ek + " = §f" + (zar + ek) : "") + " §7/ gereken " + yol.zorluk +
        (oldu ? " §a(başarılı)" : " §c(başarısız)"));
    soyle(p, oldu ? yol.olur : yol.olmaz);
    p.playStaticSound(oldu ? "minecraft:entity.player.levelup" : "minecraft:entity.villager.no", 0.7, 1);

    if (oldu)
    {
        st.setNumber(ANAHTAR, 1);
        st.add(yol.yetenek, 1);                             // başaran yetenek gelişir
        return;
    }

    st.setNumber("ikna_bekle." + ANAHTAR, Date.now() + BEKLEME_DK * 60000);

    if (zar === 1) kizdir(c, p);
}

// Zar 1 gelirse NPC saldırır
function kizdir(c, p)
{
    var kimlik = String(mappet.get("ikna." + p.getName()) || "");
    var npc = kimlik ? c.getServer().getEntity(kimlik) : null;

    if (!npc) return;

    soyle(p, "§cBu kadarı fazla! Muhafızlar!");
    npc.setTarget(p);
}

function soyle(p, metin)
{
    p.send("§6[" + AD + "] §f" + metin);
}

function say(p, id)
{
    var env = p.getInventory(), toplam = 0;

    for (var i = 0; i < env.size(); i++)
    {
        var y = env.getStack(i);

        if (!y.isEmpty() && String(y.getItem().getId()) === id) toplam += y.getCount();
    }

    return toplam;
}

function al(p, id, adet)
{
    if (say(p, id) < adet) return false;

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

    return true;
}
