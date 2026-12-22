// SES TAHTASI - Ses adlarını arar, seviye ve perdeyle dener, kod satırını sohbete yazar.
// Kurulum: main fonksiyonunu bir tuşa bağla. Script yazarken doğru sesi bulmak içindir.

var SESLER = [
    "block.note.harp", "block.note.pling", "block.note.bass", "block.note.hat", "block.note.chime",
    "block.anvil.land", "block.glass.break", "block.end_portal.spawn", "block.portal.travel",
    "block.portal.trigger", "block.enchantment_table.use", "block.fire.extinguish", "block.chest.open",
    "entity.player.levelup", "entity.experience_orb.pickup", "entity.item.pickup", "entity.item.break",
    "entity.generic.explode", "entity.lightning.thunder", "entity.firework.launch", "entity.firework.blast",
    "entity.endermen.teleport", "entity.enderdragon.growl", "entity.wither.spawn", "entity.blaze.shoot",
    "entity.villager.yes", "entity.villager.no", "entity.arrow.hit_player", "ui.button.click",
    "ui.toast.challenge_complete"
];
var W = 300, H = 196;

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function suz(arama)
{
    var q = String(arama).toLowerCase().trim();
    var s = SESLER.filter(function (ad) { return q === "" || ad.indexOf(q) >= 0; });

    return s.length > 0 ? s : ["(yok)"];
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);

    g.rect(0, 0, W, H, 0xf0171b24);
    g.rect(0, 0, W, 2, 0xffa56bff);
    g.text("§lSES TAHTASI", 12, 9, 0xffffffff);

    yer(ui.textbox("", 24).id("ara").updateDelay(200), 12, 24, 176, 18).tooltip("Ara: note, explode...");
    yer(ui.stringList(suz(""), 0).id("liste").background(0xff10141c), 12, 46, 176, 140);
    yer(ui.label("Ses seviyesi").color(0xaab2c4), 198, 26, 90, 10);
    yer(ui.trackpad(1).id("seviye").limit(0.1, 4, false).increment(0.1), 198, 38, 90, 18);
    yer(ui.label("Perde (0.5 - 2)").color(0xaab2c4), 198, 62, 90, 10);
    yer(ui.trackpad(1).id("perde").limit(0.5, 2, false).increment(0.1), 198, 74, 90, 18);
    yer(ui.button("Çal").id("cal").background(0x2e7d32), 198, 102, 90, 22);
    yer(ui.button("Sustur").id("sustur").background(0x8e2c2c), 198, 128, 90, 18);
    yer(ui.button("Kodu yaz").id("kod").background(0x2f6fde), 198, 150, 90, 18);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || ""), data = ctx.getData();

    if (son === "ara")
    {
        var bulunan = suz(data.getString("ara"));

        ctx.get("liste").setValues(bulunan).selected(0);
        data.setString("liste", bulunan[0]);         // "Çal" yeni ilk satırı görsün
        return;
    }

    if (son === "sustur") { p.stopAllSounds(); return; }

    var ad = String(data.getString("liste"));

    if (ad.charAt(0) === "(") return;

    var seviye = Math.round(data.getDouble("seviye") * 100) / 100;
    var perde = Math.round(data.getDouble("perde") * 100) / 100;

    // Listeden seçmek de çalar: sesleri hızlıca gezmek için
    if (son === "cal" || son === "liste") p.playStaticSound("minecraft:" + ad, seviye, perde);
    else if (son === "kod") p.send("§fp.playStaticSound(\"minecraft:" + ad + "\", " + seviye + ", " + perde + ");");
}
