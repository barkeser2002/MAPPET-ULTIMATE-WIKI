var CONFIG = {
    oyuncu: "OyuncuAdi",
    lazerGucu: 5,
    lazerMin: 1,
    lazerMax: 10
};

function sahipMi(e) {
    return e && typeof e.getName === "function" &&
        String(e.getName()) === CONFIG.oyuncu;
}

function baslik(p, t, s) {
    p.sendTitleDurations(2, 30, 10);
    p.sendTitle(t);
    if (s) p.sendSubtitle(s);
}

var GUCLER = [
    { ad: "Super Ucus", ac: "Akrobasi ve ucus manevralari", kat: 0 },
    { ad: "Animasyonlu Kalkis", ac: "Ani kalkis ve patlama", kat: 0 },
    { ad: "Super Hiz", ac: "Yerde ve havada hizlanma", kat: 0 },
    { ad: "Zaman Algisi", ac: "Rakiplere gore hizli hareket", kat: 0 },
    { ad: "Super Refleks", ac: "Saldirilardan aninda siyrilma", kat: 0 },
    { ad: "Super Duyular", ac: "Uzak sesleri algilama", kat: 0 },

    { ad: "Sarjli Yumruk", ac: "Guc topla ve rakibi firlat", kat: 1 },
    { ad: "Mor Lazer Gozler", ac: "Ayarlanabilir lazer isinlari", kat: 1 },
    { ad: "Demir Dayaniklilik", ac: "Darbe engelleme ve metal sesi", kat: 1 },
    { ad: "Guclu Rakipler", ac: "Rakip gucune gore hasar", kat: 1 },
    { ad: "Super Nefes", ac: "Dondurma ve guclu ruzgar", kat: 1 },
    { ad: "Super Guc", ac: "Kaldirma ve sok dalgasi", kat: 1 },
    { ad: "Enerji Patlamasi", ac: "Yogunlastirilmis enerji saldirisi", kat: 1 },

    { ad: "Uzay Ortami", ac: "Gezegenler ve yildizlar", kat: 2 },
    { ad: "Gunes Enerjisi", ac: "Enerji toplama ve yenilenme", kat: 2 },
    { ad: "Uzayda Hayatta Kalma", ac: "Oksijensiz ortamda yasam", kat: 2 }
];

var KAT_ADI = [
    "HAREKET VE ALGILAR",
    "SAVAS VE GUC",
    "UZAY VE ENERJI"
];

var KAT_RENK = [
    0xff42baff,
    0xffbd55ff,
    0xffffbd45
];

var KAT_ARKA = [
    0xff091725,
    0xff180d22,
    0xff1c1709
];

var MW = 648;
var MH = 460;

var COL_X = [12, 224, 436];
var COL_W = 200;

var ROW_Y0 = 100;
var ROW_PITCH = 43;
var ROW_H = 39;

function kategoriIlk(kat) {
    for (var i = 0; i < GUCLER.length; i++) {
        if (GUCLER[i].kat === kat) return i;
    }
    return 0;
}

function kategoriAdet(kat) {
    var adet = 0;
    for (var i = 0; i < GUCLER.length; i++) {
        if (GUCLER[i].kat === kat) adet++;
    }
    return adet;
}

function butonRect(i) {
    var kat = GUCLER[i].kat;
    var ilk = kategoriIlk(kat);

    return {
        x: COL_X[kat],
        y: ROW_Y0 + (i - ilk) * ROW_PITCH,
        w: COL_W,
        h: ROW_H
    };
}

// =====================================================================
//  GUC MOTORU
//  Her guc icin: basla (aktif edilince bir kere), tikla (periyodik,
//  guc aktif oldugu surece tekrar tekrar), dur (kapatilinca bir kere).
//  "ani: true" isaretli gucler toggle degildir, her tiklamada bir kerelik
//  patlama / aksiyon tetiklenir.
//
//  Potion ID referansi (vanilla 1.12.2 /effect komutu):
//  1 Hiz, 2 Yavaslik, 5 Guc, 7 Anlik Hasar, 8 Ziplama, 10 Yenilenme,
//  11 Direnc, 12 Ates Direnci, 13 Su Alti Nefes, 16 Gece Gorusu,
//  23 Doygunluk, 24 Parlama (Glowing)
// =====================================================================

