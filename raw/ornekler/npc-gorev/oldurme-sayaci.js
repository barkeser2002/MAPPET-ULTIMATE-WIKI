/*
 * oldurme-sayaci.js
 * Öldürmeleri state'e sayan ve yakındaki takım arkadaşlarına da yazan sayaç.
 *
 * Bağlama:
 *   Genel tetikleyiciler > Varlık: öldü                      -> fonksiyon "olum"
 *   Görevin tamamlama ve reddetme tetikleyicileri            -> fonksiyon "sifirla"
 */

var PAYLASIM = 20;                      // öldürene bu kadar yakın olan görevli oyunculara da sayılır

// varlik: oyun kimliği, npc: Mappet NPC kimliği. Görevdeki Durum hedefi: state("av.zombi", subject) >= 10
var SAYACLAR = [
    { gorev: "zombi_avi",  varlik: ["minecraft:zombie", "minecraft:husk"], state: "av.zombi",  hedef: 10, ad: "Zombi" },
    { gorev: "haydut_avi", npc: ["haydut", "haydut_okcu"],                 state: "av.haydut", hedef: 5,  ad: "Haydut" }
];

function olum(c)
{
    var olen = c.getSubject();
    var vuran = c.getObject();

    if (!olen || !vuran || !vuran.isPlayer()) return;

    var kimlik = String(olen.isNPC() ? olen.getNpcId() : olen.getEntityId());

    for (var i = 0; i < SAYACLAR.length; i++)
    {
        var s = SAYACLAR[i];
        var liste = (olen.isNPC() ? s.npc : s.varlik) || [];

        if (liste.indexOf(kimlik) >= 0) herkeseYaz(c, vuran, s);
    }
}

function herkeseYaz(c, vuran, s)
{
    var oyuncular = c.getServer().getAllPlayers();

    for (var i = 0; i < oyuncular.size(); i++)
    {
        var p = oyuncular.get(i);

        if (p.getDimension() !== vuran.getDimension()) continue;
        if (!p.isSame(vuran) && !p.isEntityInRadius(vuran, PAYLASIM)) continue;
        if (!p.getQuests().has(s.gorev)) continue;

        var st = p.getStates();

        if (st.getNumber(s.state) >= s.hedef) continue;

        var n = st.add(s.state, 1);

        p.sendActionBar("§e" + s.ad + " §f" + n + "/" + s.hedef);

        if (n >= s.hedef)
        {
            p.sendActionBar("§a" + s.ad + " avı tamam! Görevi teslim et.");
            p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1.3);
        }
    }
}

// Görev bitince ya da bırakılınca sayaç silinir; görev yeniden alınırsa sıfırdan başlar
// ("Anında" görevlerde tetikleyici görev listeden silinmeden çalışır, bu yüzden bir tik beklenir)
function sifirla(c)
{
    c.scheduleScript("temizle", 1);
}

function temizle(c)
{
    var p = c.getPlayer();

    if (!p) return;

    for (var i = 0; i < SAYACLAR.length; i++)
    {
        if (!p.getQuests().has(SAYACLAR[i].gorev)) p.getStates().reset(SAYACLAR[i].state);
    }
}
