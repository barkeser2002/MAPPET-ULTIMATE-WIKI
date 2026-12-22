// posta-kutusu.js: çevrimdışı oyuncuya da giden mektup; yanına para eklenebilir
// Tetikleyiciler: player_login -> giris, player_chat -> main
// Komutlar: !posta, !posta yaz <oyuncu> <mesaj>, !posta para <oyuncu> <tutar> <mesaj>

var PARA = "rp_para";
var KUTU_BOYU = 20, ARA_MS = 10000;

function kutu(c, uuid)
{
    try { return JSON.parse(String(c.getServer().getStates().getString("rp_posta." + uuid)) || "[]"); }
    catch (e) { return []; }
}

function kutuYaz(c, uuid, l)
{
    c.getServer().getStates().setString("rp_posta." + uuid, JSON.stringify(l));
}

// Çevrimdışı oyuncu adından bulunamaz: her girişte ad -> uuid eşlemesini sakla
function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    c.getServer().getStates().setString("rp_uuid." + String(p.getName()).toLowerCase(), String(p.getUniqueId()));

    var yeni = kutu(c, p.getUniqueId()).filter(function (m) { return !m.okundu; }).length;

    if (yeni) p.send("§6" + yeni + " okunmamış mektubun var: §f!posta");
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/), is = String(ek[1] || "").toLowerCase();

    if (ek[0].toLowerCase() !== "!posta") return;

    c.cancel();

    if (is === "yaz") gonder(c, p, ek[2], 0, ek.slice(3).join(" "));
    else if (is === "para") gonder(c, p, ek[2], /^\d{1,7}$/.test(String(ek[3] || "")) && parseInt(ek[3], 10) || -1, ek.slice(4).join(" ") || "(not yok)");
    else menuAc(c, p, 0);
}

function gonder(c, p, ad, para, yazi)
{
    var uuid = ad ? String(c.getServer().getStates().getString("rp_uuid." + ad.toLowerCase())) : "", st = p.getStates();

    if (!ad || !yazi || para < 0) { p.send("§7Kullanım: §f!posta yaz <oyuncu> <mesaj> §7ya da §f!posta para <oyuncu> <tutar> <mesaj>"); return; }
    if (!uuid) { p.send("§cBu oyuncu sunucuya hiç girmemiş."); return; }
    if (Date.now() - st.getNumber("rp_posta_an") < ARA_MS) { p.send("§cBiraz bekle."); return; }
    if (st.getNumber(PARA) < para) { p.send("§cYetersiz para."); return; }

    var l = kutu(c, uuid), son = l[l.length - 1];

    if (l.length >= KUTU_BOYU) { p.send("§cKarşı tarafın posta kutusu dolu."); return; }

    st.setNumber("rp_posta_an", Date.now());
    st.setNumber(PARA, st.getNumber(PARA) - para);
    l.push({ an: Math.max(Date.now(), son ? son.an + 1 : 0), kim: String(p.getName()), yazi: yazi.slice(0, 200), para: para, okundu: false });
    kutuYaz(c, uuid, l);
    p.send("§aMektup gönderildi: §f" + ad);

    var h = c.getServer().getEntity(uuid);

    if (h) h.send("§6Yeni mektup: §f" + p.getName() + " §7(!posta)");
}

function menuAc(c, p, sira)
{
    var l = kutu(c, p.getUniqueId()), m = l[sira], ui = mappet.createUI(c, "handler").background();

    ui.label("§6§lPOSTA KUTUSU §7" + (l.length ? (sira + 1) + "/" + l.length : "boş")).rx(0.5, -120).ry(0.5, -80).wh(240, 14);
    p.getStates().setNumber("rp_posta_sira", sira);

    if (m)
    {
        ui.text("§7Gönderen: §f" + m.kim + "\n§f" + m.yazi).rx(0.5, -120).ry(0.5, -58).wh(240, 70);
        ui.button("<").id("onceki").enabled(sira > 0).rx(0.5, -120).ry(0.5, 20).wh(30, 20);
        ui.button(m.para > 0 ? "§a" + m.para + " TL al ve sil" : "Sil").id("sil_" + m.an).rx(0.5, -80).ry(0.5, 20).wh(160, 20);
        ui.button(">").id("sonraki").enabled(sira < l.length - 1).rx(0.5, 90).ry(0.5, 20).wh(30, 20);

        if (!m.okundu) { m.okundu = true; kutuYaz(c, p.getUniqueId(), l); }
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast()), l = kutu(c, p.getUniqueId()), st = p.getStates(), sira = Math.floor(st.getNumber("rp_posta_sira"));

    if (son === "onceki" && sira > 0) menuAc(c, p, sira - 1);
    else if (son === "sonraki" && sira < l.length - 1) menuAc(c, p, sira + 1);
    else if (son.indexOf("sil_") === 0)
    {
        // Mektup sırasıyla değil kimliğiyle silinir: çift tık sıradaki okunmamış mektubu götürmesin
        var m = l.filter(function (k) { return "sil_" + k.an === son; })[0];

        if (!m) return;

        l.splice(l.indexOf(m), 1);
        kutuYaz(c, p.getUniqueId(), l);                             // önce sil, sonra parayı ver
        st.setNumber(PARA, st.getNumber(PARA) + m.para);

        if (m.para > 0) p.send("§a+" + m.para + " TL §7(" + m.kim + ")");

        menuAc(c, p, Math.max(0, Math.min(sira, l.length - 1)));
    }
}
