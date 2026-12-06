// =====================================================================
//  GECE PAZARI v2 - YONETIM PANELI (Mappet 1.12.2) [MOR & SIYAH / STOKLU]
// ---------------------------------------------------------------------
//  Fonksiyonlar: main (paneli acar), yonetimHandler (UI)
//  Veri: sunucu state "kanli_orman_market_v1" (market ile ortak)
// ---------------------------------------------------------------------
//  v1'e gore:
//   - YETKI KONTROLU: sadece OP'lar (veya YETKILILER listesi) acabilir ve
//     buton kullanabilir. Eskiden paneli acabilen herkes fiyat/stok
//     degistirebiliyordu.
//   - Panel 416x232 (Auto GUI olcegi + telefon uyumlu), gercek butonlar.
//   - Tiklamada panel bastan acilmiyor; sadece degisen katmanlar gonderiliyor.
//   - Secili slot / durum yazisi state yerine bellekte.
//   - Eldeki item tam NBT ile (snbt) kaydediliyor: buyu, isim, lore vs.
//     birebir korunuyor (eski JSON yontemi NBT tiplerini bozabiliyordu).
//   - "KAYDET" butonu kaldirildi: her degisiklik zaten aninda kaydediliyordu.
// =====================================================================

var PANEL_CFG = {
    marketAdi: "GECE PAZARI",
    altBaslik: "YONETIM PANELI",
    kayitAnahtari: "kanli_orman_market_v1",
    slotSayisi: 10,
    varsayilanFiyat: 10,
    varsayilanStok: 3
};

// OP olmayan ama paneli kullanabilecek oyuncular (kucuk/buyuk harf fark etmez)
var YETKILILER = [];

var TEMA = {
    dis: 0xff050308, govde: 0xff0b0614, kart: 0xff140a24, kartAcik: 0xff1f0e38,
    koyuKutu: 0xff080410, cizgi: 0xff4a1d7a, cizgiParlak: 0xff9d4edd,
    morKoyu: 0xff5a189a, parlakMor: 0xffc77dff, zumrut: 0xff37d67a, zumrutKoyu: 0xff124227,
    beyaz: 0xfff5f0ff, soluk: 0xffc4b5df, silik: 0xff7b689c, uyari: 0xffffb84d, hata: 0xffff5c5c
};

var W = 416, H = 232;
var SLOT = [];
for (var i0 = 0; i0 < PANEL_CFG.slotSayisi; i0++) {
    SLOT.push({ x: 13 + (i0 % 2) * 99, y: 53 + Math.floor(i0 / 2) * 28, w: 97, h: 26 });
}

// Buton tanimlari: id -> { x,y,w,h, etiket, tur, deger }
var BTN = [
    { id: "ky_elde", x: 226, y: 88, w: 112, h: 18, et: "ELDEKI ITEMI KOY", arka: 0x5a189a },
    { id: "ky_bos", x: 342, y: 88, w: 60, h: 18, et: "TEMIZLE", arka: 0x3a1020 }
];
(function () {
    var f = [["+1", 1], ["+5", 5], ["+10", 10], ["-1", -1], ["-5", -5], ["=10", "=10"]];
    var s = [["+1", 1], ["+3", 3], ["+5", 5], ["-1", -1], ["-3", -3], ["=3", "=3"]];
    for (var i = 0; i < 6; i++) {
        BTN.push({ id: "ky_f" + i, x: 226 + i * 29.6, y: 126, w: 28, h: 16, et: f[i][0], tur: "fiyat", deger: f[i][1], arka: f[i][1] > 0 ? 0x124227 : (f[i][1] < 0 ? 0x1f0e38 : 0x5a189a) });
        BTN.push({ id: "ky_k" + i, x: 226 + i * 29.6, y: 162, w: 28, h: 16, et: s[i][0], tur: "stok", deger: s[i][1], arka: s[i][1] > 0 ? 0x5a189a : (s[i][1] < 0 ? 0x1f0e38 : 0x3a1020) });
    }
})();
var BTN_ID = {};
for (var b0 = 0; b0 < BTN.length; b0++) BTN_ID[BTN[b0].id] = BTN[b0];

var SECIM = {};
var DURUM = {};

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

