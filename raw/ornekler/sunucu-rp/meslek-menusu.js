// meslek-menusu.js: meslek seçme menüsü, değiştirme bekleme süresi, izinli meslekler
// Tetikleyiciler: tetik bloğu ya da NPC tıklaması -> main, player_chat -> komut

var MESLEK = "rp_meslek";
var BEKLEME_MS = 24 * 3600000;     // meslek değiştirme aralığı

// izinli: true olanı oyuncu kendisi seçemez, yönetici verir
var MESLEKLER = [
    { id: "madenci", ad: "Madenci", aciklama: "Maden kırdıkça kazanır.", izinli: false },
    { id: "oduncu",  ad: "Oduncu",  aciklama: "Odun kestikçe kazanır.",  izinli: false },
    { id: "ciftci",  ad: "Çiftçi",  aciklama: "Olgun ürün biçer.",       izinli: false },
    { id: "avci",    ad: "Avcı",    aciklama: "Canavar avlar.",          izinli: false },
    { id: "taksi",   ad: "Taksici", aciklama: "Çağrılara gider.",        izinli: false },
    { id: "polis",   ad: "Polis",   aciklama: "Düzeni sağlar.",          izinli: true },
    { id: "doktor",  ad: "Doktor",  aciklama: "Yaralıları kaldırır.",    izinli: true }
];

function bul(id)
{
    for (var i = 0; i < MESLEKLER.length; i++) if (MESLEKLER[i].id === id) return MESLEKLER[i];

    return null;
}

function simdiki(p)
{
    return bul(String(p.getStates().getString(MESLEK)));
}

function main(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var ben = simdiki(p), ui = mappet.createUI(c, "handler").background();

    ui.label("§6§lİŞ BULMA KURUMU").rx(0.5, -120).ry(0.5, -110).wh(240, 14);
    ui.label("§7Mesleğin: §f" + (ben ? ben.ad : "yok")).rx(0.5, -120).ry(0.5, -94).wh(240, 14);

    for (var i = 0; i < MESLEKLER.length; i++)
    {
        var m = MESLEKLER[i];

        ui.button((m.izinli ? "§8" : "§f") + m.ad + " §7- " + m.aciklama).id("m_" + m.id)
            .enabled(!m.izinli && m !== ben).rx(0.5, -120).ry(0.5, -76 + i * 22).wh(240, 20);
    }

    ui.button("§cİşten ayrıl").id("ayril").enabled(ben !== null).rx(0.5, -120).ry(0.5, -70 + MESLEKLER.length * 22).wh(240, 20);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || ""), st = p.getStates();

    if (son === "ayril")
    {
        st.reset(MESLEK);
        st.reset("rp_mesai");
        p.closeUI();
        p.send("§7İşten ayrıldın.");
        return;
    }

    if (son.indexOf("m_") !== 0) return;

    var m = bul(son.substring(2)), kalan = st.getNumber("rp_meslek_an") + BEKLEME_MS - Date.now();

    if (!m || m.izinli) return;                 // kapalı düğme istemcide aşılabilir, burada yine bak

    if (kalan > 0) { p.send("§cYeni iş için " + Math.ceil(kalan / 3600000) + " saat beklemelisin."); return; }

    ata(p, m.id);
    p.closeUI();
}

function ata(p, id)
{
    p.getStates().setString(MESLEK, id);
    p.getStates().setNumber("rp_meslek_an", Date.now());
    p.getStates().reset("rp_mesai");
    p.send("§aYeni mesleğin: §f" + bul(id).ad);
}

// Yönetici: !meslek ver <oyuncu> <meslek>, !meslek sil <oyuncu>
function komut(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/);

    if (ek[0].toLowerCase() !== "!meslek") return;

    c.cancel();

    if (p.getStates().getNumber("rp_yetkili") !== 1) { p.send("§cBu komut için yetkin yok."); return; }

    var hedef = ek[2] ? c.getServer().getPlayer(ek[2]) : null, id = String(ek[3] || "").toLowerCase();

    if (hedef && ek[1] === "sil") { hedef.getStates().reset(MESLEK); hedef.getStates().reset("rp_mesai"); p.send("§7Mesleği silindi."); }
    else if (hedef && ek[1] === "ver" && bul(id)) { ata(hedef, id); p.send("§7" + hedef.getName() + ": " + bul(id).ad); }
    else p.send("§7Kullanım: §f!meslek ver <oyuncu> <" + MESLEKLER.map(function (m) { return m.id; }).join("|") + "> §7ya da §f!meslek sil <oyuncu>");
}
