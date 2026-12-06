// =====================================================================
//  GECE PAZARI v2 - MARKET MENUSU (Mappet 1.12.2) [MOR & SIYAH / STOKLU]
// ---------------------------------------------------------------------
//  Fonksiyonlar: main (menuyu acar), marketHandler (UI)
//  Veri: sunucu state "kanli_orman_market_v1" (yonetim paneliyle ortak)
// ---------------------------------------------------------------------
//  v1'e gore:
//   - Panel 416x232: 1080p/720p "Auto" GUI olcegi ve telefon 20:9'a sigiyor
//     (eski 640x360 Auto olcekte ekrandan tasiyordu).
//   - Gercek butonlar (dokunmatik + hover) ve kapat ikonu.
//   - Tiklamada menu bastan acilmiyor; sadece degisen katmanlar gonderiliyor.
//   - Secili slot ve durum yazisi state yerine bellekte (state_changed spami yok).
//   - Satin alirken urun, ekranda gorduguyle ayni mi kontrol ediliyor
//     (yonetici o sirada slotu degistirdiyse yanlis urun/fiyat alinmaz).
//   - Zumrut sayma/dusme ve yer kontrolu sadece ana envanter + sol el
//     (eskiden zirh slotlarina item yerlestirilebiliyordu).
//   - Yonetim paneli item'i tam NBT ile (snbt) kaydediyor; varsa o kullaniliyor.
// =====================================================================

var MARKET_CFG = {
    marketAdi: "GECE PAZARI",
    altBaslik: "CREEPYPASTA KARANLIK KARABORSASI",
    kayitAnahtari: "kanli_orman_market_v1",
    slotSayisi: 10,
    varsayilanStok: 3,
    zumrutId: "minecraft:diamond"
};

var TEMA = {
    dis: 0xff050308, govde: 0xff0b0614, kart: 0xff140a24, kartAcik: 0xff1f0e38,
    koyuKutu: 0xff080410, cizgi: 0xff4a1d7a, cizgiParlak: 0xff9d4edd,
    morKoyu: 0xff5a189a, parlakMor: 0xffc77dff, zumrut: 0xff37d67a, zumrutKoyu: 0xff124227,
    beyaz: 0xfff5f0ff, soluk: 0xffc4b5df, silik: 0xff7b689c, hata: 0xffff5c5c
};

var W = 416, H = 232;
var SLOT = [];
for (var i0 = 0; i0 < MARKET_CFG.slotSayisi; i0++) {
    SLOT.push({ x: 13 + (i0 % 2) * 99, y: 53 + Math.floor(i0 / 2) * 28, w: 97, h: 26 });
}
var B_AL = { x: 226, y: 168, w: 176, h: 22 };

var SECIM = {};  // oyuncu -> secili slot index
var DURUM = {};  // oyuncu -> durum mesaji
var GORULEN = {}; // oyuncu -> ekranda gosterilen urunun imzasi

// =====================================================================
//  YARDIMCILAR
// =====================================================================
function R(n) { return Math.round(n); }
function rgb(c) { return c & 0xffffff; }
function oyuncuAl(c) { try { var s = c.getSubject(); if (s && s.isPlayer()) return s; } catch (e) {} return null; }
function ad(p) { try { return String(p.getName()); } catch (e) { return ""; } }
function mesaj(p, m) { try { p.send(m); } catch (e) {} }
function sayi(v, def) { if (v === null || v === undefined || v === "") return def; var n = Number(v); return isNaN(n) ? def : n; }

var HARF = { " ": 4, "!": 2, "'": 2, "(": 4, ")": 4, ",": 2, ".": 2, ":": 2, ";": 2, "I": 4, "[": 4, "]": 4, "i": 2, "l": 3, "t": 4, "f": 5, "k": 5, "|": 2 };
function mGen(s) { s = String(s); var t = 0; for (var i = 0; i < s.length; i++) { var w = HARF[s.charAt(i)]; t += (w === undefined ? 6 : w); } return t; }
function kirp(s, maxW) { s = String(s); if (mGen(s) <= maxW) return s; while (s.length && mGen(s + "..") > maxW) s = s.substring(0, s.length - 1); return s + ".."; }
function yaz(g, s, x, y, renk, hiza) { if (hiza) g.text(String(s), R(x), R(y), renk, hiza, 0); else g.text(String(s), R(x), R(y), renk); }
function kutu(g, x, y, w, h, renk) { if (w > 0 && h > 0) g.rect(R(x), R(y), R(w), R(h), renk); }
function cerceve(g, x, y, w, h, kenar, dolgu) { kutu(g, x, y, w, h, kenar); kutu(g, x + 1, y + 1, w - 2, h - 2, dolgu); }
function konum(comp, x, y, w, h) { comp.rx(0.5, R(x - W / 2)).ry(0.5, R(y - H / 2)).wh(R(w), R(h)); return comp; }

