// =====================================================================
//  KADIM CEVHER OCAGI v2 - 5 DAKIKALIK KAYNAK DAGITIMI (Mappet 1.12.2)
// ---------------------------------------------------------------------
//  Fonksiyonlar: main (menuyu acar), kaynakHandler (UI)
// ---------------------------------------------------------------------
//  v1'e gore:
//   - Panel 400x232: 1280x720 / 1080p "Auto" GUI olcegi (480x270) ve
//     telefon 20:9 ekranlara tam sigiyor (eski 560x320 kenarlardan tasiyordu).
//   - Gercek butonlar (dokunmatik + hover), kapat ikonu.
//   - Tiklamada menu bastan acilmiyor; sadece degisen katman guncelleniyor.
//   - Bekleme suresi menu acikken saniye saniye kendiliginden geri sayiyor.
//   - Durum yazisi artik oyuncu state'ine yazilmiyor (her tiklamada
//     state_changed tetiklenmesin diye bellekte tutuluyor).
//   - Itemler p.giveItem ile veriliyor: zirh/sol el slotlarina item
//     dusmesi hatasi giderildi, envanter doluysa yere birakiliyor.
// =====================================================================
 
var KAYNAK_CFG = {
    menuAdi: "KADIM CEVHER OCAGI",
    altBaslik: "BOSLUK EVRENI - 5 DAKIKALIK KAYNAK",
    beklemeSaniye: 300,
    stateAnahtar: "ko_son_kaynak_zaman", // gercek zaman (sn) - eski surumle ayni
    paketler: [
        { etiket: "ODUN",  id: "minecraft:log",        adet: 10, meta: 0, renk: 0xffe09f5a },
        { etiket: "TAS",   id: "minecraft:stone",      adet: 10, meta: 0, renk: 0xffcbd5e1 },
        { etiket: "KOMUR", id: "minecraft:coal",       adet: 10, meta: 0, renk: 0xffff6b6b },
        { etiket: "DEMIR", id: "minecraft:iron_ingot", adet: 10, meta: 0, renk: 0xfff8fafc },
        { etiket: "ELMAS", id: "minecraft:diamond",    adet: 10, meta: 0, renk: 0xff48cae4 }
    ]
};
 
var TEMA = {
    dis: 0xff050203, govde: 0xff0c0305, kart: 0xff160508, kartAcik: 0xff22080c,
    koyuKutu: 0xff080203, cizgi: 0xff591117, cizgiParlak: 0xffb51d29,
    koyuKirmizi: 0xff7a0d16, parlakKirmizi: 0xffff2e43,
    hazir: 0xff2ec4b6, hazirKoyu: 0xff114b46,
    beyaz: 0xfffff5f6, soluk: 0xffe0b1b6, silik: 0xff8f5d63, hata: 0xffff5c5c
};
 
var W = 400, H = 232;
var B_AL = { x: 8, y: 190, w: 384, h: 20 };
 
var DURUM = {};   // oyuncu -> son durum mesaji (bellekte)
var SAYAC = {};   // oyuncu -> geri sayim dongusu kimligi
 
// =====================================================================
//  YARDIMCILAR
// =====================================================================
function R(n) { return Math.round(n); }
function rgb(c) { return c & 0xffffff; }
function oyuncuAl(c) {
    try { var s = c.getSubject(); if (s && s.isPlayer()) return s; } catch (e) {}
    return null;
}
function ad(p) { try { return String(p.getName()); } catch (e) { return ""; } }
function mesaj(p, m) { try { p.send(m); } catch (e) {} }
 
