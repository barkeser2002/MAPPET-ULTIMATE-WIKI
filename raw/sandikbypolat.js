/**
 * sandik.js — Mappet 1.12.2 (Nashorn / ES5)
 *
 * Sandık, oyuncunun BAKTIĞI bloğun üstüne gökten düşer.
 * İçeriği ICERIK dizisinde yazan her şeydir — rastgelelik yok.
 * Mesaj/ses sadece iniş noktasına 30 blok yakındaki oyunculara gider.
 *
 * Kullanım:
 *   /mp script exec @p sandik
 *   /mp script exec @p sandik {x:200,y:70,z:-50}
 *   /mp script exec @p sandik iptal
 */

var AYAR = {
    yukseklik: 40,          // kaç blok yukarıdan düşecek
    bakisMesafesi: 48,      // en fazla kaç blok ileriye bakabilir
    efektSuresi: 100,       // iniş sonrası ışık sütunu (tick)
    etiket: "mp_sandik",
    havaiFisek: true,
    mesafe: 30,             // mesaj/ses yarıçapı (blok)
    herkeseBildir: false
};

var SECIM = "@e[tag=" + AYAR.etiket + "]";

/* ================================================================== */
/* SANDIĞIN İÇERİĞİ — BURAYI DÜZENLE                                  */
/* ================================================================== */
/*
 *  ["item_id", adet]                → düz item
 *  ["item_id", adet, "nbt"]         → büyülü / isimli item
 *  ['{tam item NBT}', adet]         → hazır NBT (başında { olacak)
 *
 *  Yazdığın sıra = sandıktaki slot sırası (0, 1, 2, ...)
 *  En fazla 27 satır.
 */

var ICERIK = [
    ["pearlstudios:baron_block", 64],
    ["minecraft:diamond", 8],
    ["minecraft:diamond_sword", 1, '{ench:[{id:16s,lvl:5s}],display:{Name:"Source Blade"}}']
];

// Hazır sandık NBT'si kullanmak istersen bunu doldur (ICERIK'i ezer). Yoksa null.
var SANDIK_NBT = null;

/* ------------------------------------------------------------------ */
/* HEDEF                                                              */
/* ------------------------------------------------------------------ */

function hedefBul(player)
{
    var ray = player.rayTraceBlock(AYAR.bakisMesafesi);

    if (ray !== null && ray !== undefined && ray.isBlock())
    {
        var b = ray.getBlock();

        return { x: b.x + 0.5, y: b.y + 1, z: b.z + 0.5 };
    }

    var look = player.getLook();
    var p = player.getPosition();

    return {
        x: p.x + look.x * 6,
        y: p.y,
        z: p.z + look.z * 6
    };
}

/* ------------------------------------------------------------------ */
/* Yakındakilere mesaj / ses                                          */
/* ------------------------------------------------------------------ */

function yakinlara(c, x, y, z, mesaj, ses, sesYuksekligi)
{
    var oyuncular = c.getServer().getAllPlayers();
    var sinir = AYAR.mesafe * AYAR.mesafe;

    for each (var p in oyuncular)
    {
        var pos = p.getPosition();
        var dx = pos.x - x;
        var dy = pos.y - y;
        var dz = pos.z - z;

        if (dx * dx + dy * dy + dz * dz > sinir) continue;

        if (mesaj) p.send(mesaj);
        if (ses) p.playSound(ses, x, y, z, sesYuksekligi, 1.0);
    }
}

/* ------------------------------------------------------------------ */
/* Giriş                                                              */
/* ------------------------------------------------------------------ */

function main(c)
{
    var player = c.getPlayer();

    if (!player)
    {
        c.send("[AirDrop] Bu script bir oyuncu üzerinde çalıştırılmalı.");
        return;
    }

    var hedef = hedefBul(player);
    var x = hedef.x;
    var y = hedef.y;
    var z = hedef.z;

    var gx = c.getValue("x");
    var gy = c.getValue("y");
    var gz = c.getValue("z");

    if (gx !== null && gx !== undefined) x = Number(gx);
    if (gy !== null && gy !== undefined) y = Number(gy);
    if (gz !== null && gz !== undefined) z = Number(gz);

    var te = SANDIK_NBT ? SANDIK_NBT : "{Items:" + icerikNbt() + "}";

    c.executeCommand('/summon minecraft:falling_block ' +
        x + ' ' + (y + AYAR.yukseklik) + ' ' + z +
        ' {Block:"minecraft:chest",Time:1,DropItem:0b,HurtEntities:0b,' +
        'Tags:["' + AYAR.etiket + '"],' +
        'TileEntityData:' + te + '}');

    c.setValue("sx", x);
    c.setValue("sy", y);
    c.setValue("sz", z);

    player.send("§6[AirDrop] §fSandık baktığın yere düşüyor! §7(" +
        Math.round(x) + ", " + Math.round(z) + ")");

    yakinlara(c, x, y, z, null, "minecraft:entity.ender_dragon.growl", 2.0);

    c.scheduleScript(4, function (ctx) { takip(ctx); });
}