// =====================================================================
//  VERI (yonetim paneliyle ayni format)
// =====================================================================
function bosSlot(i) { return { slot: i + 1, dolu: false, fiyat: 10, stok: 0, id: "", ad: "Bos Slot", adet: 1, meta: 0, nbt: "", snbt: "" }; }

function slotNormalize(s, i) {
    var b = bosSlot(i);
    if (!s || typeof s !== "object") return b;
    b.dolu = !!s.dolu;
    b.fiyat = Math.min(999999, Math.max(1, Math.floor(sayi(s.fiyat, 10))));
    b.stok = Math.min(999999, Math.max(0, Math.floor(sayi(s.stok, b.dolu ? MARKET_CFG.varsayilanStok : 0))));
    b.id = s.id ? String(s.id) : "";
    b.ad = s.ad ? String(s.ad) : (b.dolu ? b.id : "Bos Slot");
    b.adet = Math.max(1, Math.floor(sayi(s.adet, 1)));
    b.meta = Math.max(0, Math.floor(sayi(s.meta, 0)));
    b.nbt = s.nbt ? String(s.nbt) : "";
    b.snbt = s.snbt ? String(s.snbt) : "";
    if (!b.id) return bosSlot(i);
    return b;
}

function veriOku(c) {
    var out = [];
    for (var i = 0; i < MARKET_CFG.slotSayisi; i++) out.push(bosSlot(i));
    var ham = "";
    try { var st = c.getServer().getStates(); if (st.has(MARKET_CFG.kayitAnahtari)) ham = String(st.getString(MARKET_CFG.kayitAnahtari)); } catch (e) {}
    if (!ham) return { marketAdi: MARKET_CFG.marketAdi, paraBirimi: MARKET_CFG.zumrutId, slotlar: out };
    try {
        var obj = JSON.parse(ham);
        if (obj && obj.slotlar) for (var j = 0; j < MARKET_CFG.slotSayisi; j++) out[j] = slotNormalize(obj.slotlar[j], j);
    } catch (eP) {}
    return { marketAdi: MARKET_CFG.marketAdi, paraBirimi: MARKET_CFG.zumrutId, slotlar: out };
}

function veriKaydet(c, veri) {
    try { c.getServer().getStates().setString(MARKET_CFG.kayitAnahtari, JSON.stringify(veri)); return true; } catch (e) { return false; }
}

function imza(s) { return s && s.dolu ? [s.id, s.meta, s.adet, s.fiyat, s.snbt || s.nbt].join("|") : ""; }

function itemOlustur(s) {
    if (!s || !s.dolu || !s.id) return null;
    var it = null;
    if (s.snbt) {
        try { it = mappet.createItemNBT(s.snbt); } catch (e0) { it = null; }
        if (it && !it.isEmpty()) { it.setCount(Math.max(1, s.adet)); return it; }
    }
    try { it = mappet.createItem(s.id, Math.max(1, s.adet), Math.max(0, s.meta)); } catch (e1) { return null; }
    if (!it || it.isEmpty()) return null;
    if (s.nbt) {
        try { var js = JSON.parse(s.nbt); if (js) it.setData(mappet.createCompoundFromJS(js)); } catch (e2) {}
    }
    return it;
}

// =====================================================================
//  ENVANTER (0-35 ana envanter, 40 sol el; 36-39 zirh dokunulmaz)
// =====================================================================
var PARA_SLOTLARI = (function () { var a = []; for (var i = 0; i < 36; i++) a.push(i); a.push(40); return a; })();

function idOf(s) { try { return (s && !s.isEmpty()) ? String(s.getItem().getId()) : ""; } catch (e) { return ""; } }

