// =====================================================================
//  CODE-MAN RP - MORPH MENUSU + MORPH KONTROL v2 (ZORUNLU SKIN)
//  (Mappet 1.12.2)
// ---------------------------------------------------------------------
//  Fonksiyonlar:
//   menu         -> Morph secim menusunu acar
//   morphKontrol -> player_login: morph yoksa kayitli skini geri yukler,
//                   kayit da yoksa (kapatilamayan) menuyu acar
//   menuHandler  -> UI
// ---------------------------------------------------------------------
//  v1'e gore:
//   - Panel 416x232: 1080p/720p "Auto" GUI olcegi ve telefon 20:9'a sigiyor
//     (eski 600x340 Auto olcekte ekrandan tasiyordu).
//   - Gercek butonlar; tiklamada menu bastan acilmiyor, onizleme morph'u ve
//     yazilar yerinde guncelleniyor.
//   - Skin kutusuna her harf yazildiginda state yaziliyordu (updateDelay 0
//     + setString) -> kaldirildi; taslak bellekte tutuluyor.
//   - Morph'u zaten olan oyuncu menuyu ESC / X ile kapatabilir; sadece
//     morph'u olmayan oyuncu icin menu kapatilamaz.
//   - morphKontrol, kayitli skini olan oyuncuya menuyu tekrar acmak yerine
//     morph'unu sessizce geri giydirir.
//   - Sunucu tetiginde "ilk oyuncuyu sec" yedegi kaldirildi (yanlis oyuncuya
//     menu acilabiliyordu).
// =====================================================================
 
var CONFIG = {
    sunucu: "CODE-MAN  //  KAYIP DOSYALAR",
    morphErkek: "blockbuster.fred",
    morphKadin: "blockbuster.alex",
    yuklemeUrl: "https://mutluresim.com/",
    olay: "karakter_olustu",
    skinMax: 320,
    girisGecikme: 40, // player_login'den sonra kac tick beklensin (istemci hazir olsun)
    yaraticiDemorphSerbest: true // Yaratici moddakiler (yoneticiler) demorph atabilsin mi
};
 
var RENK = {
    dis: 0xff040203, govde: 0xff0b0406, kart: 0xff140608, kart2: 0xff1d0a0d, kart3: 0xff0a0304,
    cizgi: 0xff4a1218, cizgiAcik: 0xff8f2029, kirmizi: 0xffa8161d, acikKirmizi: 0xffff4545,
    kadin: 0xffd83868, erkek: 0xffc92020, yesil: 0xff39c98d, beyaz: 0xfff6ecec,
    soluk: 0xffc9a0a0, silik: 0xff815c5c, hata: 0xffff6b6b
};
 
var ACI_AYARLARI = [
    { ad: "ON", dist: 2.55, rotY: 0, fov: 34 },
    { ad: "SOL", dist: 2.65, rotY: -65, fov: 35 },
    { ad: "SAG", dist: 2.65, rotY: 65, fov: 35 },
    { ad: "YAKIN", dist: 1.75, rotY: 12, fov: 30 }
];
 
var W = 416, H = 232;
var L = {
    erkek: { x: 14, y: 54, w: 90, h: 22 },
    kadin: { x: 108, y: 54, w: 90, h: 22 },
    onizle: { x: 216, y: 52, w: 186, h: 98 },
    aci: { x: 216, y: 154, w: 91, h: 18 },
    bak: { x: 311, y: 154, w: 91, h: 18 },
    skin: { x: 10, y: 190, w: 290, h: 18 },
    muhur: { x: 306, y: 180, w: 102, h: 28 }
};
 
var TASLAK = {};   // oyuncu -> { cinsiyet, skin, aci, durum, zorunlu }
var KONTROL = {};  // oyuncu -> morphKontrol bekleme kimligi
 