/* ------------------------------------------------------------------ */
/* Düşüş takibi                                                       */
/* ------------------------------------------------------------------ */

function takip(c)
{
    var liste = c.getServer().getEntities(SECIM);

    if (liste.size() > 0)
    {
        var p = liste.get(0).getPosition();

        c.setValue("sx", p.x);
        c.setValue("sy", p.y);
        c.setValue("sz", p.z);

        c.executeCommand("/particle endRod " + p.x + " " + (p.y + 0.5) + " " + p.z +
            " 0.25 0.25 0.25 0.01 6");
        c.executeCommand("/particle flame " + p.x + " " + (p.y + 0.5) + " " + p.z +
            " 0.15 0.15 0.15 0.01 3");

        c.scheduleScript(4, function (ctx) { takip(ctx); });
        return;
    }

    inisEfekti(c);
}

/* ------------------------------------------------------------------ */
/* İniş                                                               */
/* ------------------------------------------------------------------ */

function inisEfekti(c)
{
    var x = c.getValue("sx");
    var y = c.getValue("sy");
    var z = c.getValue("sz");

    if (x === null || x === undefined) return;

    var metin = "§6[AirDrop] §fSandık indi! §7Koordinat: §e" +
        Math.round(x) + ", " + Math.round(y) + ", " + Math.round(z);

    yakinlara(c, x, y, z, metin, "minecraft:block.anvil.land", 2.0);

    if (AYAR.herkeseBildir) c.send(metin);

    if (AYAR.havaiFisek)
    {
        c.executeCommand('/summon minecraft:fireworks_rocket ' +
            x + ' ' + (y + 0.5) + ' ' + z +
            ' {LifeTime:20,FireworksItem:{id:"minecraft:fireworks",Count:1b,Damage:0,' +
            'tag:{Fireworks:{Flight:1b,Explosions:[{Type:1b,Colors:[I;11743532],Flicker:1b,Trail:1b}]}}}}');
    }

    isikSutunu(c, 0);
}

function isikSutunu(c, sayac)
{
    if (sayac >= AYAR.efektSuresi) return;

    var x = c.getValue("sx");
    var y = c.getValue("sy");
    var z = c.getValue("sz");

    c.executeCommand("/particle endRod " + x + " " + (y + 0.2) + " " + z +
        " 0.15 0.05 0.15 0.01 4");

    c.scheduleScript(4, function (ctx) { isikSutunu(ctx, sayac + 4); });
}

/* ------------------------------------------------------------------ */
/* İçerik → sandık NBT'si                                             */
/* ------------------------------------------------------------------ */

function slotEkle(nbt, slot)
{
    // "{id:...}"  →  "{Slot:5b,id:...}"
    return "{Slot:" + slot + "b," + nbt.substring(1);
}

function icerikNbt()
{
    var slotlar = [];

    for (var i = 0; i < ICERIK.length && i < 27; i++)
    {
        // Hazır tam NBT mi?
        if (String(ICERIK[i][0]).charAt(0) === "{")
        {
            slotlar.push(slotEkle(ICERIK[i][0], i));
            continue;
        }

        var ek = ICERIK[i][2] ? ",tag:" + ICERIK[i][2] : "";

        slotlar.push('{Slot:' + i + 'b,id:"' + ICERIK[i][0] +
            '",Count:' + ICERIK[i][1] + 'b,Damage:0s' + ek + '}');
    }

    return "[" + slotlar.join(",") + "]";
}

/* ------------------------------------------------------------------ */
/* İptal                                                              */
/* ------------------------------------------------------------------ */

function iptal(c)
{
    var liste = c.getServer().getEntities(SECIM);

    for each (var e in liste)
    {
        e.remove();
    }

    c.send("§7[AirDrop] Havadaki sandıklar temizlendi.");
}