var GUC_DURUM = { guc: -1 };

function civardakiler(p, yaricap) {
    var hepsi = p.getWorld().getEntities("@e[type=!Player]");
    var sonuc = [];

    for (var i = 0; i < hepsi.length; i++) {
        if (hepsi[i].isEntityInRadius(p, yaricap)) {
            sonuc.push(hepsi[i]);
        }
    }

    return sonuc;
}

var GUC_UYGULAMA = [

    // 0 - Super Ucus
    {
        basla: function(p) {
            p.setFlyingEnabled(true);
            p.setFlySpeed(0.15);
            p.send("§b[Supermen] §7Ucus aktif - cift ziplayarak yukselebilirsin.");
        },
        tikla: function(p) {
            if (!p.isFlying()) p.setFlyingEnabled(true);
        },
        dur: function(p) {
            p.setFlyingEnabled(false);
            p.resetFlySpeed();
        },
        aralik: 20
    },

    // 1 - Animasyonlu Kalkis (ani firlama + ucusa gecis)
    {
        basla: function(p) {
            p.executeCommand("particle minecraft:explosion_large ~ ~ ~ 0.3 0.3 0.3 0 8");
            p.executeCommand("playsound minecraft:entity.firework_rocket.blast @s ~ ~ ~ 1 1");
            p.addMotion(0, 1.6, 0);
            p.setFlyingEnabled(true);
            p.setFlySpeed(0.15);
        },
        tikla: function(p) {
            if (!p.isFlying()) p.setFlyingEnabled(true);
        },
        dur: function(p) {
            p.setFlyingEnabled(false);
            p.resetFlySpeed();
        },
        aralik: 20
    },

    // 2 - Super Hiz
    {
        tikla: function(p) {
            p.executeCommand("effect @s 1 2 4 true");
            p.executeCommand("effect @s 8 2 1 true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 3 - Zaman Algisi (kendine hiz, yakindaki dusmanlara yavaslik)
    {
        tikla: function(p) {
            p.executeCommand("effect @s 1 2 2 true");

            var yakinlar = civardakiler(p, 8);
            for (var i = 0; i < yakinlar.length; i++) {
                yakinlar[i].executeCommand("effect @s 2 2 1 true");
            }
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 4 - Super Refleks
    {
        tikla: function(p) {
            p.executeCommand("effect @s 11 2 2 true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 5 - Super Duyular (gece gorusu + yakin canlilari parlat)
    {
        tikla: function(p) {
            p.executeCommand("effect @s 16 2 0 true");

            var yakinlar = civardakiler(p, 20);
            for (var i = 0; i < yakinlar.length; i++) {
                yakinlar[i].executeCommand("effect @s 24 3 0 true");
            }
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 6 - Sarjli Yumruk (yuksek yakin dovus hasari)
    {
        tikla: function(p) {
            p.executeCommand("effect @s 5 2 2 true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 7 - Mor Lazer Gozler (gercek nisan alma + hasar)
    {
        tikla: function(p) {
            var konum = p.getPosition();
            var bakis = p.getLook();

            var gozX = konum.x, gozY = konum.y + 1.6, gozZ = konum.z;
            var menzil = 20;
            var vuruldu = null;
            var civar = civardakiler(p, menzil + 2);

            for (var d = 1; d <= menzil; d++) {
                var px = gozX + bakis.x * d;
                var py = gozY + bakis.y * d;
                var pz = gozZ + bakis.z * d;

                p.executeCommand(
                    "particle minecraft:dragon_breath " +
                    px.toFixed(2) + " " + py.toFixed(2) + " " + pz.toFixed(2) +
                    " 0 0 0 0 1"
                );

                if (!vuruldu) {
                    for (var k = 0; k < civar.length; k++) {
                        var hp = civar[k].getPosition();
                        var fark = Math.sqrt(
                            Math.pow(hp.x - px, 2) +
                            Math.pow((hp.y + 1) - py, 2) +
                            Math.pow(hp.z - pz, 2)
                        );

                        if (fark < 1.2) {
                            vuruldu = civar[k];
                            break;
                        }
                    }
                }
            }

            if (vuruldu) {
                vuruldu.executeCommand("effect @s 7 1 1 true");
                vuruldu.addMotion(bakis.x * 0.4, 0.2, bakis.z * 0.4);
                p.playSound("neutral", "minecraft:entity.generic.burn", gozX, gozY, gozZ, 1, 1.4);
            }
        },
        aralik: 4
    },

    // 8 - Demir Dayaniklilik (can artisi + direnc + ates direnci)
    {
        basla: function(p) {
            p.setMaxHp(40);
        },
        tikla: function(p) {
            p.executeCommand("effect @s 11 2 1 true");
            p.executeCommand("effect @s 12 2 0 true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
            p.setMaxHp(20);
        },
        aralik: 20
    },

    // 9 - Guclu Rakipler (yakindaki canli sayisina gore guc seviyesi)
    {
        tikla: function(p) {
            var yakinlar = civardakiler(p, 10);
            var seviye = Math.min(yakinlar.length, 4);

            p.executeCommand("effect @s 5 2 " + seviye + " true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 10 - Super Nefes (onundeki varliklari it + yavaslat)
    {
        tikla: function(p) {
            var konum = p.getPosition();
            var bakis = p.getLook();

            p.executeCommand(
                "particle minecraft:cloud " +
                (konum.x + bakis.x * 2).toFixed(2) + " " +
                (konum.y + 1.3).toFixed(2) + " " +
                (konum.z + bakis.z * 2).toFixed(2) +
                " 0.3 0.1 0.3 0.02 15"
            );

            var yakinlar = civardakiler(p, 6);
            for (var i = 0; i < yakinlar.length; i++) {
                yakinlar[i].addMotion(bakis.x * 0.6, 0.15, bakis.z * 0.6);
                yakinlar[i].executeCommand("effect @s 2 2 3 true");
            }
        },
        aralik: 20
    },

    // 11 - Super Guc (maksimum darbe + ziplama)
    {
        tikla: function(p) {
            p.executeCommand("effect @s 5 2 3 true");
            p.executeCommand("effect @s 8 2 2 true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 12 - Enerji Patlamasi (ani cevresel patlama)
    {
        ani: true,
        basla: function(p) {
            var konum = p.getPosition();

            p.executeCommand(
                "particle minecraft:explosion_huge " +
                konum.x.toFixed(2) + " " + (konum.y + 1).toFixed(2) + " " + konum.z.toFixed(2) +
                " 0 0 0 0 1"
            );
            p.executeCommand("playsound minecraft:entity.generic.explode @s ~ ~ ~ 1 1");

            var yakinlar = civardakiler(p, 6);
            for (var i = 0; i < yakinlar.length; i++) {
                var hp = yakinlar[i].getPosition();
                var dx = hp.x - konum.x;
                var dz = hp.z - konum.z;
                var uzaklik = Math.sqrt(dx * dx + dz * dz);

                if (uzaklik < 0.01) uzaklik = 0.01;

                yakinlar[i].executeCommand("effect @s 7 1 1 true");
                yakinlar[i].addMotion((dx / uzaklik) * 0.8, 0.5, (dz / uzaklik) * 0.8);
            }
        }
    },

    // 13 - Uzay Ortami (hafif sizma + gece gorusu + ates direnci)
    {
        tikla: function(p) {
            p.executeCommand("effect @s 16 2 0 true");
            p.executeCommand("effect @s 12 2 0 true");
            p.addMotion(0, 0.04, 0);
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 14 - Gunes Enerjisi (yenilenme + doygunluk)
    {
        tikla: function(p) {
            p.executeCommand("effect @s 10 2 1 true");
            p.executeCommand("effect @s 23 2 0 true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    },

    // 15 - Uzayda Hayatta Kalma (su alti nefes + ates direnci + doygunluk)
    {
        tikla: function(p) {
            p.executeCommand("effect @s 13 2 0 true");
            p.executeCommand("effect @s 12 2 0 true");
            p.executeCommand("effect @s 23 2 0 true");
        },
        dur: function(p) {
            p.executeCommand("effect @s clear");
        },
        aralik: 20
    }
];

function gucDongusu(ctx, i) {
    if (GUC_DURUM.guc !== i) return;

    var pl = ctx.getServer().getPlayer(CONFIG.oyuncu);
    if (!pl) return;

    var uygulama = GUC_UYGULAMA[i];
    if (uygulama && uygulama.tikla) uygulama.tikla(pl);

    var aralik = (uygulama && uygulama.aralik) ? uygulama.aralik : 20;

    ctx.scheduleScript(aralik, function(ctx2) {
        gucDongusu(ctx2, i);
    });
}

// =====================================================================
//  MENU (gorsel kisim degismedi)
// =====================================================================

function main(c) {
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (!sahipMi(p)) {
        p.send("§cBu güç menüsünü kullanamazsın.");
        return;
    }

    var ui = mappet.createUI(c, "supermenHandler")
        .background()
        .notClosable();

    var panel = ui.graphics().id("panel");
    panel.rxy(0.5, 0.5).wh(MW, MH).anchor(0.5);

    // Her satir icin, tam uzerine gelen gercek bir tiklama alani.
    // Hangi guce basildigi artik koordinat hesabiyla degil, dogrudan
    // bilesenin ID'si (guc_0, guc_1, ...) uzerinden anlasiliyor.
    for (var i = 0; i < GUCLER.length; i++) {
        var r = butonRect(i);
        var btn = ui.click().id("guc_" + i);

        btn.rx(0.5, r.x - MW / 2)
            .ry(0.5, r.y - MH / 2)
            .wh(r.w, r.h);
    }

    var kapat = ui.icon("close").id("kapat");

    kapat.rx(0.5, MW / 2 - 24)
        .ry(0.5, -MH / 2 + 6)
        .wh(20, 20)
        .tooltip("Kapat", 1);

    cizMenu(panel);
    p.openUI(ui);
}

function cizMenu(panel) {
    panel.rect(0, 0, MW, MH, 0xff07090d);
    panel.gradient(0, 0, MW, MH, 0xff101b2b, 0xff07090d);

    panel.rect(0, 0, MW, 3, 0xff6689ad);
    panel.rect(0, MH - 3, MW, 3, 0xff6689ad);
    panel.rect(0, 0, 3, MH, 0xff6689ad);
    panel.rect(MW - 3, 0, 3, MH, 0xff6689ad);

    var cr = [
        [6, 6],
        [MW - 12, 6],
        [6, MH - 12],
        [MW - 12, MH - 12]
    ];

    for (var i = 0; i < cr.length; i++) {
        panel.rect(cr[i][0], cr[i][1], 6, 6, 0xffc5d5e5);
        panel.rect(cr[i][0] + 1, cr[i][1] + 1, 4, 4, 0xff35485c);
    }

    panel.rect(4, 4, MW - 8, 58, 0xff0b1420);
    panel.gradient(4, 4, MW - 8, 58, 0xff192c42, 0xff0b1420);
    panel.rect(4, 62, MW - 8, 2, 0xff42baff);

    panel.text("S  U  P  E  R  M  A  N", MW / 2, 10, 0xff63c5ff, 0.5, 0.0);
    panel.text("KRYPTON'UN SON OGLU", MW / 2, 27, 0xffd5e5f5, 0.5, 0.0);
    panel.text("Guclerini sec ve kontrol et", MW / 2, 44, 0xff6f8ba8, 0.5, 0.0);

    for (var k = 0; k < 3; k++) {
        panel.rect(COL_X[k], 70, COL_W, 22, KAT_ARKA[k]);
        panel.rect(COL_X[k], 70, COL_W, 2, KAT_RENK[k]);
        panel.rect(COL_X[k], 90, COL_W, 2, 0xff26384b);
        panel.text(
            KAT_ADI[k],
            COL_X[k] + COL_W / 2,
            77,
            KAT_RENK[k],
            0.5,
            0.0
        );
    }

    for (var g = 0; g < GUCLER.length; g++) {
        var r = butonRect(g);
        var kat = GUCLER[g].kat;
        var renk = KAT_RENK[kat];
        var aktifMi = GUC_DURUM.guc === g;

        panel.rect(r.x, r.y, r.w, r.h, aktifMi ? 0xff163018 : 0xff0c1119);
        panel.gradient(
            r.x,
            r.y,
            r.w,
            r.h / 2,
            aktifMi ? 0xff1f4d22 : KAT_ARKA[kat],
            aktifMi ? 0xff163018 : 0xff0c1119
        );

        panel.rect(r.x, r.y, r.w, 1, aktifMi ? 0xff6dffb0 : renk);
        panel.rect(r.x, r.y + r.h - 1, r.w, 1, 0xff26384b);
        panel.rect(r.x, r.y, 3, r.h, aktifMi ? 0xff6dffb0 : renk);
        panel.rect(r.x + 3, r.y, 22, r.h, 0xff090d13);

        panel.text(
            "" + (g + 1),
            r.x + 14,
            r.y + 15,
            renk,
            0.5,
            0.0
        );

        panel.text(
            GUCLER[g].ad,
            r.x + 32,
            r.y + 7,
            0xffe4edf7,
            0.0,
            0.0
        );

        panel.text(
            GUCLER[g].ac,
            r.x + 32,
            r.y + 22,
            0xff8095aa,
            0.0,
            0.0
        );

        panel.text(
            aktifMi ? "ON" : ">",
            r.x + r.w - 16,
            r.y + 15,
            aktifMi ? 0xff6dffb0 : renk,
            0.5,
            0.0
        );
    }

    panel.rect(436, 315, 200, 100, 0xff0b1018);
    panel.rect(436, 315, 200, 2, 0xffffbd45);

    panel.text("GUNES ENERJISI", 536, 329, 0xffffbd45, 0.5, 0.0);
    panel.text("Enerji dolumu ve yenilenme", 536, 347, 0xff8d9caf, 0.5, 0.0);
    panel.text("UZAY ORTAMI", 536, 370, 0xff63c5ff, 0.5, 0.0);
    panel.text("Gezegenler arasi ucus", 536, 388, 0xff8d9caf, 0.5, 0.0);

    panel.rect(4, MH - 24, MW - 8, 1, 0xff2b4056);
    panel.rect(4, MH - 23, MW - 8, 19, 0xff07090d);

    panel.text(
        "SUPERMEN  |  16 GUC  |  MAPPET 0.9",
        MW / 2,
        MH - 18,
        0xff607991,
        0.5,
        0.0
    );
}

function supermenHandler(c) {
    var p = c.getSubject();
    if (!p || !sahipMi(p)) return;

    var uc = p.getUIContext();
    if (!uc || uc.isClosed()) return;

    var last = uc.getLast();
    if (!last) return;

    if (last === "kapat") {
        p.closeUI();
        return;
    }

    if (last.indexOf("guc_") !== 0) return;

    var i = parseInt(last.substring(4), 10);
    if (isNaN(i) || i < 0 || i >= GUCLER.length) return;

    var secilen = GUCLER[i];
    var uygulama = GUC_UYGULAMA[i];

    p.closeUI();

    // Ani (tek kerelik) gucler: durum degismez, her tiklamada tetiklenir.
    if (uygulama && uygulama.ani) {
        if (uygulama.basla) uygulama.basla(p);

        c.scheduleScript(1, function(ctx) {
            var pl = ctx.getServer().getPlayer(CONFIG.oyuncu);
            if (!pl) return;

            baslik(pl, "§b§l" + secilen.ad, "§7Guc tetiklendi");
            pl.send("§b[Supermen] §7Kullanilan guc: §f" + secilen.ad);
        });
        return;
    }

    // Ayni guce tekrar basildiysa kapat (toggle off)
    if (GUC_DURUM.guc === i) {
        if (uygulama && uygulama.dur) uygulama.dur(p);
        GUC_DURUM.guc = -1;

        c.scheduleScript(1, function(ctx) {
            var pl = ctx.getServer().getPlayer(CONFIG.oyuncu);
            if (!pl) return;

            baslik(pl, "§7" + secilen.ad, "§7Guc kapatildi");
            pl.send("§7[Supermen] §f" + secilen.ad + " §7kapatildi.");
        });
        return;
    }

    // Baska bir guc aktifse once onu temizle
    if (GUC_DURUM.guc !== -1) {
        var eski = GUC_UYGULAMA[GUC_DURUM.guc];
        if (eski && eski.dur) eski.dur(p);
    }

    GUC_DURUM.guc = i;

    if (uygulama && uygulama.basla) uygulama.basla(p);

    c.scheduleScript(1, function(ctx) {
        var pl = ctx.getServer().getPlayer(CONFIG.oyuncu);
        if (!pl) return;

        baslik(pl, "§b§l" + secilen.ad, "§7Guc aktif edildi");
        pl.send("§b[Supermen] §7Secilen guc: §f" + secilen.ad);

        gucDongusu(ctx, i);
    });
}