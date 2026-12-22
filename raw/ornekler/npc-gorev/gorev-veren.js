/*
 * gorev-veren.js
 * Panelde hazırladığın görevleri sırayla veren, takip eden ve teslim alan NPC.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "gorev-veren", fonksiyon "main"
 */

var AD = "Muhtar Halil";

// Sırayla verilir. gunluk: true olan görev bittikten sonra ertesi gün yeniden alınabilir.
var GOREVLER = [
    { id: "odun_topla", baslik: "Kışlık Odun", teklif: "Kış kapıda, köyün odunu yok. 32 kütük getirir misin?",
      surerken: "Odunlar ne âlemde?", bitince: "Eline sağlık! Köy sana borçlu." },
    { id: "kurt_avi", baslik: "Sürüdeki Boşluk", teklif: "Kurtlar yine sürüye indi. Beş tanesini avlarsan içimiz rahatlar.",
      surerken: "Ormandan hâlâ uluma geliyor...", bitince: "Bu gece rahat uyuruz. Al, hakkındır." },
    { id: "gece_nobeti", baslik: "Gece Nöbeti", gunluk: true, teklif: "Bu geceki nöbeti tutar mısın?",
      surerken: "Nöbet daha bitmedi.", bitince: "Sabahı ettik. Yarın yine beklerim." }
];

function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var q = p.getQuests();

    for (var i = 0; i < GOREVLER.length; i++)
    {
        var g = GOREVLER[i];

        if (!q.has(g.id)) continue;

        if (!q.isComplete(g.id))                    // complete() hedeflere bakmadan ödül verir, önce sor
        {
            soyle(p, g.surerken + " §8(" + g.baslik + ")");
            return;
        }

        q.complete(g.id);
        p.getStates().setNumber("gorev_gun." + g.id, bugun());
        soyle(p, g.bitince);
        p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
        return;
    }

    var sira = siradaki(p);

    if (!sira) { soyle(p, "Şimdilik senden isteyeceğim bir şey yok. Yarın yine uğra."); return; }

    var ui = mappet.createUI(c, "handler").background();

    ui.label("§6" + sira.baslik).rx(0.5, -120).ry(0.5, -56).wh(240, 14).labelAnchor(0.5, 0.5);
    ui.text(sira.teklif).rx(0.5, -110).ry(0.5, -36).wh(220, 40);
    ui.button("Kabul et").id("kabul").rx(0.5, -110).ry(0.5, 16).wh(106, 20).background(0x2e7d32);
    ui.button("Şimdi olmaz").id("ret").rx(0.5, 4).ry(0.5, 16).wh(106, 20);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var secim = String(ctx.getLast() || "");

    if (secim !== "kabul" && secim !== "ret") return;

    p.closeUI();

    var sira = siradaki(p);

    if (secim === "ret") { soyle(p, "Kapım açık, fikrin değişirse gel."); return; }
    if (!sira) return;

    if (p.getQuests().add(sira.id))
    {
        p.getStates().setNumber("gorev_gun." + sira.id, bugun());       // başka yoldan tamamlansa da günde bir kez
        soyle(p, "Sana güveniyorum.");
    }
    else p.send("§cPanelde \"" + sira.id + "\" adında bir görev bulunamadı.");
}

// Oyuncunun alabileceği ilk görev
function siradaki(p)
{
    var st = p.getStates();

    for (var i = 0; i < GOREVLER.length; i++)
    {
        var g = GOREVLER[i];

        if (p.getQuests().has(g.id)) return null;
        if (st.getNumber("quests." + g.id) === 0) return g;                         // hiç bitirmemiş
        if (g.gunluk && st.getNumber("gorev_gun." + g.id) !== bugun()) return g;    // bugün yapmamış
    }

    return null;
}

function bugun()
{
    return Math.floor((Date.now() + 3 * 3600000) / 86400000);       // Türkiye saatiyle gün numarası
}

function soyle(p, metin)
{
    p.send("§6[" + AD + "] §f" + metin);
}