function zumrutSay(p) {
    var t = 0;
    try {
        var inv = p.getInventory(), n = inv.size();
        for (var k = 0; k < PARA_SLOTLARI.length; k++) {
            var i = PARA_SLOTLARI[k];
            if (i >= n) continue;
            var s = inv.getStack(i);
            if (idOf(s) === MARKET_CFG.zumrutId) t += s.getCount();
        }
    } catch (e) {}
    return t;
}

function zumrutDus(p, miktar) {
    if (zumrutSay(p) < miktar) return false;
    var kalan = miktar;
    var inv = p.getInventory(), n = inv.size();
    for (var k = 0; k < PARA_SLOTLARI.length && kalan > 0; k++) {
        var i = PARA_SLOTLARI[k];
        if (i >= n) continue;
        var s = inv.getStack(i);
        if (idOf(s) !== MARKET_CFG.zumrutId) continue;
        var adet = s.getCount();
        if (adet > kalan) { s.setCount(adet - kalan); inv.setStack(i, s); kalan = 0; }
        else { kalan -= adet; inv.removeStack(i); }
    }
    return kalan === 0;
}

function yerVar(p, it) {
    try {
        var inv = p.getInventory(), lazim = it.getCount(), max = it.getMaxCount(), id = idOf(it), meta = it.getMeta();
        for (var i = 0; i < 36 && lazim > 0; i++) {
            var s = inv.getStack(i);
            if (!s || s.isEmpty()) lazim -= max;
            else if (idOf(s) === id && s.getMeta() === meta && !s.hasData() && !it.hasData()) lazim -= Math.max(0, max - s.getCount());
        }
        return lazim <= 0;
    } catch (e) { return false; }
}

// =====================================================================
//  CIZIM
// =====================================================================
function cizArka(g) {
    kutu(g, 0, 0, W, H, TEMA.dis);
    kutu(g, 2, 2, W - 4, H - 4, TEMA.govde);
    kutu(g, 0, 0, W, 2, TEMA.parlakMor);
    kutu(g, 0, H - 2, W, 2, TEMA.parlakMor);
    g.gradient(4, 4, W - 8, 27, 0xff3c096c, 0xff0c0418);
    kutu(g, 4, 31, W - 8, 1, TEMA.parlakMor);
    kutu(g, 8, 8, 2, 19, TEMA.parlakMor);
    yaz(g, MARKET_CFG.marketAdi, 14, 8, TEMA.beyaz);
    yaz(g, MARKET_CFG.altBaslik, 14, 19, TEMA.parlakMor);

    cerceve(g, 8, 36, 206, 160, TEMA.cizgi, TEMA.kart);
    yaz(g, "GECE SLOTLARI", 14, 41, TEMA.beyaz);
    cerceve(g, 220, 36, 188, 160, TEMA.cizgi, TEMA.kart);
    yaz(g, "URUN DETAYI", 226, 41, TEMA.beyaz);
    cerceve(g, 226, 54, 28, 28, TEMA.cizgiParlak, TEMA.koyuKutu);
}

function cizUst(g, p) {
    yaz(g, kirp(ad(p), 120), W - 26, 8, TEMA.beyaz, 1);
    yaz(g, "Elmas: " + zumrutSay(p), W - 26, 19, TEMA.zumrut, 1);
}

function cizDetay(g, p, veri) {
    var idx = SECIM[ad(p)] || 0, s = veri.slotlar[idx], para = zumrutSay(p);
    yaz(g, "SLOT #" + (idx + 1), 402, 41, TEMA.parlakMor, 1);
    if (!s.dolu) {
        yaz(g, "Bu slot su an bos.", 260, 60, TEMA.soluk);
        yaz(g, "Baska bir slot sec.", 260, 72, TEMA.silik);
        return;
    }
    yaz(g, kirp(s.ad, 142), 260, 58, TEMA.beyaz);
    yaz(g, "Paket: x" + s.adet, 260, 70, TEMA.silik);
    yaz(g, "Fiyat", 228, 92, TEMA.silik);
    yaz(g, s.fiyat + " Elmas", 400, 92, TEMA.zumrut, 1);
    yaz(g, "Stok", 228, 106, TEMA.silik);
    yaz(g, s.stok > 0 ? s.stok + " adet" : "TUKENDI", 400, 106, s.stok > 0 ? TEMA.parlakMor : TEMA.hata, 1);
    yaz(g, "Sende", 228, 120, TEMA.silik);
    yaz(g, para + " Elmas", 400, 120, para >= s.fiyat ? TEMA.zumrut : TEMA.hata, 1);
    kutu(g, 226, 134, 176, 1, TEMA.cizgi);
    var d = s.stok <= 0 ? "Stok tukendi" : (para >= s.fiyat ? "Satin alinabilir" : "Yetersiz elmas (" + (s.fiyat - para) + " eksik)");
    yaz(g, d, 314, 144, s.stok > 0 && para >= s.fiyat ? TEMA.zumrut : TEMA.hata, 0.5);
}