// OP kontrolu: Mappet'te isOperator yok; Minecraft oyuncusunun komut yetkisine bakilir.
function yetkiliMi(p) {
    var a = ad(p).toLowerCase();
    for (var i = 0; i < YETKILILER.length; i++) if (String(YETKILILER[i]).toLowerCase() === a) return true;
    try {
        var mp = p.getMinecraftPlayer();
        if (typeof mp.canUseCommand === "function") return !!mp.canUseCommand(2, "mp"); // gelistirme ortami
        return !!mp.func_70003_b(2, "mp"); // normal oyun (obfuscated isim)
    } catch (e) {}
    return false;
}

// =====================================================================
//  VERI
// =====================================================================
function bosSlot(i) { return { slot: i + 1, dolu: false, fiyat: PANEL_CFG.varsayilanFiyat, stok: 0, id: "", ad: "Bos Slot", adet: 1, meta: 0, nbt: "", snbt: "" }; }

function slotNormalize(s, i) {
    var b = bosSlot(i);
    if (!s || typeof s !== "object") return b;
    b.dolu = !!s.dolu;
    b.fiyat = Math.min(999999, Math.max(1, Math.floor(sayi(s.fiyat, PANEL_CFG.varsayilanFiyat))));
    b.stok = Math.min(999999, Math.max(0, Math.floor(sayi(s.stok, b.dolu ? PANEL_CFG.varsayilanStok : 0))));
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
    for (var i = 0; i < PANEL_CFG.slotSayisi; i++) out.push(bosSlot(i));
    var ham = "";
    try { var st = c.getServer().getStates(); if (st.has(PANEL_CFG.kayitAnahtari)) ham = String(st.getString(PANEL_CFG.kayitAnahtari)); } catch (e) {}
    if (ham) {
        try {
            var obj = JSON.parse(ham);
            if (obj && obj.slotlar) for (var j = 0; j < PANEL_CFG.slotSayisi; j++) out[j] = slotNormalize(obj.slotlar[j], j);
        } catch (eP) {}
    }
    return { marketAdi: PANEL_CFG.marketAdi, paraBirimi: "minecraft:emerald", slotlar: out };
}

function veriKaydet(c, veri) {
    try { c.getServer().getStates().setString(PANEL_CFG.kayitAnahtari, JSON.stringify(veri)); return true; } catch (e) { return false; }
}

function itemOlustur(s) {
    if (!s || !s.dolu || !s.id) return null;
    var it = null;
    if (s.snbt) {
        try { it = mappet.createItemNBT(s.snbt); } catch (e0) { it = null; }
        if (it && !it.isEmpty()) { it.setCount(Math.max(1, s.adet)); return it; }
    }
    try { it = mappet.createItem(s.id, Math.max(1, s.adet), Math.max(0, s.meta)); } catch (e1) { return null; }
    if (!it || it.isEmpty()) return null;
    if (s.nbt) { try { var js = JSON.parse(s.nbt); if (js) it.setData(mappet.createCompoundFromJS(js)); } catch (e2) {} }
    return it;
}

function eldekiItem(p) {
    var it = null;
    try { it = p.getMainItem(); } catch (e) {}
    if (!it || it.isEmpty()) return null;
    var id = "";
    try { id = String(it.getItem().getId()); } catch (e1) {}
    if (!id || id === "minecraft:air") return null;
    var adi = id;
    try { var dn = String(it.getDisplayName() || "").replace(/§./g, ""); if (dn.replace(/\s+/g, "")) adi = dn; } catch (e2) {}
    var snbt = "";
    try { snbt = String(it.serialize().stringify()); } catch (e3) {}
    return { id: id, ad: adi, adet: Math.max(1, it.getCount()), meta: Math.max(0, it.getMeta()), snbt: snbt };
}

// =====================================================================
//  CIZIM
// =====================================================================
function cizArka(g, p) {
    kutu(g, 0, 0, W, H, TEMA.dis);
    kutu(g, 2, 2, W - 4, H - 4, TEMA.govde);
    kutu(g, 0, 0, W, 2, TEMA.parlakMor);
    kutu(g, 0, H - 2, W, 2, TEMA.parlakMor);
    g.gradient(4, 4, W - 8, 27, 0xff3c096c, 0xff0c0418);
    kutu(g, 4, 31, W - 8, 1, TEMA.parlakMor);
    kutu(g, 8, 8, 2, 19, TEMA.parlakMor);
    yaz(g, PANEL_CFG.marketAdi, 14, 8, TEMA.beyaz);
    yaz(g, PANEL_CFG.altBaslik, 14, 19, TEMA.uyari);
    yaz(g, "Yonetici: " + kirp(ad(p), 100), W - 26, 8, TEMA.beyaz, 1);
    yaz(g, "Degisiklikler aninda kaydedilir", W - 26, 19, TEMA.silik, 1);

    cerceve(g, 8, 36, 206, 160, TEMA.cizgi, TEMA.kart);
    yaz(g, "GECE SLOTLARI", 14, 41, TEMA.beyaz);
    cerceve(g, 220, 36, 188, 160, TEMA.cizgi, TEMA.kart);
    yaz(g, "SECILI SLOT", 226, 41, TEMA.beyaz);
    cerceve(g, 226, 54, 28, 28, TEMA.cizgiParlak, TEMA.koyuKutu);
}

