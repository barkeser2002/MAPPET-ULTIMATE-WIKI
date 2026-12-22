// yetkili-ver.js: bu bölümdeki yönetici komutlarının baktığı rp_yetkili işaretini yönetir
// Tetikleyici: player_chat -> main
// Komutlar: !yetki ver <oyuncu>, !yetki al <oyuncu>, !yetki liste
// İlk yetkiliyi sunucu konsolundan ekle: /mp state set <oyuncu> rp_yetkili 1

var KAYIT = "rp_yetkililer";       // uuid -> ad; yalnız listelemek için

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/);

    if (ek[0].toLowerCase() !== "!yetki") return;

    c.cancel();

    if (p.getStates().getNumber("rp_yetkili") !== 1) { p.send("§cBu komut için yetkin yok."); return; }

    var liste = oku(c), is = String(ek[1] || "").toLowerCase();

    liste[String(p.getUniqueId())] = String(p.getName());         // konsoldan eklenen ilk yetkili de listede görünsün

    if (is === "liste") { yazListe(p, liste); return; }

    var h = ek[2] ? c.getServer().getPlayer(ek[2]) : null;

    if (!h || (is !== "ver" && is !== "al")) { p.send("§7Kullanım: §f!yetki ver|al <çevrimiçi oyuncu> §7ya da §f!yetki liste"); return; }
    if (is === "al" && h.isSame(p)) { p.send("§cKendi yetkini alamazsın."); return; }

    var id = String(h.getUniqueId());

    if (is === "ver") { h.getStates().setNumber("rp_yetkili", 1); liste[id] = String(h.getName()); }
    else { h.getStates().reset("rp_yetkili"); delete liste[id]; }

    c.getServer().getStates().setString(KAYIT, JSON.stringify(liste));
    p.send("§a" + h.getName() + (is === "ver" ? " artık yetkili." : " yetkisi alındı."));
    h.send(is === "ver" ? "§aYetkili oldun." : "§7Yetkin alındı.");
    mappet.getLogger().warning("yetki: " + p.getName() + " " + is + " " + h.getName());
}

function oku(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString(KAYIT)) || "{}"); }
    catch (e) { return {}; }
}

function yazListe(p, liste)
{
    var adlar = Object.keys(liste).map(function (k) { return liste[k]; });

    p.send("§7Yetkililer: §f" + (adlar.join(", ") || "kayıt yok"));
}
