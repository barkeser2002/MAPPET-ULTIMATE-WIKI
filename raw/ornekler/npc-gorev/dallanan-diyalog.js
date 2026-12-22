/*
 * dallanan-diyalog.js
 * Seçenekleri oyuncunun yaptıklarına göre değişen, tamamı scriptte yazılı diyalog penceresi.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "dallanan-diyalog", fonksiyon "main"
 */

var AD = "Şifacı Elvan";
var GEN = 260;                                         // pencere genişliği

var OT = "minecraft:red_flower";                       // gelincik
var OT_ADET = 5;

// Konuşma ağacı. kosul: seçenek ne zaman görünür. etki: seçilince ne olur. git: sonraki düğüm (yoksa kapanır).
var DUGUM = {
    giris: {
        metin: "Hoş geldin yolcu. Kusura bakma, köyün yarısı ateşler içinde yatıyor, başımı kaşıyacak vaktim yok.",
        secenek: [
            { yazi: "Ne oldu bu köye?", git: "hastalik" },
            { yazi: "Gelincikleri getirdim.", git: "tesekkur", kosul: otuVar, etki: otuVer },
            { yazi: "Bana da şifa ver.", git: "sifa", kosul: yardimEtti, etki: iyilestir },
            { yazi: "Kolay gelsin." }
        ]
    },
    hastalik: {
        metin: "Kuyuya bir şey karıştı. İlacı biliyorum ama gelinciğim bitti. Bana " + OT_ADET + " tane getirebilir misin?",
        secenek: [
            { yazi: "Getiririm, söz.", git: "soz", kosul: sozVermedi, etki: sozVer },
            { yazi: "Kuyuya kim ne karıştırmış olabilir?", git: "kuyu" },
            { yazi: "Benim işim değil.", git: "kirgin" }
        ]
    },
    kuyu: {
        metin: "Geçen gece kuyunun başında kapüşonlu birini gördüler. Eski değirmene doğru gitmiş.",
        secenek: [
            { yazi: "Değirmene bakarım.", etki: degirmeniOgren },
            { yazi: "Başka bir şey soracaktım.", git: "giris" }
        ]
    }
};

// Tek seçenekli kısa düğümler
DUGUM.soz = { metin: "Sağ ol. Köyün güneyindeki çayırda bolca var.", secenek: [{ yazi: "Hemen dönerim." }] };
DUGUM.kirgin = { metin: "Peki. Yolun açık olsun.", secenek: [{ yazi: "(Uzaklaş)" }] };
DUGUM.tesekkur = { metin: "Tam zamanında! Bu iyiliğini unutmam. Yaralanırsan bana gel.", secenek: [{ yazi: "Rica ederim." }] };
DUGUM.sifa = { metin: "Gel bakayım... Tamam, eskisinden sağlamsın.", secenek: [{ yazi: "Teşekkürler." }] };

/* Koşullar ve etkiler */

function sozVermedi(p) { return p.getStates().getNumber("elvan.soz") === 0; }
function yardimEtti(p) { return p.getStates().getNumber("elvan.yardim") > 0; }
function sozVer(p) { p.getStates().setNumber("elvan.soz", 1); }
function degirmeniOgren(p) { p.getStates().setNumber("degirmen_ipucu", 1); }
function iyilestir(p) { p.setHp(p.getMaxHp()); }

function otuVar(p)
{
    return sozVermedi(p) === false && !yardimEtti(p) && say(p, OT) >= OT_ADET;
}

function otuVer(p)
{
    al(p, OT, OT_ADET);
    p.getStates().setNumber("elvan.yardim", 1);
    p.addXp(40);
}

/* Motor: buradan aşağısını değiştirmen gerekmez */

function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    ac(c, p, "giris");
}

function ac(c, p, kimlik)
{
    var dugum = DUGUM[kimlik];
    var gorunen = [];

    for (var i = 0; i < dugum.secenek.length; i++)
    {
        if (!dugum.secenek[i].kosul || dugum.secenek[i].kosul(p)) gorunen.push(i);
    }

    var yuk = 90 + gorunen.length * 22;
    var ust = -Math.floor(yuk / 2);
    var sol = -Math.floor(GEN / 2);
    var ui = mappet.createUI(c, "handler").background();

    ui.graphics().rx(0.5, sol).ry(0.5, ust).wh(GEN, yuk).rect(0, 0, GEN, yuk, 0xdd10141a);
    ui.label("§6" + AD).rx(0.5, sol + 10).ry(0.5, ust + 8).wh(GEN - 20, 12);
    ui.text(dugum.metin).rx(0.5, sol + 10).ry(0.5, ust + 24).wh(GEN - 20, 54);

    for (var j = 0; j < gorunen.length; j++)
    {
        ui.button(dugum.secenek[gorunen[j]].yazi).id(kimlik + ":" + gorunen[j])
            .rx(0.5, sol + 10).ry(0.5, ust + 82 + j * 22).wh(GEN - 20, 20);
    }

    mappet.set("dallanan." + p.getName(), kimlik);
    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var parca = String(ctx.getLast() || "").split(":");              // "giris:0" -> düğüm ve seçenek numarası
    var acik = String(mappet.get("dallanan." + p.getName()) || "");

    if (parca.length !== 2 || parca[0] !== acik) return;             // çift tıklama sonraki düğümü seçmesin

    var secim = DUGUM[acik].secenek[parseInt(parca[1], 10)];

    if (!secim || (secim.kosul && !secim.kosul(p))) return;         // eşyayı bu arada bırakmış olabilir

    if (secim.etki) secim.etki(p);

    if (secim.git) ac(c, p, secim.git);
    else p.closeUI();
}

/* Envanter */

// red_flower'ın başka çiçekleri de var, gelincik meta 0 olanıdır
function uyar(y, id)
{
    return !y.isEmpty() && String(y.getItem().getId()) === id && y.getMeta() === 0;
}

function say(p, id)
{
    var env = p.getInventory(), toplam = 0;

    for (var i = 0; i < env.size(); i++)
    {
        var y = env.getStack(i);

        if (uyar(y, id)) toplam += y.getCount();
    }

    return toplam;
}

function al(p, id, adet)
{
    var env = p.getInventory();

    for (var i = 0; i < env.size() && adet > 0; i++)
    {
        var y = env.getStack(i);

        if (!uyar(y, id)) continue;

        var dus = Math.min(adet, y.getCount());

        if (dus === y.getCount()) env.removeStack(i);
        else y.setCount(y.getCount() - dus);

        adet -= dus;
    }
}