function cizDetay(g, p, veri) {
    var idx = SECIM[ad(p)] || 0, s = veri.slotlar[idx];
    yaz(g, "SLOT #" + (idx + 1), 402, 41, TEMA.parlakMor, 1);
    if (s.dolu) {
        yaz(g, kirp(s.ad, 142), 260, 58, TEMA.beyaz);
        yaz(g, kirp(s.id + (s.meta ? ":" + s.meta : "") + "  x" + s.adet, 142), 260, 70, TEMA.silik);
    } else {
        yaz(g, "Bos slot.", 260, 58, TEMA.soluk);
        yaz(g, "Elindeki itemi koyabilirsin.", 260, 70, TEMA.silik);
    }
    yaz(g, "FIYAT", 228, 114, TEMA.zumrut);
    yaz(g, s.fiyat + " Zumrut", 402, 114, TEMA.zumrut, 1);
    yaz(g, "STOK", 228, 150, TEMA.parlakMor);
    yaz(g, s.stok + " adet", 402, 150, s.stok > 0 ? TEMA.parlakMor : TEMA.hata, 1);
    yaz(g, s.dolu ? (s.stok > 0 ? "Markette satista" : "Markette: stok tukendi") : "Markette gorunmuyor", 314, 184, s.dolu && s.stok > 0 ? TEMA.zumrut : TEMA.silik, 0.5);
}

function cizDurum(g, p) {
    var d = DURUM[ad(p)] || "";
    var renk = d ? (d.indexOf("HATA") === 0 ? TEMA.hata : TEMA.zumrut) : TEMA.soluk;
    cerceve(g, 8, 200, 400, 24, TEMA.kart, TEMA.kart);
    kutu(g, 8, 200, 3, 24, renk);
    yaz(g, kirp(d || "Slot sec, elindeki itemi koy, fiyat ve stok ayarla.", 386), 15, 208, renk);
}

function slotButonu(b, s, secili) {
    if (!b) return;
    b.label(kirp(s.dolu ? s.ad : "- bos -", 88));
    b.background(rgb(secili ? TEMA.morKoyu : (s.dolu ? TEMA.kartAcik : TEMA.koyuKutu)));
    b.color(rgb(secili ? TEMA.beyaz : (s.dolu ? (s.stok > 0 ? TEMA.soluk : TEMA.hata) : TEMA.silik)));
}

function onizleme(comp, s) {
    if (!comp) return;
    var it = itemOlustur(s);
    if (it) { comp.stack(it); comp.visible(true); } else comp.visible(false);
}

// =====================================================================
//  ARAYUZ
// =====================================================================
function yonetimPaneliAc(c, p) {
    var oyuncu = ad(p);
    if (!(SECIM[oyuncu] >= 0 && SECIM[oyuncu] < PANEL_CFG.slotSayisi)) SECIM[oyuncu] = 0;
    DURUM[oyuncu] = "";
    var veri = veriOku(c);

    var ui = mappet.createUI(c, "yonetimHandler").background();
    try { ui.transition("fade", 160); } catch (eT) {}

    cizArka(konum(ui.graphics().id("ky_bg"), 0, 0, W, H), p);
    cizDetay(konum(ui.graphics().id("ky_detay"), 0, 0, W, H), p, veri);
    cizDurum(konum(ui.graphics().id("ky_durum"), 0, 0, W, H), p);

    var on = ui.item(mappet.createItem("minecraft:stone")).id("ky_item");
    on.enabled(false);
    konum(on, 228, 56, 24, 24);
    onizleme(on, veri.slotlar[SECIM[oyuncu]]);

    for (var i = 0; i < SLOT.length; i++) {
        var r = SLOT[i], b = ui.button("").id("ky_s" + i);
        konum(b, r.x, r.y, r.w, r.h);
        b.hover("pulse");
        slotButonu(b, veri.slotlar[i], i === SECIM[oyuncu]);
    }
    for (var k = 0; k < BTN.length; k++) {
        var d = BTN[k], bb = ui.button(d.et).id(d.id);
        konum(bb, d.x, d.y, d.w, d.h);
        bb.background(d.arka);
        bb.color(rgb(TEMA.beyaz));
        bb.click("pulse");
    }
    konum(ui.icon("close").id("ky_kapat"), W - 21, 9, 16, 16);
    p.openUI(ui, true);
}

