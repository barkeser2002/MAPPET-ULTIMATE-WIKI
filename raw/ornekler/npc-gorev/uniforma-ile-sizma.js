/*
 * uniforma-ile-sizma.js
 * Düşman üniformasını tam giyen oyuncuya düşman NPC'ler saldırmaz; subaya yaklaşırsa ya da vurursa yakalanır.
 *
 * Bağlama (Genel tetikleyiciler):
 *   Sunucu: tik        -> fonksiyon "tik", Sıklık 20
 *   Varlık: hasar aldı -> fonksiyon "hasar"
 */

var FRAKSIYON = "haydut";
var ORTULU_PUAN = 150;                  // panelin varsayılan eşiklerinde "pasif": saldırmazlar ama onlara vurabilirsin
var SUBAY = "haydut_reisi";             // bu NPC üniformaya kanmaz
var SUBAY_UZAKLIK = 5;
var IFSA_DK = 3;                        // yakalandıktan sonra üniformanın işe yaramadığı süre

// Dört parçanın görünen adı renk koduyla birlikte aynı olmalı: örste § yazılamadığı için taklit edilemez
var PARCALAR = { getHelmet: "§cHaydut Başlığı", getChestplate: "§cHaydut Yeleği", getLeggings: "§cHaydut Pantolonu", getBoots: "§cHaydut Çizmesi" };

function tik(c)
{
    var oyuncular = c.getServer().getAllPlayers();

    for (var i = 0; i < oyuncular.size(); i++)
    {
        var p = oyuncular.get(i), st = p.getStates();
        var ortulu = st.getNumber("sizma.ortulu") === 1;
        var giyili = tamGiyili(p) && Date.now() > st.getNumber("sizma.ifsa");

        if (giyili && !ortulu) gizlen(p, st);
        else if (!giyili && ortulu) ortayaCik(st);

        if (giyili && ortulu && subayGordu(c, p)) yakalan(c, p, "§cReis: §fSen de kimsin? Bu bizden değil! YAKALAYIN!");
    }
}

function tamGiyili(p)
{
    for (var yontem in PARCALAR)
    {
        var y = p[yontem]();                                // p.getHelmet(), p.getChestplate()...

        if (!y || y.isEmpty() || String(y.getDisplayName()) !== PARCALAR[yontem]) return false;
    }

    return true;
}

function gizlen(p, st)
{
    var anahtar = "factions." + FRAKSIYON;

    if (st.has(anahtar)) st.setNumber("sizma.gercek", st.getNumber(anahtar));   // eski puanı sakla

    st.setNumber("sizma.ortulu", 1);
    st.setNumber(anahtar, ORTULU_PUAN);
    p.sendActionBar("§8Artık onlardan biri gibi görünüyorsun...");
}

function ortayaCik(st)
{
    if (st.has("sizma.gercek")) st.setNumber("factions." + FRAKSIYON, st.getNumber("sizma.gercek"));
    else st.reset("factions." + FRAKSIYON);                 // hiç puanı yoktu: varsayılan tutuma dön

    st.reset("sizma.gercek");
    st.reset("sizma.ortulu");
}

function subayGordu(c, p)
{
    var yakin = cevredekiler(c, p, SUBAY_UZAKLIK);

    for (var i = 0; i < yakin.length; i++) if (String(yakin[i].getNpcId()) === SUBAY) return true;

    return false;
}

// Örtülüyken bir hayduta vurursan yakalanırsın
function hasar(c)
{
    var npc = c.getSubject(), p = c.getObject();

    if (!npc || !npc.isNPC() || !p || !p.isPlayer() || String(npc.getFaction()) !== FRAKSIYON) return;
    if (p.getStates().getNumber("sizma.ortulu") === 1) yakalan(c, p, "§cHaydut: §fİçimizde bir hain var!");
}

function yakalan(c, p, soz)
{
    var st = p.getStates();

    ortayaCik(st);
    st.setNumber("sizma.ifsa", Date.now() + IFSA_DK * 60000);
    p.send(soz);
    p.sendTitle("§4Yakalandın!");
    p.playStaticSound("minecraft:entity.vindication_illager.ambient", 1, 0.7);

    var yakin = cevredekiler(c, p, 20);

    for (var i = 0; i < yakin.length; i++) yakin[i].setTarget(p);
}

// Oyuncunun çevresindeki bu fraksiyondan NPC'ler
function cevredekiler(c, p, r)
{
    var y = p.getPosition(), hepsi = p.getWorld().getEntities(y.x, y.y, y.z, r), sonuc = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        var v = hepsi.get(i);

        if (v.isNPC() && v.getHp() > 0 && String(v.getFaction()) === FRAKSIYON) sonuc.push(v);
    }

    return sonuc;
}
