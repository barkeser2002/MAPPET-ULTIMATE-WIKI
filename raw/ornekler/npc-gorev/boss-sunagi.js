/*
 * boss-sunagi.js
 * Elinde anahtar eşyayla sunağa sağ tıklayan oyuncu geri sayımla boss çağırır.
 *
 * Bağlama:
 *   Genel tetikleyiciler > Blok: oyuncu etkileşime girdi -> fonksiyon "sunak"
 *   Boss NPC'sinin NPC ölüm tetikleyicisi                -> fonksiyon "bossOldu"
 */

var SUNAK = { x: 500, y: 41, z: 480 };
var DOGUS = { x: 500.5, y: 41, z: 500.5 };
var BOSS = "kul_lordu";                 // panel kimliği
var BOSS_ADI = "Kül Lordu";
var ANAHTAR = { id: "minecraft:nether_star", adet: 1, ad: "Nether Yıldızı" };
var BEKLEME_DK = 30;                    // boss ölünce sunağın soğuma süresi
var SAYIM_SN = 5;

function sunak(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || String(c.getValue("hand")) === "off") return;
    if (c.getValue("x") !== SUNAK.x || c.getValue("y") !== SUNAK.y || c.getValue("z") !== SUNAK.z) return;

    c.cancel();                                             // sunak bloğunun kendi işi (ör. sandık) açılmasın

    var st = c.getServer().getStates();
    var kalan = st.getNumber("sunak.hazir") - Date.now();
    var kimlik = String(st.getString("sunak.boss"));

    if (mappet.get("sunak.sayim") === true) return;
    if (kimlik && c.getServer().getEntity(kimlik)) { p.sendActionBar("§c" + BOSS_ADI + " zaten uyanık!"); return; }
    if (kalan > 0) { p.sendActionBar("§7Sunak soğuyor: " + sure(kalan)); return; }

    var el = p.getMainItem();

    if (!el || el.isEmpty() || String(el.getItem().getId()) !== ANAHTAR.id || el.getCount() < ANAHTAR.adet)
    {
        p.sendActionBar("§7Sunak " + ANAHTAR.adet + " " + ANAHTAR.ad + " istiyor.");
        return;
    }

    if (el.getCount() === ANAHTAR.adet) p.setMainItem(mappet.createItem("minecraft:air"));
    else { el.setCount(el.getCount() - ANAHTAR.adet); p.setMainItem(el); }

    mappet.set("sunak.sayim", true);
    mappet.set("sunak.kalan", SAYIM_SN);
    c.send("§4✹ §c" + p.getName() + " sunağı yaktı. " + BOSS_ADI + " uyanıyor!");
    sayim(c);
}

function sayim(c)
{
    var kalan = Number(mappet.get("sunak.kalan"));
    var dunya = c.getWorld();
    var x = DOGUS.x, y = DOGUS.y, z = DOGUS.z;

    if (kalan <= 0) { dogur(c); return; }

    dunya.playSound("minecraft:block.note.basedrum", x, y, z, 3, 0.5 + (SAYIM_SN - kalan) * 0.1);
    dunya.spawnParticles(mappet.getParticleType("flame"), true, x, y + 1, z, 60, 0.5 * kalan, 1, 0.5 * kalan, 0.02);
    mappet.set("sunak.kalan", kalan - 1);
    c.scheduleScript("sayim", 20);
}

function dogur(c)
{
    mappet.set("sunak.sayim", false);
    c.executeCommand("summon minecraft:lightning_bolt " + DOGUS.x + " " + DOGUS.y + " " + DOGUS.z);

    var boss = c.getWorld().spawnNpc(BOSS, DOGUS.x, DOGUS.y, DOGUS.z);

    if (!boss)
    {
        c.send("§cPanelde \"" + BOSS + "\" adında bir NPC yok.");
        return;
    }

    c.getServer().getStates().setString("sunak.boss", boss.getUniqueId());
}

function bossOldu(c)
{
    var st = c.getServer().getStates();

    st.setString("sunak.boss", "");
    st.setNumber("sunak.hazir", Date.now() + BEKLEME_DK * 60000);
    c.send("§6✹ " + BOSS_ADI + " yenildi. Sunak " + BEKLEME_DK + " dakika sonra yeniden yakılabilir.");
}

function sure(ms)
{
    var sn = Math.ceil(ms / 1000);

    return Math.floor(sn / 60) + " dk " + (sn % 60) + " sn";
}