function yenidenCiz(uc, id, fn) { var g = uc.get(id); if (!g) return; g.removeAll(); fn(g); }

function guncelle(uc, p, veri, slotlarHepsi) {
    var idx = SECIM[ad(p)] || 0;
    yenidenCiz(uc, "ky_detay", function (g) { cizDetay(g, p, veri); });
    yenidenCiz(uc, "ky_durum", function (g) { cizDurum(g, p); });
    onizleme(uc.get("ky_item"), veri.slotlar[idx]);
    if (slotlarHepsi) { for (var i = 0; i < SLOT.length; i++) slotButonu(uc.get("ky_s" + i), veri.slotlar[i], i === idx); }
    else slotButonu(uc.get("ky_s" + idx), veri.slotlar[idx], true);
}

function yonetimHandler(c) {
    var p = oyuncuAl(c);
    if (!p) return;
    var uc = p.getUIContext();
    if (!uc || uc.isClosed()) return;
    var last = String(uc.getLast() || ""), oyuncu = ad(p);

    if (last === "ky_kapat") { p.closeUI(); return; }
    if (!yetkiliMi(p)) { p.closeUI(); mesaj(p, "§cBu paneli kullanma yetkin yok."); return; }

    var veri = veriOku(c), idx = SECIM[oyuncu] || 0, s = veri.slotlar[idx];

    if (last.indexOf("ky_s") === 0) {
        var yeni = Number(last.substring(4));
        if (isNaN(yeni) || yeni < 0 || yeni >= PANEL_CFG.slotSayisi) return;
        slotButonu(uc.get("ky_s" + idx), veri.slotlar[idx], false);
        SECIM[oyuncu] = yeni;
        DURUM[oyuncu] = "Slot #" + (yeni + 1) + " secildi.";
        guncelle(uc, p, veri, false);
        return;
    }

    var d = BTN_ID[last];
    if (!d) return;

    if (last === "ky_elde") {
        var e = eldekiItem(p);
        if (!e) {
            DURUM[oyuncu] = "HATA: Ana elinde bir item tutmalisin!";
        } else {
            veri.slotlar[idx] = {
                slot: idx + 1, dolu: true,
                fiyat: s.dolu ? s.fiyat : PANEL_CFG.varsayilanFiyat,
                stok: s.stok > 0 ? s.stok : PANEL_CFG.varsayilanStok,
                id: e.id, ad: e.ad, adet: e.adet, meta: e.meta, nbt: "", snbt: e.snbt
            };
            DURUM[oyuncu] = veriKaydet(c, veri) ? "Slot #" + (idx + 1) + ": " + e.ad + " x" + e.adet + " kondu." : "HATA: Kaydedilemedi!";
        }
    } else if (last === "ky_bos") {
        veri.slotlar[idx] = bosSlot(idx);
        DURUM[oyuncu] = veriKaydet(c, veri) ? "Slot #" + (idx + 1) + " temizlendi." : "HATA: Kaydedilemedi!";
    } else if (d.tur === "fiyat") {
        s.fiyat = Math.min(999999, Math.max(1, typeof d.deger === "string" ? Number(d.deger.substring(1)) : s.fiyat + d.deger));
        DURUM[oyuncu] = veriKaydet(c, veri) ? "Slot #" + (idx + 1) + " fiyati " + s.fiyat + " Zumrut." : "HATA: Kaydedilemedi!";
    } else if (d.tur === "stok") {
        s.stok = Math.min(999999, Math.max(0, typeof d.deger === "string" ? Number(d.deger.substring(1)) : s.stok + d.deger));
        DURUM[oyuncu] = veriKaydet(c, veri) ? "Slot #" + (idx + 1) + " stogu " + s.stok + " adet." : "HATA: Kaydedilemedi!";
    }
    guncelle(uc, p, veri, false);
}

function main(c) {
    var p = oyuncuAl(c);
    if (!p) { try { c.send("§cBu panel sadece oyuncular tarafindan acilabilir."); } catch (e) {} return; }
    if (!yetkiliMi(p)) { mesaj(p, "§cBu paneli acma yetkin yok (OP gerekli)."); return; }
    yonetimPaneliAc(c, p);
}