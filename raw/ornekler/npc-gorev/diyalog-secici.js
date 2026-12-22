/*
 * diyalog-secici.js
 * Panelde hazırladığın diyaloglardan oyuncunun durumuna uyanı açar.
 *
 * Bağlama:
 *   NPC etkileşim tetikleyicisi              -> Script "diyalog-secici", fonksiyon "main"
 *   "komutan_tanisma" diyaloğundaki Tetikleyici düğümü -> fonksiyon "kabul"
 *   "komutan_odul" diyaloğundaki Tetikleyici düğümü    -> fonksiyon "odul"
 */

var GOREV = "kurt_avi";

// Yukarıdan aşağı bakılır; koşulu tutan ilk satırın diyaloğu açılır
var SIRA = [
    { diyalog: "komutan_odul",     kosul: hazir },
    { diyalog: "komutan_bekliyor", kosul: suruyor },
    { diyalog: "komutan_dost",     kosul: bitti },
    { diyalog: "komutan_tanisma" }
];

function suruyor(p) { return p.getQuests().has(GOREV); }
function hazir(p) { return suruyor(p) && p.getQuests().isComplete(GOREV); }
function bitti(p) { return p.getStates().getNumber("quests." + GOREV) > 0; }

function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    for (var i = 0; i < SIRA.length; i++)
    {
        if (SIRA[i].kosul && !SIRA[i].kosul(p)) continue;

        c.executeCommand("mp dialogue open " + p.getName() + " " + SIRA[i].diyalog);
        return;
    }
}

// Diyalogda "Kabul ediyorum" yanıtından sonra çalışır
function kabul(c)
{
    var p = c.getPlayer();

    if (!p) return;

    if (p.getQuests().add(GOREV)) p.playStaticSound("minecraft:entity.player.levelup", 0.6, 1.4);
    else p.send("§7Bu görev zaten sende ya da panelde \"" + GOREV + "\" adında bir görev yok.");
}

// Diyalogda "İşte pençeler" yanıtından sonra çalışır
function odul(c)
{
    var p = c.getPlayer();

    if (!p || !hazir(p)) return;                    // complete() hedeflere bakmaz, biz bakarız

    p.getQuests().complete(GOREV);
    p.sendTitleDurations(5, 40, 15);
    p.sendTitle("§6Görev tamamlandı");
    p.sendSubtitle("§7Komutanın güvenini kazandın");
}