// =====================================================================
//  YARDIMCILAR
// =====================================================================
function R(n) { return Math.round(n); }
function rgb(c) { return c & 0xffffff; }
function ad(p) { try { return String(p.getName()); } catch (e) { return ""; } }
function oyuncuAl(c) { try { var s = c.getSubject(); if (s && s.isPlayer()) return s; } catch (e) {} return null; }
function temizle(v) { return String(v === null || v === undefined ? "" : v).replace(/^\s+|\s+$/g, ""); }
function mesaj(p, m) { try { p.send(m); } catch (e) {} }
function gs(st, k) { try { if (st.has(k)) { var v = st.getString(k); return v === null ? "" : String(v); } } catch (e) {} return ""; }
 
var HARF = { " ": 4, "!": 2, "'": 2, "(": 4, ")": 4, ",": 2, ".": 2, ":": 2, ";": 2, "I": 4, "[": 4, "]": 4, "i": 2, "l": 3, "t": 4, "f": 5, "k": 5, "|": 2, "/": 6 };
function mGen(s) { s = String(s); var t = 0; for (var i = 0; i < s.length; i++) { var w = HARF[s.charAt(i)]; t += (w === undefined ? 6 : w); } return t; }
function kirp(s, maxW) { s = String(s); if (mGen(s) <= maxW) return s; while (s.length && mGen(s + "..") > maxW) s = s.substring(0, s.length - 1); return s + ".."; }
function yaz(g, s, x, y, renk, hiza) { if (hiza) g.text(String(s), R(x), R(y), renk, hiza, 0); else g.text(String(s), R(x), R(y), renk); }
function kutu(g, x, y, w, h, renk) { if (w > 0 && h > 0) g.rect(R(x), R(y), R(w), R(h), renk); }
function cerceve(g, x, y, w, h, kenar, dolgu) { kutu(g, x, y, w, h, kenar); kutu(g, x + 1, y + 1, w - 2, h - 2, dolgu); }
function koseler(g, x, y, w, h, renk) {
    var u = 7;
    kutu(g, x, y, u, 2, renk); kutu(g, x, y, 2, u, renk);
    kutu(g, x + w - u, y, u, 2, renk); kutu(g, x + w - 2, y, 2, u, renk);
    kutu(g, x, y + h - 2, u, 2, renk); kutu(g, x, y + h - u, 2, u, renk);
    kutu(g, x + w - u, y + h - 2, u, 2, renk); kutu(g, x + w - 2, y + h - u, 2, u, renk);
}
function konum(comp, r) { comp.rx(0.5, R(r.x - W / 2)).ry(0.5, R(r.y - H / 2)).wh(R(r.w), R(r.h)); return comp; }
function tam(comp) { return konum(comp, { x: 0, y: 0, w: W, h: H }); }
 
function cinsiyetGecerli(g) { return g === "erkek" || g === "kadin"; }
function cinsiyetYazi(g) { return g === "kadin" ? "KADIN" : "ERKEK"; }
function modelAdi(g) { return g === "kadin" ? CONFIG.morphKadin : CONFIG.morphErkek; }
 