function cizDurum(g, p) {
    var d = DURUM[ad(p)] || "";
    var kotu = /Yetersiz|HATA|bos|tukendi|degisti|yer yok/i.test(d);
    var renk = d ? (kotu ? TEMA.hata : TEMA.zumrut) : TEMA.soluk;
    cerceve(g, 8, 200, 400, 24, TEMA.kart, TEMA.kart);
    kutu(g, 8, 200, 3, 24, renk);
    yaz(g, kirp(d || "Soldan bir slot sec, sonra SATIN AL'a bas.", 386), 15, 208, renk);
}

function slotButonu(b, s, secili) {
    if (!b) return;
    var stokVar = s.dolu && s.stok > 0;
    b.label(kirp((s.dolu ? s.ad : "- bos -"), 88));
    b.background(rgb(secili ? TEMA.morKoyu : (stokVar ? TEMA.kartAcik : TEMA.koyuKutu)));
    b.color(rgb(secili ? TEMA.beyaz : (s.dolu ? (stokVar ? TEMA.soluk : TEMA.hata) : TEMA.silik)));
}

function alButonu(b, p, veri) {
    if (!b) return;
    var s = veri.slotlar[SECIM[ad(p)] || 0], aktif = s.dolu && s.stok > 0 && zumrutSay(p) >= s.fiyat;
    b.label(!s.dolu ? "SLOT BOS" : (s.stok <= 0 ? "STOK TUKENDI" : "SATIN AL (" + s.fiyat + " ELMAS)"));
    b.background(rgb(aktif ? TEMA.zumrutKoyu : TEMA.koyuKutu));
    b.color(rgb(aktif ? TEMA.beyaz : TEMA.silik));
}

function onizleme(comp, s) {
    if (!comp) return;
    var it = itemOlustur(s);
    if (it) { comp.stack(it); comp.visible(true); }
    else comp.visible(false);
}

// =====================================================================
//  ARAYUZ
// =====================================================================
function marketMenusuAc(c, p) {
    var oyuncu = ad(p);
    if (!(SECIM[oyuncu] >= 0 && SECIM[oyuncu] < MARKET_CFG.slotSayisi)) SECIM[oyuncu] = 0;
    DURUM[oyuncu] = "";
    var veri = veriOku(c);
    GORULEN[oyuncu] = imza(veri.slotlar[SECIM[oyuncu]]);

    var ui = mappet.createUI(c, "marketHandler").background();
    try { ui.transition("fade", 160); } catch (eT) {}

    cizArka(konum(ui.graphics().id("km_bg"), 0, 0, W, H));
    cizUst(konum(ui.graphics().id("km_ust"), 0, 0, W, H), p);
    cizDetay(konum(ui.graphics().id("km_detay"), 0, 0, W, H), p, veri);
    cizDurum(konum(ui.graphics().id("km_durum"), 0, 0, W, H), p);

    var on = ui.item(mappet.createItem("minecraft:stone")).id("km_item");
    on.enabled(false);
    konum(on, 228, 56, 24, 24);
    onizleme(on, veri.slotlar[SECIM[oyuncu]]);

    for (var i = 0; i < SLOT.length; i++) {
        var r = SLOT[i], b = ui.button("").id("km_s" + i);
        konum(b, r.x, r.y, r.w, r.h);
        b.hover("pulse");
        slotButonu(b, veri.slotlar[i], i === SECIM[oyuncu]);
    }

    var ba = ui.button("").id("km_al");
    konum(ba, B_AL.x, B_AL.y, B_AL.w, B_AL.h);
    ba.hover("pulse").click("pulse");
    alButonu(ba, p, veri);

    konum(ui.icon("close").id("km_kapat"), W - 21, 9, 16, 16);
    p.openUI(ui, true);
}