var HARF = { " ": 4, "!": 2, "'": 2, "(": 4, ")": 4, ",": 2, ".": 2, ":": 2, ";": 2, "I": 4, "[": 4, "]": 4, "i": 2, "l": 3, "t": 4, "f": 5, "k": 5, "|": 2 };
function mGen(s) { s = String(s); var t = 0; for (var i = 0; i < s.length; i++) { var w = HARF[s.charAt(i)]; t += (w === undefined ? 6 : w); } return t; }
function kirp(s, maxW) { s = String(s); if (mGen(s) <= maxW) return s; while (s.length && mGen(s + "..") > maxW) s = s.substring(0, s.length - 1); return s + ".."; }
function yaz(g, s, x, y, renk, hiza) {
    if (hiza) g.text(String(s), R(x), R(y), renk, hiza, 0);
    else g.text(String(s), R(x), R(y), renk);
}
function kutu(g, x, y, w, h, renk) { if (w > 0 && h > 0) g.rect(R(x), R(y), R(w), R(h), renk); }
function cerceve(g, x, y, w, h, kenar, dolgu) { kutu(g, x, y, w, h, kenar); kutu(g, x + 1, y + 1, w - 2, h - 2, dolgu); }
function konum(comp, x, y, w, h) { comp.rx(0.5, R(x - W / 2)).ry(0.5, R(y - H / 2)).wh(R(w), R(h)); return comp; }
 
function simdiSn() { return Math.floor(Date.now() / 1000); }
// Bekleme zamani SUNUCU state'inde "<anahtar>_<uuid>" olarak tutulur:
// Mohist'te oyuncu state'i boyut degisiminde silinip tekrar alinabiliyordu.
var SS = null;
function ssAl(c) { try { var s = c.getServer().getStates(); if (s) SS = s; } catch (e) {} return SS; }
function sureAnahtar(p) { var u = ""; try { u = String(p.getUniqueId()); } catch (e) { u = ad(p); } return KAYNAK_CFG.stateAnahtar + "_" + u; }
function kalanSn(p) {
    var son = 0;
    try { if (SS && SS.has(sureAnahtar(p))) son = Number(SS.getNumber(sureAnahtar(p))); } catch (e0) {}
    if (!(son > 0)) { try { var st = p.getStates(); if (st.has(KAYNAK_CFG.stateAnahtar)) son = Number(st.getNumber(KAYNAK_CFG.stateAnahtar)); } catch (e) {} }
    if (!(son > 0)) return 0;
    var gecen = simdiSn() - son;
    if (gecen < 0 || gecen >= KAYNAK_CFG.beklemeSaniye) return 0;
    return KAYNAK_CFG.beklemeSaniye - gecen;
}
function sureYazi(sn) {
    sn = Math.max(0, Math.floor(sn));
    var s = sn % 60;
    return Math.floor(sn / 60) + "dk " + (s < 10 ? "0" : "") + s + "sn";
}
 
// =====================================================================
//  CIZIM
// =====================================================================
function cizArka(g, p) {
    kutu(g, 0, 0, W, H, TEMA.dis);
    kutu(g, 2, 2, W - 4, H - 4, TEMA.govde);
    kutu(g, 0, 0, W, 2, TEMA.parlakKirmizi);
    kutu(g, 0, H - 2, W, 2, TEMA.parlakKirmizi);
    g.gradient(4, 4, W - 8, 27, 0xff540810, 0xff120205);
    kutu(g, 4, 31, W - 8, 1, TEMA.parlakKirmizi);
    kutu(g, 8, 8, 2, 19, TEMA.parlakKirmizi);
    yaz(g, KAYNAK_CFG.menuAdi, 14, 8, TEMA.beyaz);
    yaz(g, KAYNAK_CFG.altBaslik, 14, 19, TEMA.parlakKirmizi);
    yaz(g, kirp(ad(p), 110), W - 26, 8, TEMA.beyaz, 1);
    yaz(g, "Her 5 dakikada bir", W - 26, 19, TEMA.silik, 1);
 
    // Sol kart: paket icerigi
    cerceve(g, 8, 36, 236, 150, TEMA.cizgi, TEMA.kart);
    yaz(g, "5 DAKIKALIK PAKET", 14, 41, TEMA.beyaz);
    yaz(g, KAYNAK_CFG.paketler.length + " cesit", 238, 41, TEMA.parlakKirmizi, 1);
    for (var i = 0; i < KAYNAK_CFG.paketler.length; i++) {
        var pk = KAYNAK_CFG.paketler[i], y = 54 + i * 26;
        cerceve(g, 14, y, 24, 24, TEMA.cizgi, TEMA.koyuKutu);
        kutu(g, 42, y, 196, 24, TEMA.kartAcik);
        kutu(g, 42, y, 3, 24, pk.renk);
        yaz(g, pk.etiket, 50, y + 8, TEMA.beyaz);
        yaz(g, "x" + pk.adet, 232, y + 8, pk.renk, 1);
    }
 
    // Sag kart: sayac + bilgi
    cerceve(g, 250, 36, 142, 150, TEMA.cizgi, TEMA.kart);
    yaz(g, "SAYAC", 256, 41, TEMA.beyaz);
    yaz(g, "EVREN BILGISI", 256, 112, TEMA.parlakKirmizi);
    yaz(g, "Bu evrende tas ve", 256, 126, TEMA.soluk);
    yaz(g, "odun yok. Her 5 dk", 256, 138, TEMA.soluk);
    yaz(g, "odun, tas, komur,", 256, 150, TEMA.soluk);
    yaz(g, "demir ve elmas al.", 256, 162, TEMA.soluk);
}
 