// Skin URL zorunlu: http/https, bosluk ve NBT'yi bozacak karakter yok
function skinURLGecerli(url) {
    url = temizle(url);
    if (url.length < 10 || url.length > CONFIG.skinMax) return false;
    if (url.indexOf("https://") !== 0 && url.indexOf("http://") !== 0) return false;
    if (/[\s"'{}\\<>\[\],;]/.test(url)) return false;
    return true;
}
 
function skinMorph(url, cinsiyet) {
    var pose = "Pose:{Body:[0.0d,16.0d,0.0d,1.0d,1.0d,1.0d,0.0d,180.0d,0.0d]}";
    var skin = skinURLGecerli(url) ? ',Skin:"' + temizle(url) + '"' : "";
    return mappet.createMorph('{Name:"' + modelAdi(cinsiyet) + '"' + skin + ',ForcedSettings:0b,' + pose + '}');
}
 
function oyuncudaMorphVarMi(p) {
    try {
        var m = p.getMorph();
        if (!m) return false;
        var n = "";
        try { n = String(m.name || ""); } catch (e1) {}
        if (!n) { try { n = String(m.getName() || ""); } catch (e2) {} }
        if (!n) { try { n = String(m.toString() || ""); } catch (e3) {} }
        n = n.toLowerCase();
        return !(n === "" || n === "null" || n === "none" || n === "empty" || n === "blockbuster.empty");
    } catch (e) { return false; }
}
 
function taslakAl(p) {
    var k = ad(p);
    if (!TASLAK[k]) {
        var st = p.getStates();
        var skin = gs(st, "cm_skin") || gs(st, "cm_d_skin");
        var cin = gs(st, "cm_cinsiyet");
        if (!cinsiyetGecerli(cin)) cin = gs(st, "cm_d_cinsiyet");
        if (!cinsiyetGecerli(cin)) cin = "erkek";
        TASLAK[k] = { cinsiyet: cin, skin: skin.substring(0, CONFIG.skinMax), aci: 0, durum: "" };
    }
    return TASLAK[k];
}
 
// =====================================================================
//  CIZIM
// =====================================================================
function cizArka(g, p) {
    kutu(g, 0, 0, W, H, RENK.dis);
    kutu(g, 2, 2, W - 4, H - 4, RENK.govde);
    kutu(g, 0, 0, W, 2, RENK.acikKirmizi);
    kutu(g, 0, H - 2, W, 2, RENK.acikKirmizi);
    g.gradient(4, 4, W - 8, 27, 0xff590a0e, 0xff120305);
    kutu(g, 4, 31, W - 8, 1, RENK.acikKirmizi);
    kutu(g, 8, 8, 2, 19, RENK.acikKirmizi);
    yaz(g, kirp(CONFIG.sunucu, 230), 14, 8, RENK.beyaz);
    yaz(g, "MORPH SECIM MENUSU (SKIN ZORUNLU)", 14, 19, RENK.acikKirmizi);
    yaz(g, kirp(ad(p), 110), W - 26, 8, RENK.beyaz, 1);
    yaz(g, "1 BEDEN  >  2 SKIN", W - 26, 19, RENK.silik, 1);
 
    cerceve(g, 8, 36, 196, 140, RENK.cizgi, RENK.kart);
    yaz(g, "01 / BEDEN", 14, 41, RENK.beyaz);
    cerceve(g, 210, 36, 198, 140, RENK.cizgi, RENK.kart);
    yaz(g, "02 / GORUNUM", 216, 41, RENK.beyaz);
    yaz(g, "SKIN LINKI (ZORUNLU)", 10, 180, RENK.acikKirmizi);
}
 
function cizDinamik(g, t) {
    var kadin = t.cinsiyet === "kadin", ana = kadin ? RENK.kadin : RENK.acikKirmizi;
    var ok = skinURLGecerli(t.skin), aci = ACI_AYARLARI[t.aci];
 
    // sol bilgi kutusu
    cerceve(g, 14, 82, 184, 88, RENK.cizgi, RENK.kart2);
    kutu(g, 14, 82, 2, 88, ana);
    yaz(g, "BEDEN:", 22, 88, RENK.silik);
    yaz(g, cinsiyetYazi(t.cinsiyet) + (kadin ? " (alex)" : " (fred)"), 70, 88, ana);
    yaz(g, "SKIN:", 22, 100, RENK.silik);
    yaz(g, ok ? "Link hazir" : "Zorunlu link!", 70, 100, ok ? RENK.yesil : RENK.hata);
    yaz(g, "Skinin yok mu?", 22, 116, RENK.acikKirmizi);
    yaz(g, "Indirdigin skini siteye at:", 22, 128, RENK.soluk);
    yaz(g, kirp(CONFIG.yuklemeUrl, 170), 22, 140, RENK.yesil);
    yaz(g, "Linki asagiya yapistir.", 22, 152, RENK.soluk);
 
    // onizleme arka plani
    var o = L.onizle;
    g.gradient(o.x, o.y, o.w, o.h, kadin ? 0xff380b1a : 0xff29070a, 0xff060102);
    koseler(g, o.x, o.y, o.w, o.h, ana);
    yaz(g, "BAKIS: " + aci.ad, o.x + 6, o.y + 5, RENK.soluk);
 
    // skin kutusu cercevesi
    var s = L.skin;
    cerceve(g, s.x - 2, s.y - 1, s.w + 4, s.h + 2, ok ? RENK.cizgi : RENK.hata, RENK.kart3);
 
    // durum satiri
    var d = t.durum || "Bedenini sec, skin linkini yapistir ve MUHURLE'ye bas.";
    var dr = t.durum ? (t.durum.indexOf("HATA") === 0 ? RENK.hata : RENK.yesil) : RENK.silik;
    kutu(g, 8, 212, 400, 14, RENK.kart);
    kutu(g, 8, 212, 3, 14, dr);
    yaz(g, kirp(d, 388), 15, 215, dr);
}
 
function butonlariAyarla(uc, t) {
    var e = uc.get("btn_erkek"), k = uc.get("btn_kadin"), a = uc.get("btn_aci"), m = uc.get("btn_olustur");
    if (e) { e.background(rgb(t.cinsiyet === "erkek" ? 0x5a0d12 : 0x170709)); e.color(rgb(t.cinsiyet === "erkek" ? RENK.beyaz : RENK.silik)); }
    if (k) { k.background(rgb(t.cinsiyet === "kadin" ? 0x5a1030 : 0x170709)); k.color(rgb(t.cinsiyet === "kadin" ? RENK.beyaz : RENK.silik)); }
    if (a) a.label("ACI: " + ACI_AYARLARI[t.aci].ad);
    if (m) {
        var ok = skinURLGecerli(t.skin);
        m.background(rgb(ok ? 0xa8161d : 0x2a0a0d));
        m.color(rgb(ok ? RENK.beyaz : RENK.silik));
    }
}
 
function onizlemeAyarla(comp, t) {
    if (!comp) return;
    var aci = ACI_AYARLARI[t.aci];
    try { comp.morph(skinMorph(t.skin, t.cinsiyet)); } catch (e) {}
    comp.position(0, 1.12, 0).rotation(0, aci.rotY).distance(aci.dist).fov(aci.fov);
}
 
// =====================================================================
//  MENU
// =====================================================================
function karakterMenuAc(c, p, zorunlu) {
    var t = taslakAl(p);
    t.zorunlu = !!zorunlu;
    t.durum = zorunlu ? "Devam etmek icin bir beden ve skin secip muhurlemelisin." : "";
 
    var ui = mappet.createUI(c, "menuHandler").background();
    if (zorunlu) ui.notClosable();
    try { ui.transition("zoom", 200); } catch (eT) {}
 
    cizArka(tam(ui.graphics().id("cm_bg")), p);
    cizDinamik(tam(ui.graphics().id("cm_dyn")), t);
 
    var on = ui.morph(skinMorph(t.skin, t.cinsiyet), false).id("char_preview");
    konum(on, { x: L.onizle.x + 2, y: L.onizle.y + 14, w: L.onizle.w - 4, h: L.onizle.h - 16 });
    onizlemeAyarla(on, t);
 
    var tb = ui.textbox(t.skin, CONFIG.skinMax).id("tb_skin");
    konum(tb, L.skin);
    tb.noBackground();
    tb.tooltip("Ornek: " + CONFIG.yuklemeUrl + "...png");
 
    var bt = {};
    bt.btn_erkek = konum(ui.button("ERKEK").id("btn_erkek"), L.erkek).hover("pulse").click("pulse");
    bt.btn_kadin = konum(ui.button("KADIN").id("btn_kadin"), L.kadin).hover("pulse").click("pulse");
    bt.btn_aci = konum(ui.button("ACI").id("btn_aci"), L.aci).click("pulse");
    bt.btn_aci.background(rgb(RENK.kart2));
    bt.btn_onizle = konum(ui.button("BAK / YENILE").id("btn_onizle"), L.bak).click("pulse");
    bt.btn_onizle.background(rgb(RENK.kart2));
    bt.btn_olustur = konum(ui.button("MUHURLE").id("btn_olustur"), L.muhur).hover("pulse").click("pulse");
    bt.btn_olustur.keybind(28, "btn_olustur", "Muhurle"); // Enter
    butonlariAyarla({ get: function (id) { return bt[id] || null; } }, t);
 
    if (!zorunlu) konum(ui.icon("close").id("btn_kapat"), { x: W - 21, y: 9, w: 16, h: 16 });
 
    p.openUI(ui, true);
}
 
function guncelle(uc, t, onizlemeDe) {
    var g = uc.get("cm_dyn");
    if (g) { g.removeAll(); cizDinamik(g, t); }
    butonlariAyarla(uc, t);
    if (onizlemeDe) onizlemeAyarla(uc.get("char_preview"), t);
}
 
function menuHandler(c) {
    var p = oyuncuAl(c);
    if (!p) return;
    var uc = p.getUIContext();
    if (!uc || uc.isClosed()) return;
    var t = taslakAl(p);
    var last = String(uc.getLast() || "");
 
    // textbox degeri her olayda gelir
    try {
        var v = uc.getData().getString("tb_skin");
        if (v !== null && v !== undefined) t.skin = temizle(v).substring(0, CONFIG.skinMax);
    } catch (eD) {}
 
    if (last === "tb_skin") { guncelle(uc, t, false); return; }
    if (last === "btn_kapat") { if (!t.zorunlu) p.closeUI(); return; }
    if (last === "btn_erkek" || last === "btn_kadin") {
        t.cinsiyet = last === "btn_kadin" ? "kadin" : "erkek";
        t.durum = "Beden: " + cinsiyetYazi(t.cinsiyet) + " secildi.";
        guncelle(uc, t, true);
        return;
    }
    if (last === "btn_aci") {
        t.aci = (t.aci + 1) % ACI_AYARLARI.length;
        t.durum = "Bakis acisi: " + ACI_AYARLARI[t.aci].ad;
        guncelle(uc, t, true);
        return;
    }
    if (last === "btn_onizle") {
        t.durum = skinURLGecerli(t.skin) ? "Onizleme yenilendi." : "HATA: Gecerli bir skin linki gir (" + CONFIG.yuklemeUrl + ")";
        guncelle(uc, t, true);
        return;
    }
    if (last === "btn_olustur") {
        if (!skinURLGecerli(t.skin)) {
            t.durum = "HATA: Skin linki zorunlu! (http(s):// ile baslamali)";
            hataGoster(p, "Skin linki girmeden muhurleyemezsin.");
            guncelle(uc, t, false);
            return;
        }
        karakterUygula(c, p, t.cinsiyet, t.skin, uc, t);
    }
}
 
function hataGoster(p, m) {
    try { p.sendTitleDurations(2, 30, 10); p.sendTitle("§4§lSISTEM"); p.sendSubtitle("§c" + m); } catch (e) {}
    try { var pos = p.getPosition(); p.playSound("minecraft:entity.villager.no", pos.x, pos.y, pos.z, 1.0, 0.6); } catch (e2) {}
}
 
function karakterUygula(c, p, cinsiyet, skin, uc, t) {
    var morph = null;
    try { morph = skinMorph(skin, cinsiyet); } catch (e) {}
    if (!morph || !p.setMorph(morph)) {
        if (t) { t.durum = "HATA: Beden formu olusturulamadi."; guncelle(uc, t, false); }
        hataGoster(p, "Beden formu yuklenemedi.");
        return false;
    }
 
    var oy = ad(p), st = p.getStates();
    if (gs(st, "cm_cinsiyet") !== cinsiyet) st.setString("cm_cinsiyet", cinsiyet);
    if (gs(st, "cm_skin") !== skin) st.setString("cm_skin", skin);
    try { if (st.getNumber("cm_done") !== 1) st.setNumber("cm_done", 1); } catch (eN) {}
    try {
        var ss = c.getServer().getStates(), k = oy.toLowerCase();
        ss.setString("cm_cinsiyet_" + k, cinsiyet);
        ss.setString("cm_skin_" + k, skin);
        ss.setNumber("cm_zaman_" + k, Date.now());
    } catch (eS) {}
    try { c.executeCommand("mp event trigger " + oy + " " + CONFIG.olay); } catch (eC) {}
 
    delete TASLAK[oy];
    p.closeUI();
    try {
        p.sendTitleDurations(10, 50, 15);
        p.sendTitle("§4§l" + cinsiyetYazi(cinsiyet));
        p.sendSubtitle("§7Morphun muhurlendi.");
        var pos = p.getPosition();
        p.playSound("minecraft:entity.player.levelup", pos.x, pos.y, pos.z, 1.0, 0.7);
    } catch (eT) {}
    efekt(c, oy);
    mesaj(p, "§4[MORPH] §fMorphun ayarlandi: §c" + cinsiyetYazi(cinsiyet));
    return true;
}
 
// 18 tick suren kirmizi halka efekti (tek closure, oyuncu her tick isimle bulunur)
function efekt(c, oy) {
    var t = 0, toz = null, duman = null;
    try { toz = mappet.getParticleType("reddust"); duman = mappet.getParticleType("largesmoke"); } catch (e) {}
    var adim = function (ev) {
        var pl = null;
        try { pl = ev.getServer().getPlayer(oy); } catch (e1) {}
        if (!pl) return;
        var w = pl.getWorld(), pp = pl.getPosition(), r = 0.5 + t * 0.35;
        try {
            for (var k = 0; k < 20; k++) {
                var a = (k / 20) * Math.PI * 2 + t * 0.1;
                if (toz) w.spawnParticles(toz, true, pp.x + Math.cos(a) * r, pp.y + 0.2 + t * 0.12, pp.z + Math.sin(a) * r, 0, 0.85, 0.05, 0.05, 1.0);
            }
            if (duman) w.spawnParticles(duman, true, pp.x, pp.y + 1, pp.z, 3, 0.6, 0.8, 0.6, 0.02);
        } catch (e2) {}
        t++;
        if (t < 18) ev.scheduleScript(1, adim);
    };
    c.scheduleScript(1, adim);
}
 
// =====================================================================
//  GIRIS NOKTALARI
// =====================================================================
function menu(c) {
    var p = oyuncuAl(c);
    if (!p) return;
    karakterMenuAc(c, p, !oyuncudaMorphVarMi(p));
}
 
// player_login (veya elle / baska tetikten): kayitli morph'u geri giydirir.
// - Morph yoksa ya da fred/alex modeli kayitli skini tasimiyorsa (Steve
//   gorunumu) kayitli morph geri giyilir.
// - Baska bir morph (or. phase morph) varsa dokunulmaz.
// - Kayit yoksa ve morph da yoksa zorunlu menu acilir.
// Girisin ilk saniyelerinde istemci hazir olsun diye 40 tick bekler,
// sonradan calistirilirsa hemen uygular.
function morphKontrol(c) {
    var p = oyuncuAl(c);
    if (!p) return;
    var oy = ad(p), yeniGiris = false;
    try { yeniGiris = Number(p.getTicks()) < 60; } catch (eT) {}
    if (!yeniGiris) { morphGeriYukle(c, p); return; }
    var kimlik = Date.now() + Math.random();
    KONTROL[oy] = kimlik;
    c.scheduleScript(CONFIG.girisGecikme, function (ev) {
        if (KONTROL[oy] !== kimlik) return;
        delete KONTROL[oy];
        var pl = null;
        try { pl = ev.getServer().getPlayer(oy); } catch (e) {}
        if (pl) morphGeriYukle(ev, pl);
    });
}
 
function morphNbt(m) {
    try { return String(m.toNBT()); } catch (e) {}
    try { return String(m); } catch (e2) {}
    return "";
}
 
// Kayitli skin/beden: once oyuncu state'i, yoksa sunucudaki yedek (isimle).
// Yedekten bulunursa oyuncu state'ine geri yazilir (yaz=true ise).
function kayitOku(c, p, yaz) {
    var st = p.getStates(), skin = gs(st, "cm_skin"), cin = gs(st, "cm_cinsiyet");
    if (!skinURLGecerli(skin)) {
        try {
            var ss = c.getServer().getStates(), k = ad(p).toLowerCase();
            var s2 = gs(ss, "cm_skin_" + k), c2 = gs(ss, "cm_cinsiyet_" + k);
            if (skinURLGecerli(s2)) {
                skin = s2; cin = c2;
                if (yaz) {
                    st.setString("cm_skin", s2);
                    if (cinsiyetGecerli(c2)) st.setString("cm_cinsiyet", c2);
                    st.setNumber("cm_done", 1);
                }
            }
        } catch (e) {}
    }
    return { skin: skin, cinsiyet: cinsiyetGecerli(cin) ? cin : "erkek" };
}
 
function morphGeriYukle(c, p) {
    var kayit = kayitOku(c, p, true), skin = kayit.skin, cin = kayit.cinsiyet;
    var m = null;
    try { m = p.getMorph(); } catch (e) {}
    var var_ = oyuncudaMorphVarMi(p);
 
    if (skinURLGecerli(skin)) {
        var giy = !var_;
        if (var_) {
            var n = morphNbt(m);
            var bizim = n.indexOf(CONFIG.morphErkek) >= 0 || n.indexOf(CONFIG.morphKadin) >= 0;
            if (bizim && n.indexOf(temizle(skin)) < 0) giy = true; // skin kaybolmus (Steve)
        }
        if (giy) {
            try { if (p.setMorph(skinMorph(skin, cin))) return; } catch (e2) {}
        } else return;
    }
    if (!var_) karakterMenuAc(c, p, true);
}
 
// =====================================================================
//  DEMORPH ENGELI (Forge trigger: mchorse.metamorph.api.events.MorphEvent.Pre)
//  Metamorph'un demorph tusu ('.') kayitli skini olan oyuncuda iptal edilir.
//  Mappet ayarlarinda "enable_forge_triggers" acik olmali.
// =====================================================================
function demorphEngel(c) {
    var ev = null;
    try { ev = c.getValue("event"); } catch (e) {}
    if (!ev) return;
    var yeniMorph = null;
    try { yeniMorph = ev.morph; } catch (e1) { return; }
    if (yeniMorph !== null && yeniMorph !== undefined) return; // morph degisimi: karisma
    try { if (String(java.lang.Thread.currentThread().getName()) !== "Server thread") return; } catch (e2) {}
 
    var p = null;
    try { p = mappet.getMappetEntity(ev.player); } catch (e3) {}
    if (!p || !p.isPlayer()) return;
    if (CONFIG.yaraticiDemorphSerbest) { try { if (Number(p.getGameMode()) === 1) return; } catch (e4) {} }
    if (!skinURLGecerli(kayitOku(c, p, false).skin)) return; // kaydi yoksa serbest
 
    c.cancel();
    try { p.sendActionBar("\u00a7cMorph'unu cikaramazsin."); } catch (e5) {}
}
 
// =====================================================================
//  BOYUT DEGISIMI (Forge trigger:
//  net.minecraftforge.fml.common.gameevent.PlayerEvent.PlayerChangedDimensionEvent)
//  Baska evrene gecince morph dustuyse kayitli morph'u geri giydirir.
// =====================================================================
function boyutDegisti(c) {
    var ev = null;
    try { ev = c.getValue("event"); } catch (e) {}
    if (!ev) return;
    var p = null;
    try { p = mappet.getMappetEntity(ev.player); } catch (e1) {}
    if (!p || !p.isPlayer()) return;
    var oy = ad(p), kimlik = Date.now() + Math.random();
    KONTROL[oy] = kimlik;
    // istemci yeni boyutu yuklesin diye kisa bekleme
    c.scheduleScript(10, function (ev2) {
        if (KONTROL[oy] !== kimlik) return;
        delete KONTROL[oy];
        var pl = null;
        try { pl = ev2.getServer().getPlayer(oy); } catch (e2) {}
        if (!pl) return;
        morphGeriYukle(ev2, pl);
        // Mohist: state'ler silindiyse skill tree verisini sunucu yedeginden geri yukle
        try { ev2.executeCommand("mp script exec " + oy + " codemanskilltree.js giris"); } catch (e3) {}
    });
}
 