function yenidenCiz(uc, id, fn) {
    var g = uc.get(id);
    if (!g) return;
    g.removeAll();
    fn(g);
}

function guncelle(c, uc, p, veri, eskiSecim) {
    var oyuncu = ad(p), idx = SECIM[oyuncu] || 0;
    GORULEN[oyuncu] = imza(veri.slotlar[idx]);
    yenidenCiz(uc, "km_ust", function (g) { cizUst(g, p); });
    yenidenCiz(uc, "km_detay", function (g) { cizDetay(g, p, veri); });
    yenidenCiz(uc, "km_durum", function (g) { cizDurum(g, p); });
    onizleme(uc.get("km_item"), veri.slotlar[idx]);
    if (eskiSecim === undefined) {
        for (var i = 0; i < SLOT.length; i++) slotButonu(uc.get("km_s" + i), veri.slotlar[i], i === idx);
    } else if (eskiSecim !== idx) {
        slotButonu(uc.get("km_s" + eskiSecim), veri.slotlar[eskiSecim], false);
        slotButonu(uc.get("km_s" + idx), veri.slotlar[idx], true);
    }
    alButonu(uc.get("km_al"), p, veri);
}

function marketHandler(c) {
    var p = oyuncuAl(c);
    if (!p) return;
    var uc = p.getUIContext();
    if (!uc || uc.isClosed()) return;
    var last = String(uc.getLast() || ""), oyuncu = ad(p);

    if (last === "km_kapat") { p.closeUI(); return; }

    if (last.indexOf("km_s") === 0) {
        var yeni = Number(last.substring(4));
        if (isNaN(yeni) || yeni < 0 || yeni >= MARKET_CFG.slotSayisi) return;
        var eski = SECIM[oyuncu] || 0;
        SECIM[oyuncu] = yeni;
        DURUM[oyuncu] = "Slot #" + (yeni + 1) + " secildi.";
        guncelle(c, uc, p, veriOku(c), eski);
        return;
    }

    if (last !== "km_al") return;

    var veri = veriOku(c), idx = SECIM[oyuncu] || 0, s = veri.slotlar[idx];
    var pre = "§5§l[" + MARKET_CFG.marketAdi + "] ";

    if (imza(s) !== GORULEN[oyuncu]) {
        DURUM[oyuncu] = "Urun az once degisti, bilgileri kontrol edip tekrar bas.";
    } else if (!s.dolu) {
        DURUM[oyuncu] = "Bu slot bos, satin alinamaz!";
    } else if (s.stok <= 0) {
        DURUM[oyuncu] = "Stok tukendi! Bu urunden kalmadi.";
    } else if (zumrutSay(p) < s.fiyat) {
        DURUM[oyuncu] = "Yetersiz elmas! Gereken: " + s.fiyat + " Zumrut.";
    } else {
        var it = itemOlustur(s);
        if (!it) {
            DURUM[oyuncu] = "HATA: Urun olusturulamadi.";
        } else if (!yerVar(p, it)) {
            DURUM[oyuncu] = "HATA: Envanterinde yeterli yer yok!";
        } else if (!zumrutDus(p, s.fiyat)) {
            DURUM[oyuncu] = "HATA: Elmas dusulemedi.";
        } else {
            p.giveItem(it, false, true);
            s.stok = Math.max(0, s.stok - 1);
            veriKaydet(c, veri);
            DURUM[oyuncu] = kirp(s.ad, 120) + " alindi! Kalan stok: " + s.stok;
            mesaj(p, pre + "§fSatin alindi: §d" + s.ad + " §7(§a-" + s.fiyat + " Zmr§7, Stok: §d" + s.stok + "§7)");
            try { var pos = p.getPosition(); p.playSound("minecraft:entity.experience_orb.pickup", pos.x, pos.y, pos.z, 0.7, 1.2); } catch (eS) {}
        }
    }
    guncelle(c, uc, p, veri);
}

function main(c) {
    var p = oyuncuAl(c);
    if (!p) { try { c.send("§cBu menu sadece oyuncular tarafindan acilabilir."); } catch (e) {} return; }
    marketMenusuAc(c, p);
}