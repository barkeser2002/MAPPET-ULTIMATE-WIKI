/*
 * hikaye-bolumleri.js
 * Oyuncunun hikâyenin neresinde olduğunu tutan, koşul sağlanınca sonraki bölüme geçiren yönetici.
 *
 * Bağlama (Genel tetikleyiciler):
 *   Sunucu: tik             -> fonksiyon "tik", Sıklık 40
 *   Oyuncu: sohbet mesajı   -> fonksiyon "sohbet"
 * Yönetici: /mp state set <oyuncu> hikaye.yonetici 1
 */

var STATE = "hikaye.bolum";             // başka scriptler ve paneldeki koşullar bunu okur

// gecis: bu bölümü bitiren koşul. giris: bölüm başlayınca bir kez çalışır (ikisi de isteğe bağlı).
var BOLUMLER = [
    { ad: "Bölüm 1", alt: "Yangından Sonra",
      gecis: function (p) { return p.getStates().getNumber("degirmen.acik") === 2; } },

    { ad: "Bölüm 2", alt: "Kızıl Haydutlar",
      giris: function (c, p) { p.getQuests().add("haydut_avi"); },
      gecis: function (p) { return p.getStates().getNumber("quests.haydut_avi") > 0; } },

    { ad: "Bölüm 3", alt: "Kül Lordu",
      giris: function (c, p) { p.giveItem(mappet.createItem("minecraft:nether_star"), true, true); },
      gecis: function (p) { return p.getStates().getNumber("boss.kul_lordu") > 0; } },

    { ad: "Son", alt: "Küllerin Altından" }
];

function tik(c)
{
    var oyuncular = c.getServer().getAllPlayers();

    for (var i = 0; i < oyuncular.size(); i++)
    {
        var p = oyuncular.get(i), st = p.getStates();

        if (p.getHp() <= 0) continue;                       // ölüm ekranındayken verilen eşya kaybolur
        if (!st.has(STATE)) { baslat(c, p, 0); continue; }

        var no = st.getNumber(STATE), b = BOLUMLER[no];

        if (b && b.gecis && no + 1 < BOLUMLER.length && b.gecis(p)) baslat(c, p, no + 1);
    }
}

function baslat(c, p, no)
{
    var b = BOLUMLER[no];

    p.getStates().setNumber(STATE, no);
    p.sendTitleDurations(20, 70, 30);
    p.sendSubtitle("§7" + b.alt);
    p.sendTitle("§6" + b.ad);
    p.playStaticSound("minecraft:block.end_portal.spawn", 0.4, 1.2);

    if (b.giris) b.giris(c, p);
}

/*
 * Test komutları (yalnız yönetici):
 *   .hikaye                  kimin hangi bölümde olduğunu listeler
 *   .hikaye <oyuncu> <no>    oyuncuyu o bölüme alır
 */
function sohbet(c)
{
    var p = c.getSubject();
    var parca = String(c.getValue("message")).trim().split(/\s+/);

    if (parca[0] !== ".hikaye" || !p || p.getStates().getNumber("hikaye.yonetici") !== 1) return;

    c.cancel();

    var sunucu = c.getServer();

    if (parca.length < 3)
    {
        var hepsi = sunucu.getAllPlayers();

        for (var i = 0; i < hepsi.size(); i++)
        {
            var no = hepsi.get(i).getStates().getNumber(STATE);

            p.send("§e" + hepsi.get(i).getName() + " §7" + no + " §f" + BOLUMLER[no].ad + ": " + BOLUMLER[no].alt);
        }

        return;
    }

    var hedef = sunucu.isOnline(parca[1]) ? sunucu.getPlayer(parca[1]) : null;
    var yeni = parseInt(parca[2], 10);

    if (!hedef) { p.send("§cOyuncu çevrimiçi değil: " + parca[1]); return; }
    if (!BOLUMLER[yeni]) { p.send("§cBölüm 0 ile " + (BOLUMLER.length - 1) + " arasında olmalı."); return; }

    baslat(c, hedef, yeni);
    p.send("§a" + hedef.getName() + " -> " + BOLUMLER[yeni].ad);
}