function cizDinamik(g, p) {
    var kalan = kalanSn(p), hazir = kalan <= 0;
    cerceve(g, 256, 54, 130, 48, hazir ? TEMA.hazir : TEMA.cizgiParlak, TEMA.koyuKutu);
    yaz(g, hazir ? "ALINABILIR" : "BEKLEMEDE", 321, 64, hazir ? TEMA.hazir : TEMA.parlakKirmizi, 0.5);
    yaz(g, hazir ? "Simdi al!" : sureYazi(kalan), 321, 82, hazir ? TEMA.beyaz : TEMA.hata, 0.5);
    if (!hazir) {
        var oran = 1 - kalan / KAYNAK_CFG.beklemeSaniye;
        kutu(g, 260, 96, 122, 2, TEMA.cizgi);
        kutu(g, 260, 96, 122 * oran, 2, TEMA.hazir);
    }
 
    var durum = DURUM[ad(p)] || "";
    var hataMi = durum.indexOf("Bekle") === 0 || durum.indexOf("HATA") === 0;
    var renk = durum ? (hataMi ? TEMA.hata : TEMA.hazir) : TEMA.soluk;
    cerceve(g, 8, 214, 384, 14, TEMA.kart, TEMA.kart);
    kutu(g, 8, 214, 3, 14, renk);
    yaz(g, kirp(durum || "5 dakikada bir 10'ar odun, tas, komur, demir ve elmas al.", 370), 15, 217, renk);
}
 
function butonAyarla(b, p) {
    if (!b) return;
    var kalan = kalanSn(p), hazir = kalan <= 0;
    b.label(hazir ? "KAYNAKLARI AL" : "BEKLE: " + sureYazi(kalan));
    b.background(rgb(hazir ? TEMA.hazirKoyu : TEMA.koyuKirmizi));
    b.color(rgb(hazir ? TEMA.beyaz : TEMA.soluk));
}
 
// =====================================================================
//  ARAYUZ
// =====================================================================
function kaynakMenusuAc(c, p) {
    var ui = mappet.createUI(c, "kaynakHandler").background();
    try { ui.transition("fade", 160); } catch (eT) {}
 
    cizArka(konum(ui.graphics().id("kk_bg"), 0, 0, W, H), p);
    cizDinamik(konum(ui.graphics().id("kk_dyn"), 0, 0, W, H), p);
 
    for (var i = 0; i < KAYNAK_CFG.paketler.length; i++) {
        var pk = KAYNAK_CFG.paketler[i], it = null;
        try { it = mappet.createItem(pk.id, pk.adet, pk.meta || 0); } catch (e1) {}
        if (!it) continue;
        var comp = ui.item(it);
        comp.enabled(false);
        konum(comp, 16, 56 + i * 26, 20, 20);
    }
 
    var b = ui.button("").id("kk_al");
    konum(b, B_AL.x, B_AL.y, B_AL.w, B_AL.h);
    b.hover("pulse").click("pulse");
    butonAyarla(b, p);
 
    konum(ui.icon("close").id("kk_kapat"), W - 21, 9, 16, 16);
 
    p.openUI(ui, true);
    if (kalanSn(p) > 0) geriSayimBaslat(c, p);
}
 
