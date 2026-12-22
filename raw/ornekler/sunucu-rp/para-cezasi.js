// para-cezasi.js: polis menüden ceza yazar; ceza borç olarak durur, gecikince büyür
// Tetikleyici: player_chat -> main   Komutlar: !cezayaz <oyuncu> (polis), !cezalar

var PARA = "rp_para", KASA = "rp_kasa";     // ödenen ceza sunucu state'indeki kasaya gider
var GECIKME_GUN = 3, GECIKME_ORANI = 0.5;   // üç gün sonra bir kez yüzde elli artar

var EN_COK = 20;                            // bir oyuncunun ödenmemiş cezası bundan çok olamaz

var TARIFE = [
    { ad: "Hız sınırı",        tutar: 250 },
    { ad: "Hatalı park",       tutar: 100 },
    { ad: "Ehliyetsiz sürüş",  tutar: 500 },
    { ad: "Kamu malına zarar", tutar: 800 }
];

function polis(p)
{
    return String(p.getStates().getString("rp_meslek")) === "polis" && p.getStates().getNumber("rp_mesai") === 1;
}

function oku(p)
{
    try { return JSON.parse(String(p.getStates().getString("rp_cezalar")) || "[]"); }
    catch (e) { return []; }
}

function yaz(p, l)
{
    p.getStates().setString("rp_cezalar", JSON.stringify(l));
}

function borc(k)
{
    return Date.now() - k.an > GECIKME_GUN * 86400000 ? Math.floor(k.tutar * (1 + GECIKME_ORANI)) : k.tutar;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/), komut = ek[0].toLowerCase();

    if (komut !== "!cezayaz" && komut !== "!cezalar") return;

    c.cancel();

    if (komut === "!cezalar") { odemeMenusu(c, p); return; }
    if (!polis(p)) { p.send("§cYalnız mesaideki polis ceza yazabilir."); return; }

    var h = ek[1] ? c.getServer().getPlayer(ek[1]) : null;

    if (!h || h.isSame(p)) { p.send("§7Kullanım: §f!cezayaz <oyuncu>"); return; }

    yazmaMenusu(c, p, h);
}

function yazmaMenusu(c, p, h)
{
    var ui = mappet.createUI(c, "yazHandler").background();

    mappet.set("ceza.hedef." + p.getUniqueId(), String(h.getUniqueId()));
    ui.label("§6§lCEZA YAZ: §f" + h.getName() + " §7(" + oku(h).length + " ödenmemiş)").rx(0.5, -110).ry(0.5, -80).wh(220, 14);

    TARIFE.forEach(function (t, i)
    {
        ui.button(t.ad + " §7" + t.tutar + " TL").id("yaz_" + i).rx(0.5, -110).ry(0.5, -58 + i * 24).wh(220, 20);
    });

    p.openUI(ui);
}

function yazHandler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !polis(p)) return;

    var t = TARIFE[parseInt(String(ctx.getLast()).split("_")[1], 10)], anahtar = "ceza.hedef." + p.getUniqueId(), uuid = mappet.get(anahtar);

    if (!t || !uuid) return;

    mappet.set(anahtar, null);                                     // çift tık iki ceza yazmasın
    p.closeUI();

    var h = c.getServer().getEntity(String(uuid));

    if (!h) { p.send("§cOyuncu çıkmış."); return; }

    var l = oku(h), son = l[l.length - 1];

    if (l.length >= EN_COK) { p.send("§cBu oyuncunun ödenmemiş " + EN_COK + " cezası var."); return; }

    // an aynı zamanda kimliktir: aynı anda yazılan iki ceza çakışmasın
    l.push({ an: Math.max(Date.now(), son ? son.an + 1 : 0), ad: t.ad, tutar: t.tutar, polis: String(p.getName()) });
    yaz(h, l);
    p.send("§aCeza yazıldı: " + t.ad);
    h.send("§c" + p.getName() + " ceza yazdı: §f" + t.ad + " §c" + t.tutar + " TL §7(ödemek için §f!cezalar§7)");
}

function odemeMenusu(c, p)
{
    var l = oku(p), ui = mappet.createUI(c, "odeHandler").background();

    ui.label("§6§lCEZALARIM §7" + (l.length ? l.length : "yok")).rx(0.5, -120).ry(0.5, -90).wh(240, 14);

    for (var i = 0; i < Math.min(l.length, 6); i++)
    {
        ui.label("§f" + l[i].ad + " §c" + borc(l[i]) + " TL").rx(0.5, -120).ry(0.5, -64 + i * 24).wh(160, 14);
        ui.button("Öde").id("ode_" + l[i].an).rx(0.5, 60).ry(0.5, -70 + i * 24).wh(60, 20);
    }

    p.openUI(ui);
}

function odeHandler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var an = Number(String(ctx.getLast()).split("_")[1]), l = oku(p), k = l.filter(function (q) { return q.an === an; })[0], st = p.getStates();

    if (!k) return;

    var tutar = borc(k);

    if (st.getNumber(PARA) < tutar) { p.send("§cYetersiz para: " + tutar + " TL gerekiyor."); return; }

    yaz(p, l.filter(function (q) { return q !== k; }));
    st.setNumber(PARA, st.getNumber(PARA) - tutar);
    c.getServer().getStates().add(KASA, tutar);
    p.send("§aCeza ödendi: " + k.ad);
    odemeMenusu(c, p);
}
