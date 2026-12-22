/*
 * teslim-olan-npc.js
 * Canı azalınca silahını bırakan NPC. Kararı oyuncu verir: bağışla, konuştur ya da öldür.
 *
 * Bağlama (NPC'nin tetikleyicileri):
 *   NPC hasar alma tetikleyicisi -> fonksiyon "hasar"
 *   NPC etkileşim tetikleyicisi  -> fonksiyon "tikla"
 * Bağışlanan NPC remove() ile kaldırılır: panelde "Yeniden doğma" açık olsa da geri gelmez.
 */

var AD = "Eşkıya";
var ESIK = 0.25;                       // canın dörtte biri kalınca
var SIR = "Reisin sandığı değirmenin altında, üçüncü basamağın arkasında.";

function hasar(c)
{
    var npc = c.getSubject();

    if (!npc || !npc.isNPC() || npc.getHp() <= 0) return;

    var veri = npc.getEntityData();

    if (veri.getInt("teslim") === 1 || npc.getHp() > npc.getMaxHp() * ESIK) return;

    veri.setInt("teslim", 1);
    npc.setTarget(null);
    npc.setInvincible(true);
    npc.setAIEnabled(false);

    var yer = npc.getPosition();
    var yakin = c.getWorld().getEntities(yer.x, yer.y, yer.z, 20);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (yakin.get(i).isPlayer()) yakin.get(i).send("§6[" + AD + "] §fDur! Teslim oluyorum, vurma! §8(sağ tıkla)");
    }
}

function tikla(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p || npc.getEntityData().getInt("teslim") !== 1) return;

    mappet.set("teslim." + p.getName(), String(npc.getUniqueId()));

    var ui = mappet.createUI(c, "handler").background();

    ui.label("§6" + AD + " dizlerinin üstünde, merhamet bekliyor.")
        .rx(0.5, -110).ry(0.5, -50).wh(220, 16).labelAnchor(0.5, 0.5);
    ui.button("Bağışla, gitsin").id("bagisla").rx(0.5, -90).ry(0.5, -24).wh(180, 20);
    ui.button("Konuştur").id("konustur").rx(0.5, -90).ry(0.5, 0).wh(180, 20);
    ui.button("Öldür").id("oldur").rx(0.5, -90).ry(0.5, 24).wh(180, 20).background(0x8b1a1a);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var secim = String(ctx.getLast() || "");

    if (secim !== "bagisla" && secim !== "konustur" && secim !== "oldur") return;

    var kimlik = String(mappet.get("teslim." + p.getName()) || "");
    var npc = kimlik ? c.getServer().getEntity(kimlik) : null;

    p.closeUI();

    if (!npc || npc.getEntityData().getInt("teslim") !== 1)
    {
        p.send("§7Eşkıya çoktan gitmiş.");       // başka bir oyuncu karar vermiş olabilir
        return;
    }

    npc.getEntityData().setInt("teslim", 2);        // karar verildi: ikinci tıklama ve ikinci oyuncu etkisiz

    var st = p.getStates();

    if (secim === "oldur")
    {
        st.add("vicdan", -10);
        npc.setInvincible(false);
        npc.setAIEnabled(true);                     // yeniden doğarsa donuk doğmasın
        npc.kill();
        return;
    }

    st.add("vicdan", secim === "bagisla" ? 10 : 2);
    p.send("§6[" + AD + "] §f" + (secim === "bagisla" ? "Bunu unutmayacağım, sağ ol!" : SIR));

    if (secim === "konustur") st.setNumber("sandik_yeri_biliniyor", 1);

    kaybol(c, npc);
}

function kaybol(c, npc)
{
    var y = npc.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, y.x, y.y + 1, y.z, 30, 0.3, 0.6, 0.3, 0.05);
    c.getWorld().playSound("minecraft:entity.endermen.teleport", y.x, y.y, y.z, 0.6, 1.4);
    npc.remove();
}
