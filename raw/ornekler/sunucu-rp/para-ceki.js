// para-ceki.js: parayı elden ele verilebilen kâğıda çevirir, sağ tıkla bozdurur
// Tetikleyiciler: player_chat -> main (!cek <tutar>), player_item_interact -> boz

var PARA = "rp_para";
var EN_AZ = 10, EN_COK = 1000000;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m !== "!cek" && m.indexOf("!cek ") !== 0) return;

    c.cancel();

    var s = m.substring(5).trim();
    var tutar = /^\d{1,9}$/.test(s) ? parseInt(s, 10) : 0;
    var st = p.getStates();

    if (tutar < EN_AZ || tutar > EN_COK) { p.send("§7Kullanım: §f!cek <tutar> §7(" + EN_AZ + " - " + EN_COK + ")"); return; }
    if (st.getNumber(PARA) < tutar) { p.send("§cBu kadar paran yok."); return; }

    // Tutar eşyada değil sunucuda durur: eşya kopyalansa da çek bir kez bozulur
    var sunucu = c.getServer().getStates();
    var no = "C" + Math.floor(sunucu.add("rp_cek_sayac", 1)) + "-" + Math.floor(Math.random() * 100000);

    st.setNumber(PARA, st.getNumber(PARA) - tutar);
    sunucu.setNumber("rp_cek." + no, tutar);
    p.giveItem(cekYap(no, tutar, String(p.getName())), true, true);
    p.send("§a" + tutar + " TL değerinde çek yazdın.");
}

function cekYap(no, tutar, yazan)
{
    var e = mappet.createItem("minecraft:paper"), veri = e.getData();

    veri.setString("RpCek", no);
    e.setData(veri);
    e.setDisplayName("§a§lÇek: " + tutar + " TL");
    e.addLore("§7Yazan: " + yazan);
    e.addLore("§8" + no + " - bozdurmak için sağ tıkla");

    return e;
}

// Elde çekle sağ tık
function boz(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || String(c.getValue("hand")) !== "main") return;

    var e = p.getMainItem();

    if (e.isEmpty() || !e.hasData()) return;

    var no = String(e.getData().getString("RpCek"));

    if (!no) return;                           // sıradan kâğıt

    c.cancel();

    var sunucu = c.getServer().getStates(), anahtar = "rp_cek." + no;
    var tutar = Math.floor(sunucu.getNumber(anahtar));

    if (tutar < 1) { p.send("§cBu çek geçersiz ya da daha önce bozdurulmuş."); return; }

    sunucu.reset(anahtar);                     // önce kaydı sil, sonra öde
    p.setMainItem(mappet.createItem("minecraft:air"));
    p.getStates().setNumber(PARA, p.getStates().getNumber(PARA) + tutar);
    p.send("§aÇek bozduruldu: +" + tutar + " TL");
}
