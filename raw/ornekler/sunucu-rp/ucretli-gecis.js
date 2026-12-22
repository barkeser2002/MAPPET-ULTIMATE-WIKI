// ucretli-gecis.js: ücret ödeyince bariyeri birkaç saniye açan gişe
// Tetikleyici: tetikleyici bloğun sağ tık (right click) alanı -> main

var PARA = "rp_para";
var UCRET = 20;
var ACIK_TICK = 100;               // bariyer kaç tick açık kalsın

// Bariyer blokları: iki köşe, tetikleyici bloğa göre kayma
var BAS = [1, 0, 2], SON = [1, 1, 4];
var BLOK = "minecraft:iron_bars";

// Ücretsiz geçen meslekler (rp_meslek state'i)
var MUAF = ["polis", "doktor"];

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var x = Number(c.getValue("x")), y = Number(c.getValue("y")), z = Number(c.getValue("z"));
    var anahtar = "gise." + x + "," + y + "," + z, st = p.getStates();

    if (Number(mappet.get(anahtar) || 0) > Date.now()) { p.sendActionBar("§aGeçiş zaten açık."); return; }

    var muaf = MUAF.indexOf(String(st.getString("rp_meslek"))) >= 0;

    if (!muaf && st.getNumber(PARA) < UCRET) { p.send("§cGeçiş ücreti " + UCRET + " TL."); return; }
    if (!muaf) st.setNumber(PARA, st.getNumber(PARA) - UCRET);

    p.sendActionBar(muaf ? "§aGörevli geçişi" : "§a-" + UCRET + " TL §7iyi yolculuklar");

    var bitis = Date.now() + ACIK_TICK * 50;

    mappet.set(anahtar, bitis);
    bariyer(c.getWorld(), x, y, z, "minecraft:air");

    c.scheduleScript(ACIK_TICK, function (e)
    {
        // Arada biri daha ödediyse (sunucu yavaşladıysa olur) bariyeri onun çağrısı kapatır
        if (Number(mappet.get(anahtar)) === bitis) bariyer(e.getWorld(), x, y, z, BLOK);
    });
}

function bariyer(w, x, y, z, blok)
{
    w.fill(mappet.createBlockState(blok, 0), x + BAS[0], y + BAS[1], z + BAS[2], x + SON[0], y + SON[1], z + SON[2]);
    w.playSound("minecraft:block.piston.extend", x, y, z, 0.6, 1);
}
