// sifreli-kapi.js: tuş takımı ekranı; doğru şifrede demir kapı birkaç saniye açılır
// Tetikleyici: tetikleyici bloğun sağ tık (right click) alanı -> main

// Anahtar: tetikleyici bloğun koordinatı. kapi: demir kapının ALT yarısı
var KAPILAR = {
    "100,64,200": { sifre: "4721", kapi: [102, 64, 200] },
    "110,64,200": { sifre: "9035", kapi: [112, 64, 200] }
};

var ACIK_TICK = 80;
var DENEME = 3, KILIT_MS = 60000;  // üç yanlıştan sonra bir dakika bekleme

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var anahtar = Number(c.getValue("x")) + "," + Number(c.getValue("y")) + "," + Number(c.getValue("z"));

    if (!KAPILAR[anahtar]) { p.send("§7Bu tuş takımı bağlı değil: " + anahtar); return; }

    mappet.set("sifre." + p.getUniqueId(), anahtar + "|");     // hangi kapı | girilen rakamlar
    ekranAc(c, p, "§7Şifreyi gir");
}

function ekranAc(c, p, not)
{
    var ui = mappet.createUI(c, "handler").background(), tuslar = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "OK"];

    ui.label(not).id("not").rx(0.5, -50).ry(0.5, -84).wh(100, 14);
    ui.label("§f----").id("ekran").background(0xaa000000).rx(0.5, -50).ry(0.5, -66).wh(100, 18).labelAnchor(0.5, 0.5);

    for (var i = 0; i < tuslar.length; i++)
    {
        ui.button(tuslar[i]).id("t_" + tuslar[i]).rx(0.5, -50 + (i % 3) * 34).ry(0.5, -42 + Math.floor(i / 3) * 24).wh(32, 20);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var tus = String(ctx.getLast() || "").replace("t_", ""), kayit = String(mappet.get("sifre." + p.getUniqueId()) || "").split("|");

    if (!KAPILAR[kayit[0]] || !/^(\d|C|OK)$/.test(tus)) return;

    var girilen = kayit[1];

    if (tus === "OK") { dene(c, p, ctx, kayit[0], girilen); return; }

    girilen = tus === "C" ? "" : (girilen + tus).slice(0, 8);
    mappet.set("sifre." + p.getUniqueId(), kayit[0] + "|" + girilen);
    ctx.get("ekran").label("§f" + (girilen.replace(/./g, "*") || "----"));      // ekranda rakam yerine yıldız
    p.playStaticSound("minecraft:ui.button.click", 0.4, 1.4);
}

function dene(c, p, ctx, anahtar, girilen)
{
    var st = p.getStates(), kalan = st.getNumber("rp_sifre_kilit") - Date.now();

    if (kalan > 0) { ctx.get("not").label("§c" + Math.ceil(kalan / 1000) + " sn bekle"); return; }

    if (girilen === KAPILAR[anahtar].sifre)
    {
        st.reset("rp_sifre_yanlis");
        mappet.set("sifre." + p.getUniqueId(), "");
        p.closeUI();
        kapi(c, KAPILAR[anahtar].kapi);
        return;
    }

    st.add("rp_sifre_yanlis", 1);

    if (st.getNumber("rp_sifre_yanlis") >= DENEME)
    {
        st.reset("rp_sifre_yanlis");
        st.setNumber("rp_sifre_kilit", Date.now() + KILIT_MS);
        mappet.getLogger().warning("sifreli-kapi: " + p.getName() + " " + anahtar + " kapisinda " + DENEME + " kez yanildi");
    }

    mappet.set("sifre." + p.getUniqueId(), anahtar + "|");
    ctx.get("ekran").label("§f----");
    ctx.get("not").label("§cYanlış şifre");
    p.playStaticSound("minecraft:entity.villager.no", 0.6, 1);
}

// Demir kapının alt yarısında 4 biti açık demektir
function kapi(c, k)
{
    var anahtar = "kapi." + k.join(","), sira = Number(mappet.get(anahtar) || 0) + 1;

    mappet.set(anahtar, sira);
    durum(c.getWorld(), k, true);

    c.scheduleScript(ACIK_TICK, function (e)
    {
        // Kapı bu arada yeniden açıldıysa onu son açılışın çağrısı kapatır
        if (Number(mappet.get(anahtar)) === sira) durum(e.getWorld(), k, false);
    });
}

function durum(w, k, acik)
{
    var b = w.getBlock(k[0], k[1], k[2]);

    if (b === null || String(b.getBlockId()) !== "minecraft:iron_door") return;
    if ((b.getMeta() & 8) === 8) { durum(w, [k[0], k[1] - 1, k[2]], acik); return; }      // üst yarı yazılmışsa bir aşağısı

    var meta = acik ? (b.getMeta() | 4) : (b.getMeta() & 11);

    w.setBlock(mappet.createBlockState("minecraft:iron_door", meta), k[0], k[1], k[2]);
    w.playSound(acik ? "minecraft:block.iron_door.open" : "minecraft:block.iron_door.close", k[0], k[1], k[2], 1, 1);
}
