// envanter-yedegi.js: ölümde ve aralıklarla envanter yedeği; yetkili ekrandan geri yükler
// Tetikleyiciler: player_death -> olum, server_tick (Frequency 6000) -> aralik, player_chat -> main (!yedek <oyuncu>)

var KAYIT = "rp_yedek";            // liste burada, eşyalar rp_yedek.<an>.<parça> state'lerinde
var PARCA = 20000;                 // tek yazı 64 KB'ı aşarsa oyuncu dosyası kaydedilemez

// Türe göre saklanan yedek: düzenli yedekler ölüm yedeğini listeden itmesin
var EN_COK = { "ölüm": 3, "düzenli": 2, "yükleme öncesi": 1 };

function oku(p)
{
    try { return JSON.parse(String(p.getStates().getString(KAYIT)) || "[]"); }
    catch (e) { return []; }
}

function anahtar(k)
{
    return KAYIT + "." + k.an + ".";
}

// Yedeği siler, kalan listeyi kaydedip döndürür
function sil(p, l, k)
{
    var kalan = l.filter(function (q) { return q !== k; });

    p.getStates().resetMasked(anahtar(k) + "*");
    p.getStates().setString(KAYIT, JSON.stringify(kalan));

    return kalan;
}

function esyalariOku(p, k)
{
    var st = p.getStates(), yazi = "";

    for (var b = 0; st.has(anahtar(k) + b); b++) yazi += String(st.getString(anahtar(k) + b));

    try { return JSON.parse(yazi); }
    catch (e) { return null; }
}

function yedekle(p, sebep)
{
    var inv = p.getInventory(), esyalar = [];

    for (var i = 0; i < inv.size(); i++)
    {
        var e = inv.getStack(i);

        if (!e.isEmpty()) esyalar.push([i, String(e.serialize().stringify())]);
    }

    if (!esyalar.length) return;                           // boş envanteri saklama

    var st = p.getStates(), l = oku(p), son = l[l.length - 1], yazi = JSON.stringify(esyalar);
    var k = { an: Math.max(Date.now(), son ? son.an + 1 : 0), sebep: sebep, yuva: esyalar.length };

    for (var b = 0; b * PARCA < yazi.length; b++) st.setString(anahtar(k) + b, yazi.slice(b * PARCA, (b + 1) * PARCA));

    l.push(k);
    st.setString(KAYIT, JSON.stringify(l));

    var ayni = l.filter(function (q) { return q.sebep === sebep; });

    if (ayni.length > EN_COK[sebep]) sil(p, l, ayni[0]);
}

function olum(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) yedekle(p, "ölüm");             // eşyalar bu olaydan sonra yere düşer
}

// Frequency 6000 = beş dakikada bir
function aralik(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++) yedekle(hepsi.get(i), "düzenli");
}

function yetkili(p)
{
    return p.getStates().getNumber("rp_yetkili") === 1;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/);

    if (ek[0].toLowerCase() !== "!yedek") return;

    c.cancel();

    if (!yetkili(p)) { p.send("§cBu komut için yetkin yok."); return; }

    var h = ek[1] ? c.getServer().getPlayer(ek[1]) : null;

    if (!h) { p.send("§7Kullanım: §f!yedek <çevrimiçi oyuncu>"); return; }

    menuAc(c, p, h);
}

function menuAc(c, p, h)
{
    var l = oku(h), ui = mappet.createUI(c, "handler").background();

    mappet.set("yedek.hedef." + p.getUniqueId(), String(h.getName()));
    ui.label("§6§lYEDEKLER §f" + h.getName() + (l.length ? "" : " §7(yok)")).rx(0.5, -120).ry(0.5, -84).wh(240, 14);

    for (var i = l.length - 1, y = -64; i >= 0; i--, y += 24)
    {
        var dk = Math.round((Date.now() - l[i].an) / 60000);

        ui.label("§f" + dk + " dk önce §7" + l[i].sebep + ", " + l[i].yuva + " yuva").rx(0.5, -120).ry(0.5, y + 6).wh(160, 14);
        ui.button("Yükle").id("yukle_" + l[i].an).rx(0.5, 50).ry(0.5, y).wh(70, 20);
    }

    ui.label("§8Yükleme şimdiki envanterin yerine geçer.").rx(0.5, -120).ry(0.5, 86).wh(240, 14);
    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !yetkili(p)) return;

    var ad = mappet.get("yedek.hedef." + p.getUniqueId()), h = ad ? c.getServer().getPlayer(String(ad)) : null;
    var an = Number(String(ctx.getLast()).split("_")[1]);

    p.closeUI();

    if (!h) { p.send("§cOyuncu çıkmış."); return; }
    if (h.getHp() <= 0) { p.send("§cOyuncu ölüm ekranında: yeniden doğmasını bekle."); return; }

    yukle(p, h, an);
}

function yukle(p, h, an)
{
    var l = oku(h), k = l.filter(function (q) { return q.an === an; })[0], esyalar = k ? esyalariOku(h, k) : null;

    if (!esyalar) { p.send("§cBu yedek artık yok."); return; }

    sil(h, l, k);                                          // aynı yedek iki kez yüklenip eşya çoğaltmasın
    yedekle(h, "yükleme öncesi");                          // yanlış yükleme geri alınabilsin

    var inv = h.getInventory();

    inv.clear();
    esyalar.forEach(function (e) { inv.setStack(e[0], mappet.createItemNBT(e[1])); });
    h.send("§aEnvanterin bir yetkili tarafından geri yüklendi.");
    p.send("§a" + h.getName() + " envanteri geri yüklendi.");
    mappet.getLogger().warning("yedek: " + p.getName() + " " + h.getName() + " envanterini yukledi");
}
