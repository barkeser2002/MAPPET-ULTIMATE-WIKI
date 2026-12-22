// susuzluk.js: zamanla azalan su değeri; su şişesi içince dolar, bitince yavaşlatır ve can götürür
// Tetikleyiciler: server_tick (Frequency 100) -> main, player_item_interact -> ic, player_respawn -> dogus

var AZALMA = 0.5;                  // beş saniyede giden su (100 su yaklaşık 16 dakika)
var KOSU_CARPANI = 2;
var SISE = 35;                     // bir şişe suyun verdiği

// Kaydı olmayan dolu sayılır: scripti kurduğunda oyunda olanlar susuz başlamasın
function suOku(st)
{
    return st.has("rp_su") ? st.getNumber("rp_su") : 100;
}

function main(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), st = p.getStates(), mod = p.getGameMode();

        if (mod === 1 || mod === 3 || p.getHp() <= 0 || st.getNumber("rp_afk") === 1) continue;

        var su = Math.max(0, suOku(st) - AZALMA * (p.isSprinting() ? KOSU_CARPANI : 1));

        st.setNumber("rp_su", su);

        if (su < 40) p.sendActionBar(cubuk(su));
        if (su < 20) p.applyPotion(mappet.getPotion("slowness"), 120, 0, false);
        if (su <= 0 && p.getHp() > 2) p.damage(1);                 // susuzluk tek başına öldürmesin
    }
}

// On karelik gösterge
function cubuk(su)
{
    var dolu = Math.ceil(su / 10), s = "§b";

    for (var i = 0; i < 10; i++)
    {
        if (i === dolu) s += "§8";

        s += "|";
    }

    return "§7Su " + s + " §f%" + Math.ceil(su);
}

// Su şişesine sağ tık: normal içme süresini beklemeden içer
function ic(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || String(c.getValue("hand")) !== "main") return;

    var e = p.getMainItem();

    if (e.isEmpty() || String(e.getItem().getId()) !== "minecraft:potion" || !e.hasData()) return;
    if (String(e.getData().getString("Potion")) !== "minecraft:water") return;       // iksirlere karışma

    var st = p.getStates();

    c.cancel();

    if (suOku(st) > 95) { p.sendActionBar("§7Susamadın."); return; }

    e.setCount(e.getCount() - 1);
    p.setMainItem(e.getCount() > 0 ? e : mappet.createItem("minecraft:air", 0));
    p.giveItem(mappet.createItem("minecraft:glass_bottle", 1), false, true);
    st.setNumber("rp_su", Math.min(100, suOku(st) + SISE));
    p.playStaticSound("minecraft:entity.generic.drink", 0.8, 1);
    p.sendActionBar(cubuk(st.getNumber("rp_su")));
}

// Açlık gibi su da yeniden doğunca dolar. Girişte doldurma: çıkıp girmek bedava su olurdu
function dogus(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) p.getStates().setNumber("rp_su", 100);
}