function guncelle(uc, p) {
    var g = uc.get("kk_dyn");
    if (!g) return false;
    g.removeAll();
    cizDinamik(g, p);
    butonAyarla(uc.get("kk_al"), p);
    return true;
}
 
// Menu acikken saniyede bir sayaci gunceller; menu kapaninca durur.
function geriSayimBaslat(c, p) {
    var oyuncu = ad(p), kimlik = Date.now() + Math.random();
    SAYAC[oyuncu] = kimlik;
    var tik = function (ev) {
        if (SAYAC[oyuncu] !== kimlik) return;
        ssAl(ev);
        var pl = null;
        try { pl = ev.getServer().getPlayer(oyuncu); } catch (e) {}
        var uc = null;
        try { uc = pl ? pl.getUIContext() : null; } catch (e2) {}
        if (!uc || uc.isClosed() || !guncelle(uc, pl)) { delete SAYAC[oyuncu]; return; }
        uc.sendToPlayer();
        if (kalanSn(pl) > 0) ev.scheduleScript(20, tik);
        else delete SAYAC[oyuncu];
    };
    c.scheduleScript(20, tik);
}
 
function kaynakHandler(c) {
    ssAl(c);
    var p = oyuncuAl(c);
    if (!p) return;
    var uc = p.getUIContext();
    if (!uc) return;
    if (uc.isClosed()) { delete SAYAC[ad(p)]; return; }
 
    var last = String(uc.getLast() || "");
    if (last === "kk_kapat") { p.closeUI(); return; }
    if (last !== "kk_al") return;
 
    var oyuncu = ad(p);
    var kalan = kalanSn(p);
    if (kalan > 0) {
        DURUM[oyuncu] = "Bekle: " + sureYazi(kalan) + " sonra tekrar alabilirsin.";
        guncelle(uc, p);
        return;
    }
 
    var dusen = 0;
    for (var i = 0; i < KAYNAK_CFG.paketler.length; i++) {
        var pk = KAYNAK_CFG.paketler[i], it = null;
        try { it = mappet.createItem(pk.id, pk.adet, pk.meta || 0); } catch (e1) {}
        if (!it) continue;
        if (!yerVar(p, it)) dusen++;
        p.giveItem(it, false, true); // envanter doluysa yere birakir
    }
    try { SS.setNumber(sureAnahtar(p), simdiSn()); } catch (eS) {}
 
    DURUM[oyuncu] = "Paket alindi!" + (dusen > 0 ? " (Envanter dolu: " + dusen + " cesit yere dustu)" : "");
    mesaj(p, "§4§l[" + KAYNAK_CFG.menuAdi + "] §f5 dakikalik kaynak paketin verildi!");
    try { var pos = p.getPosition(); p.playSound("minecraft:entity.player.levelup", pos.x, pos.y, pos.z, 0.6, 1.4); } catch (eSnd) {}
    guncelle(uc, p);
    geriSayimBaslat(c, p);
}
 
// Sadece ana envanter (0-35) kontrol edilir: bilgi mesaji icin.
function yerVar(p, it) {
    try {
        var inv = p.getInventory(), lazim = it.getCount(), max = it.getMaxCount(), id = String(it.getItem().getId()), meta = it.getMeta();
        for (var i = 0; i < 36 && lazim > 0; i++) {
            var s = inv.getStack(i);
            if (!s || s.isEmpty()) lazim -= max;
            else if (String(s.getItem().getId()) === id && s.getMeta() === meta && !s.hasData()) lazim -= (max - s.getCount());
        }
        return lazim <= 0;
    } catch (e) { return true; }
}
 
function main(c) {
    ssAl(c);
    var p = oyuncuAl(c);
    if (!p) { try { c.send("§cBu menu sadece oyuncular tarafindan acilabilir."); } catch (e) {} return; }
    kaynakMenusuAc(c, p);
}
 