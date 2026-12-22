// olum-noktasi.js: ölünen yeri hatırlatır, süresi içinde ücretli geri dönüş verir
// Tetikleyiciler: player_death -> main, player_respawn -> dogus, player_chat -> geri (!geri)

var SURE_MS = 5 * 60000;           // ölümden sonra kaç süre geri dönülebilir
var UCRET = 150;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var pos = p.getPosition();

    p.getStates().setString("rp_olum", JSON.stringify({ x: pos.x, y: pos.y, z: pos.z, boyut: p.getDimension(), an: Date.now() }));
}

function olumOku(p)
{
    try { return JSON.parse(String(p.getStates().getString("rp_olum")) || "null"); }
    catch (e) { return null; }
}

function dogus(c)
{
    var p = c.getSubject(), o = p && p.isPlayer() ? olumOku(p) : null;

    if (!o) return;

    p.send("§7Öldüğün yer: §f" + Math.floor(o.x) + ", " + Math.floor(o.y) + ", " + Math.floor(o.z));
    p.send("§7Geri dönmek için §f!geri §7yaz (" + UCRET + " TL, " + SURE_MS / 60000 + " dakika içinde).");
}

function geri(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (String(c.getValue("message") || "").trim().toLowerCase() !== "!geri") return;

    c.cancel();

    var o = olumOku(p), st = p.getStates();

    if (!o || Date.now() - o.an > SURE_MS) { p.send("§cGeri dönülecek bir yer yok ya da süresi geçti."); return; }
    if (o.y < 1) { p.send("§cBoşlukta öldün, oraya dönülemez."); return; }
    if (p.getDimension() !== o.boyut && Math.abs(o.boyut) > 1) { p.send("§cÖldüğün boyuta buradan dönülemez."); return; }
    if (st.getNumber("rp_para") < UCRET) { p.send("§cÜcret " + UCRET + " TL."); return; }

    st.reset("rp_olum");                               // aynı ölüm için bir kez
    st.setNumber("rp_para", st.getNumber("rp_para") - UCRET);

    p.dismount();                                      // binekteyken oyun oyuncuyu bineğe geri çeker

    if (p.getDimension() !== o.boyut) p.setDimension(o.boyut);

    p.setPosition(o.x, o.y, o.z);
    p.setFallDistance(0);
    p.applyPotion(mappet.getPotion("resistance"), 100, 4, false);      // varışta 5 saniye koruma
    p.send("§aGeri döndün. 5 saniye korunuyorsun.");
}
