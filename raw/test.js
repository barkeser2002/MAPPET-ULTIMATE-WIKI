// =====================================================================
//  EZOIC OS v2.0 — RP BILGISAYAR MENUSU (Mappet 1.12.2 / Nashorn)
// =====================================================================
//  KURULUM:
//   1) Bu dosyayi Mappet'e "bilgisayar" adiyla kaydet.
//   2) Bir item / key / command tetikleyicisine bagla -> main(c) calisir.
//   3) Sunucu haberi eklemek icin ayri bir tetikleyiciye haberEkle(c)
//      fonksiyonunu bagla. Ornek argumanlar:
//         "Sehir|Belediye Duyurusu|Yeni RP bolgesi acildi."
//         "Guvenlik|Asayis Raporu|Merkez caddede devriye siklastirildi."
//         "Ekonomi|Piyasa Bulteni|Esnaf kayitlari basladi."
//      Arguman yoksa varsayilan bir haber eklenir.
//
//  NOTLAR:
//   - Her oyuncunun dosyalari, mailleri, cizimleri ve ayarlari ayridir.
//   - Mailler cevrimici olmayan oyunculara da birakilir.
//   - Tum veriler mappet global storage + oyuncu state'leri uzerinde tutulur.
//   - Bu script ES5'tir; let/const/arrow/template literal kullanilmaz.
// =====================================================================

var CONFIG = {
    pcW: 720,
    pcH: 460,
    topH: 26,
    taskH: 38,
    maxMail: 80,
    maxDosya: 120,
    maxHaber: 60,
    maxGaleri: 24,
    maxUndo: 12,
    tuvalW: 24,
    tuvalH: 16,
    tuvalPx: 16,
    surum: "3.0"
};

var W = CONFIG.pcW;
var H = CONFIG.pcH;
var TOP = CONFIG.topH;
var TASKH = CONFIG.taskH;
var GOVDE_H = H - TOP - TASKH;

var WIN_X = 8;
var WIN_Y = 32;
var WIN_W = W - 16;
var WIN_H = H - TASKH - WIN_Y - 6;
var APP_X = WIN_X + 6;
var APP_Y = WIN_Y + 26;
var APP_W = WIN_W - 12;
var APP_H = WIN_H - 32;

var RENKLER = [
    0xffffffff, 0xffd9d9d9, 0xff8c8c8c, 0xff1a1a1a,
    0xffef4444, 0xfff97316, 0xfffbbf24, 0xff84cc16,
    0xff22c55e, 0xff14b8a6, 0xff3b82f6, 0xff6366f1,
    0xffa855f7, 0xffec4899, 0xff8b5a2b, 0xfff5deb3
];

var CDM_IKONLAR = {
    ender_mail: [[2,2,10,4294967295],[1,3,1,4294967295],[2,3,10,4293914607],[12,3,1,4292730333],[1,4,1,4294967295],[2,4,1,4293914607],[3,4,1,4292401368],[4,4,6,4293914607],[10,4,1,4292401368],[11,4,1,4293914607],[12,4,1,4292730333],[1,5,1,4294967295],[2,5,2,4293914607],[4,5,1,4292401368],[5,5,4,4293914607],[9,5,1,4292401368],[10,5,2,4293914607],[12,5,1,4292730333],[1,6,1,4294967295],[2,6,3,4293914607],[5,6,1,4292401368],[6,6,2,4293914607],[8,6,1,4292401368],[9,6,3,4293914607],[12,6,1,4292730333],[1,7,1,4294967295],[2,7,2,4293914607],[4,7,1,4292401368],[5,7,1,4293914607],[6,7,2,4292401368],[8,7,1,4293914607],[9,7,1,4292401368],[10,7,2,4293914607],[12,7,1,4292730333],[1,8,1,4294967295],[2,8,1,4293914607],[3,8,1,4292401368],[4,8,6,4293914607],[10,8,1,4292401368],[11,8,1,4293914607],[12,8,1,4292730333],[1,9,1,4294967295],[2,9,10,4293914607],[12,9,1,4292730333],[2,10,10,4292730333]],
    file_browser: [[0,1,6,4289175146],[0,2,1,4289175146],[1,2,5,4291675011],[6,2,1,4289175146],[0,3,1,4289175146],[1,3,6,4291675011],[7,3,7,4289175146],[0,4,7,4289175146],[7,4,5,4293187986],[12,4,1,4291675011],[13,4,1,4288188512],[0,5,1,4289175146],[1,5,11,4293187986],[12,5,1,4291675011],[13,5,1,4288188512],[0,6,1,4289175146],[1,6,11,4293187986],[12,6,1,4291675011],[13,6,1,4288188512],[0,7,1,4289175146],[1,7,11,4293187986],[12,7,1,4291675011],[13,7,1,4288188512],[0,8,1,4289175146],[1,8,11,4293187986],[12,8,1,4291675011],[13,8,1,4288188512],[0,9,1,4289175146],[1,9,11,4293187986],[12,9,1,4291675011],[13,9,1,4288188512],[0,10,1,4289175146],[1,10,11,4293187986],[12,10,1,4291675011],[13,10,1,4288188512],[0,11,1,4289175146],[1,11,12,4291675011],[13,11,1,4288188512],[0,12,14,4288188512]],
    pixel_painter: [[11,1,1,4290838528],[9,2,1,4294901760],[10,2,1,4292345856],[11,2,1,4290838528],[8,3,1,4294901760],[9,3,1,4292345856],[10,3,1,4290838528],[11,3,1,4288675840],[8,4,1,4282988053],[9,4,2,4290838528],[11,4,1,4288675840],[7,5,1,4282988053],[8,5,1,4287194919],[9,5,1,4280819211],[10,5,1,4288675840],[6,6,1,4282988053],[7,6,1,4287194919],[8,6,1,4280819211],[5,7,1,4282988053],[6,7,1,4285025822],[7,7,1,4280819211],[4,8,1,4282988053],[5,8,1,4287194919],[6,8,1,4280819211],[3,9,1,4282988053],[4,9,1,4285025822],[5,9,1,4280819211],[2,10,1,4282988053],[3,10,1,4287194919],[4,10,1,4280819211],[1,11,1,4282988053],[2,11,1,4287194919],[3,11,1,4280819211],[1,12,2,4280819211]],
    note_stash: [[3,1,1,4282400832],[5,1,1,4282400832],[8,1,1,4282400832],[10,1,1,4282400832],[2,2,1,4294429496],[3,2,1,4282400832],[4,2,1,4294429496],[5,2,1,4282400832],[6,2,2,4294429496],[8,2,1,4282400832],[9,2,1,4294429496],[10,2,1,4282400832],[11,2,1,4294429496],[2,3,10,4294429496],[2,4,10,4294429496],[2,5,2,4294429496],[4,5,6,4294967295],[10,5,2,4294429496],[2,6,10,4294429496],[2,7,2,4294429496],[4,7,6,4294967295],[10,7,2,4294429496],[2,8,10,4294429496],[2,9,2,4294429496],[4,9,6,4294967295],[10,9,2,4294429496],[2,10,10,4294429496],[2,11,2,4294429496],[4,11,6,4294967295],[10,11,2,4294429496],[2,12,10,4294429496]],
    gitweb: [[4,0,6,4294967295],[2,1,1,4294638330],[3,1,1,4294704123],[4,1,1,4294638330],[5,1,1,4279143424],[6,1,1,4279075840],[7,1,1,4279007232],[8,1,1,4278938368],[9,1,1,4294638330],[10,1,2,4294704123],[1,2,1,4294243572],[2,2,1,4294309365],[3,2,1,4278939137],[4,2,1,4279007745],[5,2,1,4279348736],[6,2,1,4279282432],[7,2,1,4279213312],[8,2,1,4279077888],[9,2,1,4278804225],[10,2,1,4278801920],[11,2,2,4294309365],[1,3,1,4293848814],[2,3,1,4278803713],[3,3,1,4279077888],[4,3,1,4279213312],[5,3,1,4279074817],[6,3,1,4279075585],[7,3,1,4279007745],[8,3,1,4278939137],[9,3,1,4279008512],[10,3,1,4278874112],[11,3,1,4278734849],[12,3,1,4293848814],[0,4,1,4293322470],[1,4,1,4293388263],[2,4,1,4278802689],[3,4,1,4279076608],[4,4,1,4278940161],[5,4,2,4293322470],[7,4,2,4293388263],[9,4,1,4278871297],[10,4,1,4278802689],[11,4,1,4278735105],[12,4,2,4293322470],[0,5,1,4292796126],[1,5,1,4278734849],[2,5,1,4278940416],[3,5,1,4278804737],[4,5,10,4292796126],[0,6,1,4292203989],[1,6,1,4278734849],[2,6,1,4278939136],[3,6,1,4278803713],[4,6,10,4292203989],[0,7,1,4291611852],[1,7,1,4278734849],[2,7,1,4278873088],[3,7,1,4278802689],[4,7,4,4291611852],[8,7,1,4279008513],[9,7,1,4278940161],[10,7,1,4278871297],[11,7,1,4278802689],[12,7,1,4278735105],[13,7,1,4291611852],[0,8,1,4291019715],[1,8,1,4278734849],[2,8,1,4278872576],[3,8,1,4278736385],[4,8,4,4291019715],[8,8,1,4279074817],[9,8,1,4279213312],[10,8,1,4279077888],[11,8,1,4279008256],[12,8,1,4278735617],[13,8,1,4291019715],[0,9,2,4290427578],[2,9,1,4278734849],[3,9,1,4278939392],[4,9,1,4278803713],[5,9,4,4290427578],[9,9,1,4279007745],[10,9,1,4279144960],[11,9,1,4278804737],[12,9,2,4290427578],[1,10,1,4289901234],[2,10,1,4278734849],[3,10,1,4278873088],[4,10,1,4278941440],[5,10,1,4278871297],[6,10,1,4278940161],[7,10,1,4279008769],[8,10,1,4279076097],[9,10,1,4279281408],[10,10,1,4279211776],[11,10,1,4278871297],[12,10,1,4289835441],[1,11,2,4289374890],[3,11,1,4278734849],[4,11,1,4278736385],[5,11,1,4279009536],[6,11,1,4279144960],[7,11,1,4279280128],[8,11,1,4279348736],[9,11,1,4279074817],[10,11,1,4279006721],[11,11,2,4289374890],[2,12,3,4288914339],[5,12,1,4278803713],[6,12,1,4278872321],[7,12,1,4279006721],[8,12,1,4279074817],[9,12,3,4288914339],[4,13,1,4288519581],[5,13,1,4288585374],[6,13,3,4288519581],[9,13,1,4288585374]],
    settings: [[8,1,3,4285361517],[7,2,1,4285361517],[8,2,1,4289309097],[9,2,1,4285361517],[7,3,1,4285361517],[8,3,1,4294572794],[9,3,1,4285361517],[12,3,1,4285361517],[7,4,1,4285361517],[8,4,1,4292731364],[9,4,1,4289309097],[10,4,3,4285361517],[6,5,1,4285361517],[7,5,1,4289309097],[8,5,3,4292731364],[11,5,1,4289309097],[12,5,1,4285361517],[5,6,1,4285361517],[6,6,1,4289309097],[7,6,1,4292271070],[8,6,1,4289309097],[9,6,3,4285361517],[2,7,3,4285361517],[5,7,1,4289309097],[6,7,1,4292271070],[7,7,1,4289309097],[8,7,1,4285361517],[1,8,1,4285361517],[2,8,1,4289309097],[3,8,3,4291415506],[6,8,1,4289309097],[7,8,1,4285361517],[1,9,3,4285361517],[4,9,1,4289309097],[5,9,1,4291415506],[6,9,1,4285361517],[1,10,1,4285361517],[4,10,1,4285361517],[5,10,1,4291415506],[6,10,1,4285361517],[4,11,1,4285361517],[5,11,1,4289309097],[6,11,1,4285361517],[3,12,3,4285361517]],
    boat_racers: [[7,1,5,4280819211],[5,2,2,4280819211],[7,2,2,4282659347],[9,2,3,4284499740],[12,2,1,4280819211],[3,3,2,4280819211],[5,3,4,4282659347],[9,3,1,4283513879],[10,3,2,4284499740],[12,3,1,4285025566],[13,3,1,4280819211],[1,4,2,4280819211],[3,4,6,4282659347],[9,4,1,4283513879],[10,4,1,4284499740],[11,4,2,4285025566],[13,4,1,4280819211],[0,5,1,4280819211],[1,5,8,4282659347],[9,5,1,4283513879],[10,5,1,4284499740],[11,5,2,4285025566],[13,5,1,4280819211],[0,6,2,4280819211],[2,6,5,4282659347],[7,6,4,4281673487],[11,6,1,4285025566],[12,6,2,4280819211],[0,7,1,4280819211],[1,7,1,4287194919],[2,7,1,4280819211],[3,7,2,4282659347],[5,7,5,4281673487],[10,7,2,4280819211],[12,7,1,4285025822],[13,7,1,4280819211],[0,8,1,4280819211],[1,8,2,4287194919],[3,8,1,4280819211],[4,8,4,4281673487],[8,8,2,4280819211],[10,8,1,4287194919],[11,8,2,4285025822],[13,8,1,4280819211],[0,9,1,4280819211],[1,9,1,4287194919],[2,9,1,4285025822],[3,9,1,4287194919],[4,9,1,4280819211],[5,9,1,4281673487],[6,9,2,4280819211],[8,9,1,4287194919],[9,9,2,4285025822],[11,9,1,4287194919],[12,9,1,4285025822],[13,9,1,4280819211],[1,10,1,4280819211],[2,10,3,4287194919],[5,10,1,4280819211],[6,10,4,4285025822],[10,10,1,4287194919],[11,10,2,4280819211],[2,11,1,4280819211],[3,11,1,4285025822],[4,11,1,4287194919],[5,11,1,4280819211],[6,11,1,4287194919],[7,11,1,4285025822],[8,11,1,4287194919],[9,11,2,4280819211],[3,12,1,4280819211],[4,12,1,4287194919],[5,12,1,4280819211],[6,12,1,4285025822],[7,12,2,4280819211],[4,13,3,4280819211]],
    gallery: [[1,1,12,4282006074],[1,2,1,4282006074],[2,2,10,4291743438],[12,2,1,4282006074],[1,3,1,4282006074],[2,3,1,4291743438],[3,3,8,4287413985],[11,3,1,4291743438],[12,3,1,4282006074],[1,4,1,4282006074],[2,4,1,4291743438],[3,4,2,4287413985],[5,4,2,4294956634],[7,4,4,4287413985],[11,4,1,4291743438],[12,4,1,4282006074],[1,5,1,4282006074],[2,5,1,4291743438],[3,5,2,4287413985],[5,5,2,4294956634],[7,5,4,4287413985],[11,5,1,4291743438],[12,5,1,4282006074],[1,6,1,4282006074],[2,6,1,4291743438],[3,6,8,4285440200],[11,6,1,4291743438],[12,6,1,4282006074],[1,7,1,4282006074],[2,7,1,4291743438],[3,7,3,4285440200],[6,7,4,4284783450],[10,7,1,4285440200],[11,7,1,4291743438],[12,7,1,4282006074],[1,8,1,4282006074],[2,8,1,4291743438],[3,8,3,4282808390],[6,8,4,4284783450],[10,8,1,4285440200],[11,8,1,4291743438],[12,8,1,4282006074],[1,9,1,4282006074],[2,9,1,4291743438],[3,9,3,4282808390],[6,9,4,4284783450],[10,9,1,4285440200],[11,9,1,4291743438],[12,9,1,4282006074],[1,10,1,4282006074],[2,10,1,4291743438],[3,10,8,4282147900],[11,10,1,4291743438],[12,10,1,4282006074],[1,11,1,4282006074],[2,11,10,4288059030],[12,11,1,4282006074],[1,12,12,4282006074]],
};

var TEMALAR = [
    {
        ad: "Device Mod",
        bg1: 0xff2f343b, bg2: 0xff3d444d,
        cam: 0xff535861, cam2: 0xff464c55,
        bar: 0xff45494d, cizgi: 0xff2b2f33,
        yazi: 0xffffffff, soluk: 0xffb9c2cc,
        vurgu: 0xff3b6ea5, vurgu2: 0xff9bedf2,
        iyi: 0xff4ade80, kotu: 0xffe05252,
        uyari: 0xfff0b429, secim: 0xff6b7480
    },
    {
        ad: "Kizil Gece",
        bg1: 0xff2a1416, bg2: 0xff3a1c20,
        cam: 0xff4e2b2f, cam2: 0xff3f2326,
        bar: 0xff3a2023, cizgi: 0xff2a1618,
        yazi: 0xfffff1f2, soluk: 0xffd8aeb4,
        vurgu: 0xffb23a48, vurgu2: 0xffff9aa5,
        iyi: 0xff4ade80, kotu: 0xffe05252,
        uyari: 0xfff0b429, secim: 0xff6b3a40
    },
    {
        ad: "Zumrut",
        bg1: 0xff14231b, bg2: 0xff1d3227,
        cam: 0xff2f4a3c, cam2: 0xff273d32,
        bar: 0xff233a2e, cizgi: 0xff18291f,
        yazi: 0xfff0fff6, soluk: 0xffa8c9b6,
        vurgu: 0xff2f8a5f, vurgu2: 0xff8fe3b8,
        iyi: 0xff4ade80, kotu: 0xffe05252,
        uyari: 0xfff0b429, secim: 0xff3d5c4b
    },
    {
        ad: "Ametist",
        bg1: 0xff1d1729, bg2: 0xff2a2138,
        cam: 0xff40354f, cam2: 0xff352b42,
        bar: 0xff2e2539, cizgi: 0xff201a29,
        yazi: 0xfff7f2ff, soluk: 0xffc0b3d4,
        vurgu: 0xff7a5bb5, vurgu2: 0xffc9b3ff,
        iyi: 0xff4ade80, kotu: 0xffe05252,
        uyari: 0xfff0b429, secim: 0xff544268
    }
];

var DUVARLAR = [
    { ad: "Uzay Istasyonu", a: 0xff050a18, b: 0xff0e2440, c: 0xff3b6ea5, tur: 0 },
    { ad: "Kizil Nebula", a: 0xff150406, b: 0xff43101a, c: 0xffc2452f, tur: 1 },
    { ad: "Zumrut Aurora", a: 0xff03110c, b: 0xff0a2c22, c: 0xff2f9e6a, tur: 2 },
    { ad: "Ametist Uzay", a: 0xff0a0618, b: 0xff241040, c: 0xff8b6ad6, tur: 3 }
];

var UYGULAMALAR = [
    { id: "mail", ad: "Posta", ikon: "ender_mail", renk: 0xffd8d8d8 },
    { id: "files", ad: "Dosyalar", ikon: "file_browser", renk: 0xffd9c98a },
    { id: "paint", ad: "Cizim", ikon: "pixel_painter", renk: 0xffe05252 },
    { id: "gallery", ad: "Galeri", ikon: "gallery", renk: 0xff9bedf2 },
    { id: "news", ad: "Haberler", ikon: "gitweb", renk: 0xff3fae5a },
    { id: "settings", ad: "Ayarlar", ikon: "settings", renk: 0xffb9c2cc },
    { id: "about", ad: "Bilgisayar", ikon: "boat_racers", renk: 0xffb98a5a }
];

var DESK_IKONLAR = [
    { id: "mail", ad: "Posta", ikon: "ender_mail" },
    { id: "files", ad: "Dosyalar", ikon: "file_browser" },
    { id: "paint", ad: "Cizim", ikon: "pixel_painter" },
    { id: "gallery", ad: "Galeri", ikon: "gallery" },
    { id: "news", ad: "Haberler", ikon: "gitweb" },
    { id: "settings", ad: "Ayarlar", ikon: "settings" },
    { id: "about", ad: "Bilgisayar", ikon: "boat_racers" },
    { id: "kapat", ad: "Kapat", ikon: "power" }
];

var KATEGORILER = [
    { id: "Sehir", ad: "Sehir", renk: 0xff38bdf8 },
    { id: "Guvenlik", ad: "Guvenlik", renk: 0xffef4444 },
    { id: "Ekonomi", ad: "Ekonomi", renk: 0xfffbbf24 },
    { id: "Etkinlik", ad: "Etkinlik", renk: 0xffa78bfa },
    { id: "Sistem", ad: "Sistem", renk: 0xff22c55e }
];

var UID_SAYAC = 0;

// =====================================================================
//  GENEL YARDIMCILAR
// =====================================================================
function nowMs() {
    try { return Number(java.lang.System.currentTimeMillis()); } catch (e) { return 0; }
}

function pName(p) {
    try { return String(p.getName()); } catch (e) { return "Oyuncu"; }
}

function lk(n) {
    return String(n === null || n === undefined ? "" : n).toLowerCase();
}

function trim(s) {
    return String(s === null || s === undefined ? "" : s).replace(/^\s+|\s+$/g, "");
}

function kisalt(s, n) {
    s = String(s === null || s === undefined ? "" : s);
    if (n <= 3) return s.substring(0, n);
    return s.length > n ? s.substring(0, n - 2) + ".." : s;
}

function ikiHane(n) {
    n = Number(n);
    return (n < 10 ? "0" : "") + String(n);
}

function saatStr(ayar) {
    try {
        var d = new Date();
        var h = d.getHours();
        if (ayar && ayar.saat24 === false) {
            var ap = h >= 12 ? "PM" : "AM";
            var hh = h % 12;
            if (hh === 0) hh = 12;
            return ikiHane(hh) + ":" + ikiHane(d.getMinutes()) + " " + ap;
        }
        return ikiHane(h) + ":" + ikiHane(d.getMinutes());
    } catch (e) {
        return "00:00";
    }
}

function tarihStr() {
    try {
        var d = new Date();
        return ikiHane(d.getDate()) + "." + ikiHane(d.getMonth() + 1) + "." + d.getFullYear();
    } catch (e) {
        return "00.00.0000";
    }
}

function gunAdi() {
    try {
        var d = new Date();
        var gunler = ["Pazar", "Pazartesi", "Sali", "Carsamba", "Persembe", "Cuma", "Cumartesi"];
        return gunler[d.getDay()];
    } catch (e) {
        return "";
    }
}

function uid(prefix) {
    UID_SAYAC++;
    return String(prefix || "id") + "_" + nowMs() + "_" + UID_SAYAC + "_" + Math.floor(Math.random() * 9999);
}

function renkAlpha(c, a) {
    return (((a & 255) << 24) | (c & 0xffffff)) >>> 0;
}

function renkKarart(c, f) {
    var a = (c >>> 24) & 255;
    var r = Math.floor(((c >> 16) & 255) * f);
    var g = Math.floor(((c >> 8) & 255) * f);
    var b = Math.floor((c & 255) * f);
    if (r < 0) r = 0; if (r > 255) r = 255;
    if (g < 0) g = 0; if (g > 255) g = 255;
    if (b < 0) b = 0; if (b > 255) b = 255;
    return ((a << 24) | (r << 16) | (g << 8) | b) >>> 0;
}

function renkAc(c, f) {
    var a = (c >>> 24) & 255;
    var r = Math.floor(((c >> 16) & 255) * f);
    var g = Math.floor(((c >> 8) & 255) * f);
    var b = Math.floor((c & 255) * f);
    if (r > 255) r = 255;
    if (g > 255) g = 255;
    if (b > 255) b = 255;
    return ((a << 24) | (r << 16) | (g << 8) | b) >>> 0;
}

function hashStr(s) {
    s = String(s === null || s === undefined ? "" : s);
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return Math.abs(h);
}

function sar(metin, maxKar, maxSatir) {
    metin = String(metin === null || metin === undefined ? "" : metin).replace(/\r/g, "");
    var parcalar = metin.split("\n");
    var out = [];
    for (var i = 0; i < parcalar.length; i++) {
        var par = parcalar[i];
        if (!par) { out.push(""); continue; }
        var kelimeler = par.split(" ");
        var satir = "";
        for (var k = 0; k < kelimeler.length; k++) {
            var kel = kelimeler[k];
            if (!kel) continue;
            while (kel.length > maxKar) {
                if (satir) { out.push(satir); satir = ""; }
                out.push(kel.substring(0, maxKar));
                kel = kel.substring(maxKar);
            }
            if (!satir) satir = kel;
            else if ((satir + " " + kel).length <= maxKar) satir += " " + kel;
            else { out.push(satir); satir = kel; }
        }
        if (satir) out.push(satir);
    }
    if (maxSatir && maxSatir > 0 && out.length > maxSatir) {
        out = out.slice(0, maxSatir);
        out[maxSatir - 1] = kisalt(out[maxSatir - 1], maxKar);
    }
    return out;
}

function kategoriRenk(k) {
    for (var i = 0; i < KATEGORILER.length; i++) {
        if (KATEGORILER[i].id === k) return KATEGORILER[i].renk;
    }
    return 0xff94a3b8;
}

function appGecerli(app) {
    if (app === "desktop") return true;
    for (var i = 0; i < UYGULAMALAR.length; i++) {
        if (UYGULAMALAR[i].id === app) return true;
    }
    return false;
}

function appAdi(app) {
    if (app === "desktop") return "Masaustu";
    for (var i = 0; i < UYGULAMALAR.length; i++) {
        if (UYGULAMALAR[i].id === app) return UYGULAMALAR[i].ad;
    }
    return "EzoicOS";
}

function appIkon(app) {
    for (var i = 0; i < UYGULAMALAR.length; i++) {
        if (UYGULAMALAR[i].id === app) return UYGULAMALAR[i].ikon;
    }
    return "pc";
}

// =====================================================================
//  STORAGE & STATE
// =====================================================================
// Mappet global state'leri kalicidir (world save). Buyuk JSON'lari
// 12000 karakterlik parcalara bolerek NBT string limitine takilmayiz.
var SUNUCU = null;
var CHUNK = 12000;

function sunucuHazirla(c) {
    try { SUNUCU = c.getServer().getStates(); } catch (e) { SUNUCU = null; }
}

function getStr(k) {
    try {
        if (!SUNUCU) return "";
        k = String(k);
        var n = 0;
        try { n = Math.floor(Number(SUNUCU.getNumber(k + "__n"))); } catch (e) { n = 0; }
        if (n > 0) {
            var s = "";
            for (var i = 0; i < n; i++) {
                var par = SUNUCU.getString(k + "__" + i);
                if (par) s += String(par);
            }
            return s;
        }
        var v = SUNUCU.getString(k);
        return (v === null || v === undefined) ? "" : String(v);
    } catch (e) { return ""; }
}

function setStr(k, v) {
    try {
        if (!SUNUCU) return;
        k = String(k);
        var s = String(v === null || v === undefined ? "" : v);
        var eski = 0;
        try { eski = Math.floor(Number(SUNUCU.getNumber(k + "__n"))); } catch (e) { eski = 0; }

        if (!s) {
            try { SUNUCU.reset(k); } catch (e0) {}
            try { SUNUCU.reset(k + "__n"); } catch (e1) {}
            for (var j = 0; j < eski; j++) {
                try { SUNUCU.reset(k + "__" + j); } catch (e2) {}
            }
            return;
        }

        var n = Math.ceil(s.length / CHUNK);
        for (var i = 0; i < n; i++) {
            SUNUCU.setString(k + "__" + i, s.substring(i * CHUNK, (i + 1) * CHUNK));
        }
        SUNUCU.setNumber(k + "__n", n);
        for (var r = n; r < eski; r++) {
            try { SUNUCU.reset(k + "__" + r); } catch (e3) {}
        }
    } catch (e) {}
}

function loadJSON(k, def) {
    try {
        var s = getStr(k);
        if (!s) return def;
        var v = JSON.parse(s);
        return (v === null || v === undefined) ? def : v;
    } catch (e) { return def; }
}

function saveJSON(k, v) {
    try { setStr(k, JSON.stringify(v)); } catch (e) {}
}

function ss(p, k, v) {
    try {
        var s = p.getStates();
        if (typeof v === "number") s.setNumber(k, v);
        else s.setString(k, String(v));
    } catch (e) {}
}

function stStr(p, k, def) {
    try {
        var v = p.getStates().getString(k);
        return (v === null || v === undefined || v === "") ? def : String(v);
    } catch (e) { return def; }
}

function stNum(p, k, def) {
    try {
        var v = Number(p.getStates().getNumber(k));
        return isNaN(v) ? def : v;
    } catch (e) { return def; }
}

function getOnline(c, name) {
    try {
        var pl = c.getServer().getPlayer(String(name));
        return pl ? pl : null;
    } catch (e) { return null; }
}

function onlineSayisi(c) {
    try {
        var ps = c.getServer().getAllPlayers();
        if (ps && typeof ps.size === "function") return Number(ps.size());
    } catch (e) {}
    return 1;
}

function bildirimAcik(p) {
    try { return ayarlarAl(p).bildirim !== false; } catch (e) { return true; }
}

function toast(p, s) {
    ss(p, "pc_mesaj", String(s));
    ss(p, "pc_mesaj_ts", nowMs());
}

function bildir(p, s) {
    toast(p, s);
    if (bildirimAcik(p)) {
        try { p.send("§b[EzoicOS] §f" + String(s)); } catch (e) {}
    }
}

function ses(p, id) {
    try { p.playStaticSound(String(id), 0.45, 1.0); } catch (e) {}
}

// =====================================================================
//  AYARLAR
// =====================================================================
function varsayilanAyar() {
    return { tema: 0, duvar: 0, bildirim: true, saat24: true, ticker: true };
}

function ayarlarAl(p) {
    var key = "pc_ayar_" + lk(pName(p));
    var a = loadJSON(key, null);
    if (!a || typeof a !== "object") a = varsayilanAyar();
    if (typeof a.tema !== "number" || a.tema < 0 || a.tema >= TEMALAR.length) a.tema = 0;
    if (typeof a.duvar !== "number" || a.duvar < 0 || a.duvar >= DUVARLAR.length) a.duvar = 0;
    if (typeof a.bildirim !== "boolean") a.bildirim = true;
    if (typeof a.saat24 !== "boolean") a.saat24 = true;
    if (typeof a.ticker !== "boolean") a.ticker = true;
    return a;
}

function ayarYaz(p, a) {
    saveJSON("pc_ayar_" + lk(pName(p)), a);
}

// =====================================================================
//  DOSYALAR
// =====================================================================
function dosyaNormalize(f, i) {
    if (!f || typeof f !== "object") return null;
    if (!f.id) f.id = uid("f");
    if (!f.tur) {
        var ad0 = String(f.ad || "");
        f.tur = ad0.indexOf(".") >= 0 ? "txt" : "folder";
    }
    if (f.tur === "klasor") f.tur = "folder";
    if (f.tur === "text") f.tur = "txt";
    if (f.tur !== "folder" && f.tur !== "txt" && f.tur !== "belge" && f.tur !== "cizim") f.tur = "txt";
    if (!f.ad) f.ad = f.tur === "folder" ? "Yeni Klasor" : "yeni.txt";
    if (f.parent === null || f.parent === undefined) f.parent = "";
    if (f.icerik === null || f.icerik === undefined) f.icerik = "";
    if (!f.tarih) f.tarih = tarihStr();
    if (typeof f.ts !== "number" || isNaN(f.ts)) f.ts = nowMs() - (i || 0) * 1000;
    if (f.tur === "folder") f.icerik = "";
    return f;
}

function varsayilanDosyalar() {
    var t = tarihStr();
    var n = nowMs();
    return [
        { id: "dir_belgeler", tur: "folder", ad: "Belgeler", parent: "", icerik: "", tarih: t, ts: n - 7000 },
        { id: "dir_resimler", tur: "folder", ad: "Resimler", parent: "", icerik: "", tarih: t, ts: n - 6000 },
        { id: "dir_sistem", tur: "folder", ad: "Sistem", parent: "", icerik: "", tarih: t, ts: n - 5000 },
        { id: "txt_hosgeldin", tur: "txt", ad: "hosgeldin.txt", parent: "", icerik: "EzoicOS'a hos geldin!\n\nBu bilgisayar senin kisisel RP cihazin.\nPosta, Dosyalar, Cizim, Galeri ve Haberler uygulamalarini kullanabilirsin.\n\nIyi rol yapmalar!", tarih: t, ts: n - 4000 },
        { id: "txt_notlar", tur: "txt", ad: "notlar.txt", parent: "dir_belgeler", icerik: "Ilk notum:\n- Sehirde yeni bir is ariyorum.\n- Belediye binasina ugrayacagim.\n- Aksam limanda bulusma var.", tarih: t, ts: n - 3000 },
        { id: "belge_kimlik", tur: "belge", ad: "kimlik.belge", parent: "dir_belgeler", icerik: "RP KIMLIK KAYDI\n\nAd: -\nSoyad: -\nMeslek: -\nSehir: -\n\nBu belgeyi duzenleyerek kendi kimlik bilgilerini yazabilirsin.", tarih: t, ts: n - 2000 },
        { id: "txt_sistem", tur: "txt", ad: "sistem.txt", parent: "dir_sistem", icerik: "EzoicOS v2.0\nMappet 1.12.2\n\nBilgisayar menusu basariyla kuruldu.\nHaber eklemek icin haberEkle(c) fonksiyonunu kullan.", tarih: t, ts: n - 1000 }
    ];
}

function dosyalarAl(p) {
    oyuncuHazirla(p);
    var key = "pc_files_" + lk(pName(p));
    var arr = loadJSON(key, null);
    if (!arr || Object.prototype.toString.call(arr) !== "[object Array]") arr = varsayilanDosyalar();
    var degisti = false;
    for (var i = 0; i < arr.length; i++) {
        var f = arr[i];
        var id0 = f ? f.id : null;
        var tur0 = f ? f.tur : null;
        var ad0 = f ? f.ad : null;
        var par0 = f ? f.parent : null;
        var ic0 = f ? f.icerik : null;
        var tar0 = f ? f.tarih : null;
        var ts0 = f ? f.ts : null;
        var nf = dosyaNormalize(f, i);
        if (!nf) { arr.splice(i, 1); i--; degisti = true; continue; }
        arr[i] = nf;
        if (id0 !== nf.id || tur0 !== nf.tur || ad0 !== nf.ad || par0 !== nf.parent || ic0 !== nf.icerik || tar0 !== nf.tarih || ts0 !== nf.ts) degisti = true;
    }
    if (degisti) saveJSON(key, arr);
    return arr;
}

function dosyalarYaz(p, arr) {
    saveJSON("pc_files_" + lk(pName(p)), arr);
}

function dosyaBulIn(arr, id) {
    if (!id) return null;
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
}

function dosyaBul(p, id) {
    return dosyaBulIn(dosyalarAl(p), id);
}

function dosyaCocuklar(p, parent) {
    var arr = dosyalarAl(p);
    var out = [];
    for (var i = 0; i < arr.length; i++) {
        if (String(arr[i].parent || "") === String(parent || "")) out.push(arr[i]);
    }
    out.sort(function (a, b) {
        var af = a.tur === "folder" ? 0 : 1;
        var bf = b.tur === "folder" ? 0 : 1;
        if (af !== bf) return af - bf;
        return String(a.ad).toLowerCase() < String(b.ad).toLowerCase() ? -1 : 1;
    });
    return out;
}

function dosyaYol(p, id) {
    var arr = dosyalarAl(p);
    var yol = [];
    var cur = id;
    var guard = 0;
    while (cur && guard < 30) {
        var f = dosyaBulIn(arr, cur);
        if (!f) break;
        yol.unshift(f);
        cur = f.parent;
        guard++;
    }
    return yol;
}

function dosyaYolStr(p, id) {
    var yol = dosyaYol(p, id);
    var s = "Ana Dizin";
    for (var i = 0; i < yol.length; i++) s += " / " + yol[i].ad;
    return s;
}

function dosyaSilRecursive(p, id) {
    var arr = dosyalarAl(p);
    var sil = {};
    sil[id] = 1;
    var deg = true;
    var guard = 0;
    while (deg && guard < 40) {
        deg = false;
        guard++;
        for (var i = 0; i < arr.length; i++) {
            if (sil[arr[i].parent] && !sil[arr[i].id]) { sil[arr[i].id] = 1; deg = true; }
        }
    }
    var kalan = [];
    var sayi = 0;
    for (var j = 0; j < arr.length; j++) {
        if (sil[arr[j].id]) sayi++;
        else kalan.push(arr[j]);
    }
    dosyalarYaz(p, kalan);
    return sayi;
}

function klasorBulAd(p, ad) {
    var arr = dosyalarAl(p);
    for (var i = 0; i < arr.length; i++) {
        if (arr[i].tur === "folder" && lk(arr[i].ad) === lk(ad)) return arr[i];
    }
    return null;
}

function resimKlasorId(p) {
    var f = klasorBulAd(p, "Resimler");
    if (f) return f.id;
    var arr = dosyalarAl(p);
    var id = uid("dir");
    arr.push({ id: id, tur: "folder", ad: "Resimler", parent: "", icerik: "", tarih: tarihStr(), ts: nowMs() });
    dosyalarYaz(p, arr);
    return id;
}

function dosyaBoyut(f) {
    if (!f) return 0;
    if (f.tur === "folder") return 0;
    return String(f.icerik || "").length;
}

function dosyaBoyutStr(n) {
    n = Number(n) || 0;
    if (n < 1024) return n + " B";
    return (Math.round(n / 102.4) / 10) + " KB";
}

function dosyaTurAd(tur) {
    if (tur === "folder") return "KLASOR";
    if (tur === "belge") return "BELGE";
    if (tur === "cizim") return "CIZIM";
    return "TXT";
}

function dosyaTurRenk(tur) {
    if (tur === "folder") return 0xfff59e0b;
    if (tur === "belge") return 0xff38bdf8;
    if (tur === "cizim") return 0xffec4899;
    return 0xff22c55e;
}

// =====================================================================
//  MAIL
// =====================================================================
function mailNormalize(m, i) {
    if (!m || typeof m !== "object") return null;
    if (!m.id) m.id = uid("m");
    if (!m.kim) m.kim = "Sistem";
    if (m.kime === null || m.kime === undefined) m.kime = "";
    if (!m.konu) m.konu = "(Konusuz)";
    if (m.icerik === null || m.icerik === undefined) m.icerik = "";
    if (!m.saat) m.saat = "00:00";
    if (!m.tarih) m.tarih = tarihStr();
    if (typeof m.okundu !== "boolean") m.okundu = false;
    if (m.kutu !== "gelen" && m.kutu !== "giden" && m.kutu !== "cop") m.kutu = "gelen";
    if (typeof m.yildiz !== "boolean") m.yildiz = false;
    if (typeof m.ts !== "number" || isNaN(m.ts)) m.ts = nowMs() - (i || 0) * 1000;
    return m;
}

function mailKutusuAl(isim) {
    var key = "pc_mail_" + lk(isim);
    var arr = loadJSON(key, null);
    if (!arr || !arr.length) arr = [];
    var deg = false;
    for (var i = 0; i < arr.length; i++) {
        var id0 = arr[i] ? arr[i].id : null;
        var ok0 = arr[i] ? arr[i].okundu : null;
        var ku0 = arr[i] ? arr[i].kutu : null;
        var nm = mailNormalize(arr[i], i);
        if (!nm) { arr.splice(i, 1); i--; deg = true; continue; }
        arr[i] = nm;
        if (id0 !== nm.id || ok0 !== nm.okundu || ku0 !== nm.kutu) deg = true;
    }
    if (deg) saveJSON(key, arr);
    return arr;
}

function mailKutusuYaz(isim, arr) {
    saveJSON("pc_mail_" + lk(isim), arr);
}

function maillerAl(p) {
    oyuncuHazirla(p);
    return mailKutusuAl(pName(p));
}

function maillerYaz(p, arr) {
    mailKutusuYaz(pName(p), arr);
}

function mailYerAc(arr) {
    while (arr.length >= CONFIG.maxMail) {
        var idx = -1;
        for (var i = arr.length - 1; i >= 0; i--) {
            if (arr[i].kutu === "cop") { idx = i; break; }
        }
        if (idx < 0) {
            for (var j = arr.length - 1; j >= 0; j--) {
                if (arr[j].okundu) { idx = j; break; }
            }
        }
        if (idx < 0) idx = arr.length - 1;
        arr.splice(idx, 1);
    }
}

function mailBul(p, id) {
    if (!id) return null;
    var arr = maillerAl(p);
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
}

function mailSay(p, kutu) {
    var arr = maillerAl(p);
    var n = 0;
    for (var i = 0; i < arr.length; i++) if (arr[i].kutu === kutu) n++;
    return n;
}

function okunmamisMailSayisi(p) {
    var arr = maillerAl(p);
    var n = 0;
    for (var i = 0; i < arr.length; i++) {
        if (arr[i].kutu === "gelen" && !arr[i].okundu) n++;
    }
    return n;
}

function mailGonder(c, p, kime, konu, icerik) {
    kime = trim(kime);
    konu = trim(konu);
    icerik = String(icerik === null || icerik === undefined ? "" : icerik);
    if (kime.length > 32) kime = kime.substring(0, 32);
    if (konu.length > 60) konu = konu.substring(0, 60);
    if (icerik.length > 4000) icerik = icerik.substring(0, 4000);
    if (!kime) return "Alici adi bos olamaz.";
    if (!icerik) return "Mesaj bos olamaz.";

    var ayar = ayarlarAl(p);
    var saat = saatStr(ayar);
    var tarih = tarihStr();
    var ts = nowMs();

    var hedef = mailKutusuAl(kime);
    mailYerAc(hedef);
    hedef.unshift({
        id: uid("m"),
        kim: pName(p),
        kime: kime,
        konu: konu || "(Konusuz)",
        icerik: icerik,
        saat: saat,
        tarih: tarih,
        okundu: false,
        kutu: "gelen",
        yildiz: false,
        ts: ts
    });
    mailKutusuYaz(kime, hedef);

    var benim = maillerAl(p);
    mailYerAc(benim);
    benim.unshift({
        id: uid("m"),
        kim: pName(p),
        kime: kime,
        konu: konu || "(Konusuz)",
        icerik: icerik,
        saat: saat,
        tarih: tarih,
        okundu: true,
        kutu: "giden",
        yildiz: false,
        ts: ts
    });
    maillerYaz(p, benim);

    var t = getOnline(c, kime);
    if (t) {
        if (bildirimAcik(t)) {
            try { t.send("§b[Posta] §e" + pName(p) + " §fsana mail gonderdi: §f" + kisalt(konu || "(Konusuz)", 34)); } catch (e) {}
        }
        ses(t, "minecraft:entity.experience_orb.pickup");
    }
    return "";
}

// =====================================================================
//  GALERI & CIZIM VERISI
// =====================================================================
function bosTuval() {
    var g = [];
    for (var y = 0; y < CONFIG.tuvalH; y++) {
        var row = [];
        for (var x = 0; x < CONFIG.tuvalW; x++) row.push(0xffffffff);
        g.push(row);
    }
    return g;
}

function klonGrid(grid) {
    var out = [];
    for (var y = 0; y < grid.length; y++) {
        var row = [];
        for (var x = 0; x < grid[y].length; x++) row.push(grid[y][x]);
        out.push(row);
    }
    return out;
}

function gridGecerli(g) {
    if (!g || !g.length || g.length !== CONFIG.tuvalH) return false;
    for (var y = 0; y < CONFIG.tuvalH; y++) {
        if (!g[y] || g[y].length !== CONFIG.tuvalW) return false;
    }
    return true;
}

function tuvalAl(p) {
    var raw = loadJSON("pc_paint_" + lk(pName(p)), null);
    if (!gridGecerli(raw)) return bosTuval();
    return raw;
}

function tuvalYaz(p, grid) {
    saveJSON("pc_paint_" + lk(pName(p)), grid);
}

function galeriNormalize(g, i) {
    if (!g || typeof g !== "object") return null;
    if (!g.id) g.id = uid("img");
    if (!g.ad) g.ad = "Cizim " + (i + 1);
    if (!gridGecerli(g.grid)) g.grid = bosTuval();
    if (!g.tarih) g.tarih = tarihStr();
    if (!g.saat) g.saat = "00:00";
    if (typeof g.ts !== "number" || isNaN(g.ts)) g.ts = nowMs() - (i || 0) * 1000;
    return g;
}

function galeriAl(p) {
    var key = "pc_gallery_" + lk(pName(p));
    var arr = loadJSON(key, null);
    if (!arr || !arr.length) arr = [];
    var deg = false;
    for (var i = 0; i < arr.length; i++) {
        var id0 = arr[i] ? arr[i].id : null;
        var ad0 = arr[i] ? arr[i].ad : null;
        var ng = galeriNormalize(arr[i], i);
        if (!ng) { arr.splice(i, 1); i--; deg = true; continue; }
        arr[i] = ng;
        if (id0 !== ng.id || ad0 !== ng.ad) deg = true;
    }
    if (deg) saveJSON(key, arr);
    return arr;
}

function galeriYaz(p, arr) {
    saveJSON("pc_gallery_" + lk(pName(p)), arr);
}

function galeriBul(p, id) {
    if (!id) return null;
    var arr = galeriAl(p);
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
}

function undoAl(p) {
    var a = loadJSON("pc_paint_undo_" + lk(pName(p)), null);
    return (a && a.length) ? a : [];
}

function undoYaz(p, a) {
    saveJSON("pc_paint_undo_" + lk(pName(p)), a);
}

function redoAl(p) {
    var a = loadJSON("pc_paint_redo_" + lk(pName(p)), null);
    return (a && a.length) ? a : [];
}

function redoYaz(p, a) {
    saveJSON("pc_paint_redo_" + lk(pName(p)), a);
}

function undoPush(p, grid) {
    var u = undoAl(p);
    u.push(klonGrid(grid));
    while (u.length > CONFIG.maxUndo) u.shift();
    undoYaz(p, u);
    redoYaz(p, []);
}

// =====================================================================
//  HABERLER
// =====================================================================
function varsayilanHaberler() {
    var t = tarihStr();
    var n = nowMs();
    return [
        { id: "n_baslangic_1", kategori: "Sehir", baslik: "Belediye Duyurusu", detay: "Yeni RP bolgesi ve belediye binasi hizmete girdi. Vatandaslar kayit islemleri icin belediyeye basvurabilir.", saat: "12:00", tarih: t, ts: n - 3600000 },
        { id: "n_baslangic_2", kategori: "Guvenlik", baslik: "Asayis Raporu", detay: "Merkez caddede devriye siklastirildi. Supheli arac ihbari uzerine guvenlik ekipleri bolgede.", saat: "14:30", tarih: t, ts: n - 7200000 },
        { id: "n_baslangic_3", kategori: "Ekonomi", baslik: "Piyasa Bulteni", detay: "Esnaf kayitlari acildi. Banka subesi yarin 10:00'da hizmete giriyor. Ticaret odasi yeni uyeler bekliyor.", saat: "18:15", tarih: t, ts: n - 10800000 },
        { id: "n_baslangic_4", kategori: "Etkinlik", baslik: "Sehir Bulusmasi", detay: "Cumartesi 20:00'da liman meydaninda buyuk bulusma var. Herkes davetli, guvenlik onlemleri alinacak.", saat: "20:00", tarih: t, ts: n - 14400000 },
        { id: "n_baslangic_5", kategori: "Sistem", baslik: "EzoicOS Guncellemesi", detay: "Bilgisayar menusu v2.0 ile Posta, Dosyalar, Cizim, Galeri ve Haberler yenilendi. Yeni temalar eklendi.", saat: "09:45", tarih: t, ts: n - 18000000 },
        { id: "n_baslangic_6", kategori: "Sehir", baslik: "Hava Durumu", detay: "Aksam saatlerinde saganak bekleniyor. Suruculere dikkat uyarisi yapildi. Limanda dalga yuksekligi artabilir.", saat: "07:20", tarih: t, ts: n - 21600000 }
    ];
}

function haberNormalize(n, i) {
    if (!n || typeof n !== "object") return null;
    if (!n.id) n.id = "n_old_" + (i || 0) + "_" + hashStr(n.baslik || n.detay || "");
    if (!n.kategori) n.kategori = "Sistem";
    if (n.kategori === "Şehir" || n.kategori === "Sehir") n.kategori = "Sehir";
    if (n.kategori === "Güvenlik" || n.kategori === "Guvenlik") n.kategori = "Guvenlik";
    if (n.kategori === "Ekonomi") n.kategori = "Ekonomi";
    if (n.kategori === "Etkinlik") n.kategori = "Etkinlik";
    if (n.kategori === "Sistem") n.kategori = "Sistem";
    if (n.kategori === "Genel" || n.kategori === "Sunucu") n.kategori = "Sistem";
    if (!n.baslik) n.baslik = "Sunucu Haberi";
    if (n.detay === null || n.detay === undefined) n.detay = "";
    if (!n.saat) n.saat = "00:00";
    if (!n.tarih) n.tarih = tarihStr();
    if (typeof n.ts !== "number" || isNaN(n.ts)) n.ts = nowMs() - (i || 0) * 60000;
    return n;
}

function haberleriAl() {
    var arr = loadJSON("pc_news_global", null);
    if (!arr || !arr.length) {
        arr = varsayilanHaberler();
        saveJSON("pc_news_global", arr);
        return arr;
    }
    var deg = false;
    for (var i = 0; i < arr.length; i++) {
        var id0 = arr[i] ? arr[i].id : null;
        var ka0 = arr[i] ? arr[i].kategori : null;
        var nh = haberNormalize(arr[i], i);
        if (!nh) { arr.splice(i, 1); i--; deg = true; continue; }
        arr[i] = nh;
        if (id0 !== nh.id || ka0 !== nh.kategori) deg = true;
    }
    if (deg) saveJSON("pc_news_global", arr);
    return arr;
}

function haberBul(id) {
    var arr = haberleriAl();
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
}

function okunanHaberler(p) {
    var a = loadJSON("pc_news_okunan_" + lk(pName(p)), null);
    return (a && a.length) ? a : [];
}

function haberOkunduMu(p, id) {
    var a = okunanHaberler(p);
    for (var i = 0; i < a.length; i++) if (a[i] === id) return true;
    return false;
}

function haberOkundu(p, id) {
    var a = okunanHaberler(p);
    for (var i = 0; i < a.length; i++) if (a[i] === id) return;
    a.push(id);
    while (a.length > 200) a.shift();
    saveJSON("pc_news_okunan_" + lk(pName(p)), a);
}

function haberTumunuOkundu(p) {
    var arr = haberleriAl();
    var a = okunanHaberler(p);
    var map = {};
    for (var i = 0; i < a.length; i++) map[a[i]] = 1;
    for (var j = 0; j < arr.length; j++) {
        if (!map[arr[j].id]) { a.push(arr[j].id); map[arr[j].id] = 1; }
    }
    while (a.length > 200) a.shift();
    saveJSON("pc_news_okunan_" + lk(pName(p)), a);
}

function okunmamisHaberSayisi(p) {
    var arr = haberleriAl();
    var a = okunanHaberler(p);
    var map = {};
    for (var i = 0; i < a.length; i++) map[a[i]] = 1;
    var n = 0;
    for (var j = 0; j < arr.length; j++) if (!map[arr[j].id]) n++;
    return n;
}

// =====================================================================
//  OYUNCU HAZIRLIGI
// =====================================================================
function oyuncuHazirla(p) {
    var me = lk(pName(p));
    var fKey = "pc_files_" + me;
    if (!getStr(fKey)) saveJSON(fKey, varsayilanDosyalar());

    var mKey = "pc_mail_" + me;
    if (!getStr(mKey)) {
        var t = tarihStr();
        var n = nowMs();
        saveJSON(mKey, [
            {
                id: "mail_hosgeldin",
                kim: "EzoicOS",
                kime: pName(p),
                konu: "EzoicOS'a Hos Geldiniz",
                icerik: "Kisisel bilgisayarin hazir.\n\nPosta ile diger oyunculara mail atabilir, Dosyalar ile belge olusturabilir, Cizim ile resim yapabilir ve Haberler ile sehirdeki gelismeleri takip edebilirsin.\n\nIyi kullanimlar!",
                saat: saatStr(varsayilanAyar()),
                tarih: t,
                okundu: false,
                kutu: "gelen",
                yildiz: true,
                ts: n
            }
        ]);
    }

    if (!getStr("pc_ayar_" + me)) saveJSON("pc_ayar_" + me, varsayilanAyar());
    if (!getStr("pc_gallery_" + me)) saveJSON("pc_gallery_" + me, []);
    if (!getStr("pc_paint_" + me)) saveJSON("pc_paint_" + me, bosTuval());
    if (!getStr("pc_paint_undo_" + me)) saveJSON("pc_paint_undo_" + me, []);
    if (!getStr("pc_paint_redo_" + me)) saveJSON("pc_paint_redo_" + me, []);
    if (!getStr("pc_news_okunan_" + me)) saveJSON("pc_news_okunan_" + me, []);
}

// =====================================================================
//  DURUM (UI STATE)
// =====================================================================
function durumOku(p) {
    var ayar = ayarlarAl(p);
    var app = stStr(p, "pc_app", "desktop");
    if (!appGecerli(app)) app = "desktop";

    var mailTab = stStr(p, "pc_mail_tab", "gelen");
    if (mailTab !== "gelen" && mailTab !== "giden" && mailTab !== "cop" && mailTab !== "yeni") mailTab = "gelen";

    var fileFolder = stStr(p, "pc_file_folder", "");
    var folderObj = dosyaBul(p, fileFolder);
    if (!folderObj || folderObj.tur !== "folder") fileFolder = "";

    var fileSec = stStr(p, "pc_file_sec", "");
    if (fileSec && !dosyaBul(p, fileSec)) fileSec = "";

    var paintAlet = stStr(p, "pc_paint_alet", "firca");
    if (paintAlet !== "firca" && paintAlet !== "silgi" && paintAlet !== "doldur" && paintAlet !== "cizgi" && paintAlet !== "secici") paintAlet = "firca";

    var paintRenk = stNum(p, "pc_paint_renk", 0xff1a1a1a);
    if (!paintRenk) paintRenk = 0xff1a1a1a;

    var paintFirca = stNum(p, "pc_paint_firca", 1);
    if (paintFirca !== 1 && paintFirca !== 2 && paintFirca !== 3) paintFirca = 1;

    var newsKat = stStr(p, "pc_news_kat", "Tumu");
    if (newsKat !== "Tumu" && newsKat !== "Sehir" && newsKat !== "Guvenlik" && newsKat !== "Ekonomi" && newsKat !== "Etkinlik" && newsKat !== "Sistem") newsKat = "Tumu";

    var ayarTab = stStr(p, "pc_ayar_tab", "Genel");
    if (ayarTab !== "Genel" && ayarTab !== "Gorunum" && ayarTab !== "Hesap" && ayarTab !== "Veriler" && ayarTab !== "Hakkinda") ayarTab = "Genel";

    var modal = stStr(p, "pc_modal", "");
    var modalTur = stStr(p, "pc_modal_tur", "klasor");

    var st = {
        app: app,
        ayar: ayar,
        tema: TEMALAR[ayar.tema],
        duvar: DUVARLAR[ayar.duvar],

        start: stNum(p, "pc_start", 0) === 1,
        bildirim: stNum(p, "pc_bildirim", 0) === 1,
        ctx: stNum(p, "pc_ctx", 0) === 1,
        ctxX: stNum(p, "pc_ctx_x", 0),
        ctxY: stNum(p, "pc_ctx_y", 0),

        modal: modal,
        modalTur: modalTur,
        modalId: stStr(p, "pc_modal_id", ""),
        modalAd: stStr(p, "pc_modal_ad", ""),

        mailTab: mailTab,
        mailSec: stStr(p, "pc_mail_sec", ""),
        mailSayfa: Math.max(0, Math.floor(stNum(p, "pc_mail_sayfa", 0))),
        mailKime: stStr(p, "pc_mail_kime", ""),
        mailKonu: stStr(p, "pc_mail_konu", ""),
        mailIcerik: stStr(p, "pc_mail_icerik", ""),

        fileFolder: fileFolder,
        fileSec: fileSec,
        fileSayfa: Math.max(0, Math.floor(stNum(p, "pc_file_sayfa", 0))),
        fileAra: stStr(p, "pc_file_ara", ""),
        fileTaslak: stStr(p, "pc_file_taslak", ""),
        fileTaslakId: stStr(p, "pc_file_taslak_id", ""),

        paintAlet: paintAlet,
        paintRenk: paintRenk,
        paintFirca: paintFirca,
        paintBas: stStr(p, "pc_paint_bas", ""),
        paintBaslik: stStr(p, "pc_paint_baslik", ""),

        galeriSec: stStr(p, "pc_galeri_sec", ""),
        galeriSayfa: Math.max(0, Math.floor(stNum(p, "pc_galeri_sayfa", 0))),

        newsKat: newsKat,
        newsSec: stStr(p, "pc_news_sec", ""),
        newsSayfa: Math.max(0, Math.floor(stNum(p, "pc_news_sayfa", 0))),

        ayarTab: ayarTab,
        mesaj: stStr(p, "pc_mesaj", ""),
        mesajTs: stNum(p, "pc_mesaj_ts", 0)
    };
    st.overlay = !!(st.start || st.bildirim || st.ctx || st.modal);
    return st;
}

// =====================================================================
//  CIZIM YARDIMCILARI
// =====================================================================
function makeG(panel, hx, hy) {
    var G = { panel: panel, hx: hx, hy: hy, act: null, hitEnabled: true };

    G.rect = function (x, y, w, h, c) {
        if (panel && w > 0 && h > 0) {
            panel.rect(Math.round(x), Math.round(y), Math.round(w), Math.round(h), c);
        }
    };

    G.grad = function (x, y, w, h, a, b, horiz) {
        if (panel && w > 0 && h > 0) {
            panel.gradient(Math.round(x), Math.round(y), Math.round(w), Math.round(h), a, b, !!horiz);
        }
    };

    G.text = function (s, x, y, c, ax, ay) {
        if (panel) {
            panel.text(String(s === null || s === undefined ? "" : s), Math.round(x), Math.round(y), c,
                ax === undefined ? 0 : ax, ay === undefined ? 0 : ay);
        }
    };

    G.hit = function (x, y, w, h, act) {
        if (!G.hitEnabled || G.act !== null) return;
        if (G.hx >= x && G.hx < x + w && G.hy >= y && G.hy < y + h) G.act = act;
    };

    G.btn = function (x, y, w, h, act, bg, label, fg, border) {
        if (border) G.rect(x, y, w, h, border);
        var ix = x + (border ? 1 : 0);
        var iy = y + (border ? 1 : 0);
        var iw = w - (border ? 2 : 0);
        var ih = h - (border ? 2 : 0);
        if (iw < 2 || ih < 2) { ix = x; iy = y; iw = w; ih = h; }

        G.rect(ix, iy, iw, ih, bg);
        G.rect(ix, iy, iw, 1, renkAc(bg, 1.28));
        G.rect(ix, iy, 1, ih, renkAc(bg, 1.28));
        G.rect(ix, iy + ih - 1, iw, 1, renkKarart(bg, 0.62));
        G.rect(ix + iw - 1, iy, 1, ih, renkKarart(bg, 0.62));

        if (label !== null && label !== undefined && label !== "") {
            G.text(label, x + w / 2, y + Math.floor((h - 8) / 2), fg === undefined ? 0xffffffff : fg, 0.5, 0);
        }
        if (act) G.hit(x, y, w, h, act);
    };

    G.badge = function (x, y, text, bg, fg) {
        var w = Math.max(10, String(text).length * 5 + 4);
        G.rect(x, y, w, 9, bg);
        G.text(text, x + w / 2, y + 1, fg === undefined ? 0xffffffff : fg, 0.5, 0);
    };

    return G;
}

function ikonCdm(G, ad, x, y, s) {
    var d = CDM_IKONLAR[ad];
    if (!d) return;
    var u = s / 14;
    for (var i = 0; i < d.length; i++) {
        var r = d[i];
        G.rect(x + r[0] * u, y + r[1] * u, r[2] * u, u, r[3]);
    }
}

function ikon(G, tur, x, y, s, c, c2) {
    if (CDM_IKONLAR[tur]) { ikonCdm(G, tur, x, y, s); return; }
    if (!c2) c2 = renkKarart(c, 0.5);
    var u = s / 16;

    function R(px, py, pw, ph, col) {
        G.rect(x + px * u, y + py * u, pw * u, ph * u, col === undefined ? c : col);
    }

    if (tur === "mail") {
        R(1, 3, 14, 10, c);
        R(2, 4, 12, 8, c2);
        R(2, 4, 2, 1, c); R(3, 5, 2, 1, c); R(4, 6, 2, 1, c); R(5, 7, 2, 1, c);
        R(12, 4, 2, 1, c); R(11, 5, 2, 1, c); R(10, 6, 2, 1, c); R(9, 7, 2, 1, c);
        R(7, 8, 2, 1, c);
    } else if (tur === "folder") {
        R(1, 4, 6, 2, c);
        R(1, 6, 14, 8, c);
        R(2, 7, 12, 6, c2);
        R(2, 7, 12, 1, renkAc(c, 1.2));
    } else if (tur === "paint") {
        R(2, 5, 12, 8, c);
        R(3, 6, 10, 6, c2);
        R(4, 7, 2, 2, 0xffef4444);
        R(7, 7, 2, 2, 0xfffbbf24);
        R(10, 7, 2, 2, 0xff22c55e);
        R(4, 10, 2, 2, 0xff3b82f6);
        R(7, 10, 2, 2, 0xffa855f7);
        R(11, 1, 2, 7, c);
        R(10, 1, 3, 2, c2);
    } else if (tur === "gallery") {
        R(1, 3, 14, 10, c);
        R(2, 4, 12, 8, c2);
        R(4, 9, 3, 2, c);
        R(6, 7, 3, 4, c);
        R(9, 8, 3, 3, c);
        R(11, 5, 2, 2, c);
    } else if (tur === "news") {
        R(2, 2, 12, 12, c);
        R(3, 3, 10, 10, c2);
        R(4, 4, 8, 1, c);
        R(4, 6, 8, 1, c);
        R(4, 8, 5, 1, c);
        R(4, 10, 8, 1, c);
        R(4, 12, 6, 1, c);
    } else if (tur === "settings") {
        R(6, 6, 4, 4, c);
        R(7, 1, 2, 3, c); R(7, 12, 2, 3, c);
        R(1, 7, 3, 2, c); R(12, 7, 3, 2, c);
        R(3, 3, 2, 2, c); R(11, 3, 2, 2, c);
        R(3, 11, 2, 2, c); R(11, 11, 2, 2, c);
        R(7, 7, 2, 2, c2);
    } else if (tur === "pc") {
        R(1, 3, 14, 9, c);
        R(2, 4, 12, 7, c2);
        R(7, 12, 2, 2, c);
        R(5, 14, 6, 1, c);
        R(3, 5, 4, 1, renkAc(c, 1.2));
    } else if (tur === "start") {
        R(2, 2, 5, 5, c);
        R(9, 2, 5, 5, c);
        R(2, 9, 5, 5, c);
        R(9, 9, 5, 5, c);
    } else if (tur === "bell") {
        R(4, 3, 8, 8, c);
        R(7, 1, 2, 2, c);
        R(3, 11, 10, 2, c);
        R(7, 13, 2, 2, c);
        R(5, 4, 6, 6, c2);
    } else if (tur === "wifi") {
        R(2, 11, 12, 2, c);
        R(4, 8, 8, 2, c);
        R(6, 5, 4, 2, c);
        R(7, 13, 2, 2, c);
    } else if (tur === "battery") {
        R(1, 5, 12, 6, c);
        R(2, 6, 8, 4, c2);
        R(13, 7, 2, 2, c);
        R(3, 7, 6, 2, renkAc(c, 1.2));
    } else if (tur === "search") {
        R(3, 3, 8, 2, c);
        R(3, 9, 8, 2, c);
        R(3, 5, 2, 4, c);
        R(9, 5, 2, 4, c);
        R(11, 11, 3, 2, c);
    } else if (tur === "trash") {
        R(3, 3, 10, 2, c);
        R(4, 5, 8, 9, c);
        R(6, 7, 1, 5, c2);
        R(9, 7, 1, 5, c2);
        R(2, 2, 12, 1, c);
    } else if (tur === "user") {
        R(5, 2, 6, 6, c);
        R(3, 9, 10, 5, c);
        R(4, 10, 8, 3, c2);
    } else if (tur === "power") {
        R(7, 2, 2, 6, c);
        R(4, 5, 2, 2, c);
        R(10, 5, 2, 2, c);
        R(3, 7, 2, 4, c);
        R(11, 7, 2, 4, c);
        R(5, 11, 6, 2, c);
    } else if (tur === "star") {
        G.text("*", x + s / 2, y + s / 2 - 4, c, 0.5, 0);
    } else if (tur === "check") {
        G.text("OK", x + s / 2, y + s / 2 - 4, c, 0.5, 0);
    } else if (tur === "dot") {
        R(6, 6, 4, 4, c);
    }
}

function avatar(G, x, y, s, name, t) {
    var h = hashStr(name);
    var tenler = [0xfff1c27d, 0xffe0ac69, 0xffc68642, 0xff8d5524, 0xff5c3a21];
    var saclar = [0xff2b1b12, 0xff5a3825, 0xffd6b25e, 0xff1a1a1a, 0xff8b2e2e];
    var ten = tenler[h % tenler.length];
    var sac = saclar[(h >>> 3) % saclar.length];
    var u = s / 24;

    G.rect(x, y, s, s, t.cam2);
    G.rect(x + 1, y + 1, s - 2, s - 2, renkKarart(t.cam2, 0.75));

    function R(px, py, pw, ph, col) {
        G.rect(x + px * u, y + py * u, pw * u, ph * u, col);
    }

    R(4, 2, 16, 14, ten);
    R(3, 1, 18, 5, sac);
    R(3, 5, 3, 7, sac);
    R(18, 5, 3, 7, sac);
    R(7, 8, 2, 2, 0xff1a1a1a);
    R(15, 8, 2, 2, 0xff1a1a1a);
    R(10, 12, 4, 1, 0xff7a3b2e);
    R(5, 16, 14, 8, 0xff2f6fe0);
    R(11, 16, 2, 8, 0xffe8f1ff);
}

function kart(G, x, y, w, h, t) {
    G.rect(x, y, w, h, t.cam);
    G.rect(x, y, w, 1, t.cizgi);
    G.rect(x, y + h - 1, w, 1, renkKarart(t.cizgi, 0.7));
    G.rect(x, y, 1, h, t.cizgi);
    G.rect(x + w - 1, y, 1, h, renkKarart(t.cizgi, 0.7));
    G.grad(x + 1, y + 1, w - 2, Math.floor(h * 0.4), renkAlpha(t.vurgu, 0x14), renkAlpha(t.vurgu, 0x00));
}

function metinCiz(G, metin, x, y, maxKar, maxSatir, renk, satirH) {
    var ls = sar(metin, maxKar, maxSatir);
    if (!satirH) satirH = 10;
    for (var i = 0; i < ls.length; i++) G.text(ls[i], x, y + i * satirH, renk, 0, 0);
    return ls.length * satirH;
}

// =====================================================================
//  ARKAPLAN / UST BAR / GOREV CUBUGU
// =====================================================================
function cizDuvarKagit(G, st, x, y, w, h) {
    var d = st.duvar;
    G.grad(x, y, w, h, d.a, d.b);

    for (var n = 0; n < 6; n++) {
        var nx = x + ((n * 197 + 71) % w);
        var ny = y + ((n * 113 + 41) % Math.floor(h * 0.7));
        var nw = 120 + (n % 3) * 70;
        var nh = 40 + (n % 4) * 16;
        G.grad(nx, ny, nw, nh, renkAlpha(d.c, 0x1c), renkAlpha(d.c, 0x00));
    }

    for (var i = 0; i < 96; i++) {
        var sx = x + ((i * 137 + 53) % w);
        var sy = y + ((i * 89 + 31) % Math.floor(h * 0.82));
        if (i % 11 === 0) {
            G.rect(sx, sy, 2, 1, 0xccffffff);
            G.rect(sx, sy - 1, 1, 3, 0x88ffffff);
        } else {
            G.rect(sx, sy, 1, 1, i % 3 === 0 ? 0x99ffffff : 0x55ffffff);
        }
    }

    var tur = d.tur === undefined ? 0 : d.tur;

    if (tur === 1) {
        G.grad(x, y + h - 170, w, 170, 0x00000000, renkAlpha(0xffb347, 0x2a));
        var daglar = [[0, 54], [70, 92], [150, 66], [230, 108], [320, 72], [410, 96], [500, 64], [590, 88], [670, 58]];
        for (var m = 0; m < daglar.length; m++) {
            var mx = x + daglar[m][0] - 40;
            var mh = daglar[m][1];
            G.rect(mx, y + h - mh, 120, mh, 0xff120608);
        }
        G.rect(x, y + h - 24, w, 24, 0xff0c0305);
    } else if (tur === 2) {
        for (var a = 0; a < 7; a++) {
            var ay = y + 40 + a * 18;
            G.grad(x + 60 + a * 40, ay, w - 160, 26, renkAlpha(0xff3fe08a, 0x22), renkAlpha(0xff3fe08a, 0x00));
        }
        for (var t2 = 0; t2 < 40; t2++) {
            G.rect(x + ((t2 * 173 + 19) % w), y + 30 + ((t2 * 61) % 180), 1, 2, 0x66b6ffd8);
        }
    } else {
        var pr = Math.floor(h * 0.3);
        var px = x + Math.floor(w * 0.74);
        var py = y + Math.floor(h * 0.3);
        for (var yy = -pr; yy <= pr; yy++) {
            var half = Math.floor(Math.sqrt(pr * pr - yy * yy));
            G.rect(px - half, py + yy, half * 2, 1, renkAlpha(d.c, 0xaa));
        }
        for (var yh = -pr; yh <= 0; yh++) {
            var half2 = Math.floor(Math.sqrt(pr * pr - yh * yh));
            G.rect(px - half2 + Math.floor(pr * 0.35), py + yh, Math.floor(half2 * 0.7), 1, 0x33ffffff);
        }
        if (tur === 3) {
            G.rect(px - pr - 26, py, pr * 2 + 52, 2, 0x66e0d0ff);
            G.rect(px - pr - 12, py + 4, pr * 2 + 24, 1, 0x44e0d0ff);
        }
    }

    G.text("EZOIC OS", x + w - 14, y + h - 22, 0x18ffffff, 1, 0);
}
function cizUstBar(G, p, st) {
    var t = st.tema;
    G.rect(0, 0, W, TOP, t.bar);
    G.rect(0, 0, W, 1, 0xff5c6167);
    G.rect(0, TOP - 1, W, 1, 0xff1b1e21);

    G.rect(10, 6, 6, 6, t.vurgu2);
    G.rect(18, 6, 6, 6, 0xff7c8792);
    G.rect(10, 14, 6, 6, 0xff7c8792);
    G.rect(18, 14, 6, 6, t.vurgu2);

    G.text("EZOICBOOK", 32, 7, t.yazi, 0, 0);
    G.text("|", 106, 7, 0xff7c8792, 0, 0);

    var baslik = appAdi(st.app).toUpperCase();
    if (st.modal) baslik = "ONAY";
    else if (st.start) baslik = "UYGULAMALAR";
    else if (st.bildirim) baslik = "BILDIRIMLER";
    else if (st.ctx) baslik = "MASAUSTU";
    G.text(baslik, 116, 7, t.vurgu2, 0, 0);

    G.text(saatStr(st.ayar), W - 118, 6, t.yazi, 1, 0);
    G.text(tarihStr(), W - 118, 16, t.soluk, 1, 0);

    G.btn(W - 54, 3, 22, 20, "bildirim", st.bildirim ? t.vurgu : 0xff3a3f45, "", t.yazi, 0xff2b2f33);
    ikon(G, "bell", W - 50, 7, 14, t.yazi);
    var unread = okunmamisMailSayisi(p) + okunmamisHaberSayisi(p);
    if (unread > 0) G.badge(W - 42, 1, unread > 9 ? "9+" : String(unread), t.kotu, t.yazi);

    G.btn(W - 28, 3, 22, 20, "kapat", 0xff7a2f2f, "", t.yazi, 0xff2b2f33);
    ikon(G, "power", W - 24, 7, 12, t.yazi);
}
function cizTaskbar(G, p, st) {
    var t = st.tema;
    var y = H - TASKH;
    G.rect(0, y, W, TASKH, 0xff141414);
    G.rect(0, y, W, 1, 0xff000000);
    G.rect(0, y + 1, W, 1, 0xff3c3c3c);

    G.btn(6, y + 3, 34, 32, "start", st.start ? 0xff2f5f8f : 0xff262626, "", t.yazi, 0xff000000);
    ikon(G, "start", 13, y + 10, 20, t.yazi);

    var x = 46;
    for (var i = 0; i < UYGULAMALAR.length; i++) {
        var u = UYGULAMALAR[i];
        var aktif = st.app === u.id;
        G.btn(x, y + 3, 34, 32, "app:" + u.id, aktif ? 0xff2f5f8f : 0xff262626, "", t.yazi, 0xff000000);
        ikon(G, u.ikon, x + 3, y + 5, 28, t.vurgu2);
        if (aktif) G.rect(x + 3, y + 32, 28, 2, t.vurgu2);

        if (u.id === "mail") {
            var um = okunmamisMailSayisi(p);
            if (um > 0) G.badge(x + 24, y + 3, um > 9 ? "9+" : String(um), t.kotu, t.yazi);
        }
        if (u.id === "news") {
            var uh = okunmamisHaberSayisi(p);
            if (uh > 0) G.badge(x + 24, y + 3, uh > 9 ? "9+" : String(uh), t.kotu, t.yazi);
        }
        x += 38;
    }

    G.rect(x + 4, y + 8, 1, 22, 0xff3c3c3c);

    G.text(saatStr(st.ayar), W - 54, y + 8, t.yazi, 1, 0);
    G.text(tarihStr(), W - 54, y + 20, t.soluk, 1, 0);

    G.btn(W - 42, y + 3, 36, 32, "masaustu", 0xff262626, "", t.yazi, 0xff000000);
    G.rect(W - 34, y + 11, 20, 13, t.soluk);
    G.rect(W - 32, y + 13, 16, 9, 0xff262626);
    G.rect(W - 28, y + 26, 8, 2, t.soluk);
}
function cizPencere(G, p, st) {
    var t = st.tema;

    G.rect(WIN_X + 6, WIN_Y + 6, WIN_W, WIN_H, 0x44000000);
    G.rect(WIN_X, WIN_Y, WIN_W, WIN_H, 0xff23262a);
    G.rect(WIN_X + 2, WIN_Y + 2, WIN_W - 4, WIN_H - 4, t.cam);

    G.rect(WIN_X + 2, WIN_Y + 2, WIN_W - 4, 24, t.bar);
    G.rect(WIN_X + 2, WIN_Y + 2, WIN_W - 4, 1, 0xff5c6167);
    G.rect(WIN_X + 2, WIN_Y + 26, WIN_W - 4, 1, 0xff1b1e21);

    ikon(G, appIkon(st.app), WIN_X + 10, WIN_Y + 7, 14, t.vurgu2);
    G.text(appAdi(st.app).toUpperCase(), WIN_X + 30, WIN_Y + 9, t.yazi, 0, 0);
    G.text("EzoicBook", WIN_X + WIN_W - 118, WIN_Y + 9, t.soluk, 0, 0);

    G.btn(WIN_X + WIN_W - 30, WIN_Y + 5, 22, 18, "kapat", 0xff7a2f2f, "X", t.yazi, 0xff2b2f33);

    G.rect(APP_X - 2, APP_Y - 2, APP_W + 4, APP_H + 4, 0xff23262a);
    G.rect(APP_X, APP_Y, APP_W, APP_H, t.cam);
}
function hizliButon(G, x, y, w, h, act, label, ik, t) {
    G.rect(x, y, w, h, t.cam2);
    G.rect(x, y, w, 1, t.cizgi);
    G.rect(x, y, 2, h, t.vurgu);
    ikon(G, ik, x + 6, y + Math.floor((h - 12) / 2), 12, t.vurgu2);
    G.text(label, x + 22, y + Math.floor((h - 8) / 2), t.yazi, 0, 0);
    G.hit(x, y, w, h, act);
}

function appDesktop(G, p, st) {
    var t = st.tema;
    var cw = 96, ch = 100;
    var x0 = 44, y0 = 44;

    for (var i = 0; i < DESK_IKONLAR.length; i++) {
        var ik = DESK_IKONLAR[i];
        var col = i % 4;
        var row = Math.floor(i / 4);
        var x = x0 + col * cw;
        var y = y0 + row * ch;
        var tehlike = ik.id === "kapat";

        G.rect(x + 3, y + 4, 64, 64, 0x33000000);
        G.rect(x, y, 64, 64, tehlike ? 0x33ff5555 : 0x22000000);
        G.rect(x, y, 64, 1, 0x2effffff);
        G.rect(x, y, 1, 64, 0x2effffff);
        G.rect(x, y + 63, 64, 1, 0x33000000);
        G.rect(x + 63, y, 1, 64, 0x33000000);
        ikon(G, ik.ikon, x + 18, y + 18, 28, tehlike ? 0xffff8a8a : t.vurgu2);

        G.text(ik.ad, x + 33, y + 71, 0xcc000000, 0.5, 0);
        G.text(ik.ad, x + 32, y + 70, 0xffffffff, 0.5, 0);

        if (tehlike) G.hit(x, y, 64, 84, "kapat");
        else if (ik.id === "about") G.hit(x, y, 64, 84, "about");
        else G.hit(x, y, 64, 84, "app:" + ik.id);
    }

    var bilgiX = W - 34;
    var online = 1;
    try { if (typeof ONLINE_SAYI === "number") online = ONLINE_SAYI; } catch (e) {}
    G.text(kisalt(pName(p), 20), bilgiX, 44, 0xffffffff, 1, 0);
    G.text("EzoicBook Pro", bilgiX, 58, 0xffd7e2ee, 1, 0);
    G.text(gunAdi() + ", " + tarihStr(), bilgiX, 72, 0xffb9c2cc, 1, 0);
    G.text(String(online) + " oyuncu cevrimici", bilgiX, 86, 0xff9bedf2, 1, 0);

    G.text("EZOIC OS  " + CONFIG.surum, W - 14, H - TASKH - 20, 0x22ffffff, 1, 0);
}
function mailListe(p, st) {
    var arr = maillerAl(p);
    var out = [];
    for (var i = 0; i < arr.length; i++) {
        if (st.mailTab === "gelen" && arr[i].kutu === "gelen") out.push(arr[i]);
        else if (st.mailTab === "giden" && arr[i].kutu === "giden") out.push(arr[i]);
        else if (st.mailTab === "cop" && arr[i].kutu === "cop") out.push(arr[i]);
    }
    out.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
    return out;
}

function mailNavItem(G, x, y, w, h, label, count, active, act, t) {
    G.rect(x, y, w, h, active ? t.secim : t.cam2);
    if (active) G.rect(x, y, 3, h, t.vurgu);
    G.text(label, x + 10, y + Math.floor((h - 8) / 2), active ? t.yazi : t.soluk, 0, 0);
    if (count > 0) {
        G.rect(x + w - 28, y + 7, 20, 12, active ? t.vurgu : t.cizgi);
        G.text(String(count), x + w - 18, y + 9, t.yazi, 0.5, 0);
    }
    G.hit(x, y, w, h, act);
}

function mailCompose(G, p, st) {
    var t = st.tema;
    var rx = 398, ry = 66, rw = 300, rh = 336;

    G.rect(rx, ry, rw, rh, t.cam2);
    G.rect(rx, ry, rw, 1, t.cizgi);
    G.text("YENI MAIL", rx + 12, ry + 8, t.yazi, 0, 0);
    G.text("Alici cevrimdisi olsa bile mail kutusuna birakilir.", rx + 12, ry + 22, t.soluk, 0, 0);

    G.text("Kime", rx + 12, ry + 42, t.soluk, 0, 0);
    G.rect(rx + 10, ry + 54, rw - 20, 18, t.cam);
    G.text("Konu", rx + 12, ry + 80, t.soluk, 0, 0);
    G.rect(rx + 10, ry + 92, rw - 20, 18, t.cam);
    G.text("Mesaj", rx + 12, ry + 118, t.soluk, 0, 0);
    G.rect(rx + 10, ry + 130, rw - 20, 160, t.cam);

    G.text("Karakter: " + String(st.mailIcerik.length), rx + 12, ry + 296, t.soluk, 0, 0);
    G.btn(rx + 10, ry + rh - 28, 90, 22, "mail_send", t.vurgu, "Gonder", t.yazi, t.vurgu2);
    G.btn(rx + 106, ry + rh - 28, 70, 22, "mail_cancel", t.cam, "Vazgec", t.yazi, t.cizgi);
    G.btn(rx + 182, ry + rh - 28, 78, 22, "mail_clear_draft", t.cam, "Temizle", t.soluk, t.cizgi);
}

function mailReader(G, p, st) {
    var t = st.tema;
    var rx = 398, ry = 66, rw = 300, rh = 336;
    var m = mailBul(p, st.mailSec);

    G.rect(rx, ry, rw, rh, t.cam2);
    G.rect(rx, ry, rw, 1, t.cizgi);

    if (!m) {
        ikon(G, "mail", rx + rw / 2 - 20, ry + 90, 40, t.cizgi);
        G.text("Bir mail sec", rx + rw / 2, ry + 144, t.soluk, 0.5, 0);
        G.text("Soldaki listeden bir mail ac.", rx + rw / 2, ry + 158, t.soluk, 0.5, 0);
        return;
    }

    var bas = sar(m.konu, 40, 2);
    for (var i = 0; i < bas.length; i++) G.text(bas[i], rx + 12, ry + 10 + i * 11, t.yazi, 0, 0);
    var metaY = ry + 36;
    G.text((m.kutu === "giden" ? "Kime: " : "Kimden: ") + (m.kutu === "giden" ? m.kime : m.kim), rx + 12, metaY, t.soluk, 0, 0);
    G.text(m.tarih + "  " + m.saat, rx + 12, metaY + 12, t.soluk, 0, 0);
    if (m.yildiz) G.text("* Yildizli", rx + rw - 12, metaY, t.uyari, 1, 0);
    G.rect(rx + 12, metaY + 25, rw - 24, 1, t.cizgi);

    var govde = sar(m.icerik, 44, 16);
    for (var g = 0; g < govde.length; g++) G.text(govde[g], rx + 12, metaY + 34 + g * 10, t.yazi, 0, 0);

    var by = ry + rh - 28;
    if (m.kutu === "cop") {
        G.btn(rx + 10, by, 82, 22, "mail_restore:" + m.id, t.iyi, "Geri Al", 0xff06140c, t.cizgi);
        G.btn(rx + 98, by, 86, 22, "mail_purge:" + m.id, t.kotu, "Kalici Sil", t.yazi, t.cizgi);
    } else if (m.kutu === "giden") {
        G.btn(rx + 10, by, 96, 22, "mail_tekrar:" + m.id, t.vurgu, "Tekrar Gonder", t.yazi, t.vurgu2);
        G.btn(rx + 112, by, 58, 22, "mail_star:" + m.id, t.cam, m.yildiz ? "Yildiz*" : "Yildiz", m.yildiz ? t.uyari : t.soluk, t.cizgi);
        G.btn(rx + 176, by, 58, 22, "mail_del:" + m.id, t.kotu, "Sil", t.yazi, t.cizgi);
    } else {
        G.btn(rx + 10, by, 82, 22, "mail_reply:" + m.id, t.vurgu, "Yanitla", t.yazi, t.vurgu2);
        G.btn(rx + 98, by, 58, 22, "mail_star:" + m.id, t.cam, m.yildiz ? "Yildiz*" : "Yildiz", m.yildiz ? t.uyari : t.soluk, t.cizgi);
        G.btn(rx + 162, by, 58, 22, "mail_del:" + m.id, t.kotu, "Sil", t.yazi, t.cizgi);
    }
}

function appMail(G, p, st) {
    var t = st.tema;
    var navX = 22, navY = 66, navW = 132, navH = 336;
    var listX = 162, listY = 66, listW = 228, listH = 336;

    G.rect(navX, navY, navW, navH, t.cam2);
    G.rect(navX, navY, navW, 1, t.cizgi);
    G.text("POSTA", navX + 10, navY + 7, t.yazi, 0, 0);
    G.text("EzoicMail", navX + 10, navY + 20, t.soluk, 0, 0);
    G.rect(navX + 8, navY + 34, navW - 16, 1, t.cizgi);

    var gelen = mailSay(p, "gelen");
    var giden = mailSay(p, "giden");
    var cop = mailSay(p, "cop");

    mailNavItem(G, navX + 8, navY + 42, navW - 16, 28, "Gelen Kutusu", gelen, st.mailTab === "gelen", "mail_tab:gelen", t);
    mailNavItem(G, navX + 8, navY + 74, navW - 16, 28, "Giden Kutusu", giden, st.mailTab === "giden", "mail_tab:giden", t);
    mailNavItem(G, navX + 8, navY + 106, navW - 16, 28, "Cop Kutusu", cop, st.mailTab === "cop", "mail_tab:cop", t);
    G.btn(navX + 8, navY + 144, navW - 16, 26, "mail_tab:yeni", st.mailTab === "yeni" ? t.vurgu : t.secim, "+ Yeni Mail", t.yazi, t.cizgi);

    G.rect(navX + 8, navY + navH - 58, navW - 16, 1, t.cizgi);
    G.text("DEPOLAMA", navX + 10, navY + navH - 48, t.soluk, 0, 0);
    var toplam = gelen + giden + cop;
    G.text(String(toplam) + " / " + CONFIG.maxMail, navX + navW - 10, navY + navH - 48, t.yazi, 1, 0);
    G.rect(navX + 10, navY + navH - 34, navW - 20, 5, t.cam);
    G.rect(navX + 10, navY + navH - 34, Math.max(1, Math.floor((navW - 20) * Math.min(1, toplam / CONFIG.maxMail))), 5, t.vurgu);
    G.text("Okunmamis: " + okunmamisMailSayisi(p), navX + 10, navY + navH - 22, t.soluk, 0, 0);

    if (st.mailTab === "yeni") {
        mailCompose(G, p, st);
        return;
    }

    var liste = mailListe(p, st);
    var per = 6;
    var maxSayfa = Math.max(0, Math.ceil(liste.length / per) - 1);
    var sayfa = Math.min(st.mailSayfa, maxSayfa);
    var bas = sayfa * per;

    G.rect(listX, listY, listW, listH, t.cam2);
    G.rect(listX, listY, listW, 1, t.cizgi);
    G.text(st.mailTab === "gelen" ? "GELEN KUTUSU" : (st.mailTab === "giden" ? "GIDEN KUTUSU" : "COP KUTUSU"), listX + 10, listY + 7, t.yazi, 0, 0);
    G.text(String(sayfa + 1) + "/" + String(maxSayfa + 1), listX + listW - 10, listY + 7, t.soluk, 1, 0);

    if (st.mailTab === "gelen") {
        G.btn(listX + listW - 108, listY + 20, 98, 16, "mail_readall", t.cam, "Tumunu Okundu", t.soluk, t.cizgi);
    } else if (st.mailTab === "cop" && cop > 0) {
        G.btn(listX + listW - 108, listY + 20, 98, 16, "mail_empty", t.kotu, "Copu Bosalt", t.yazi, t.cizgi);
    }

    var rowY = listY + 42;
    if (!liste.length) {
        G.text("Bu kutu bos.", listX + 12, rowY + 16, t.soluk, 0, 0);
    }

    for (var i = 0; i < per; i++) {
        var idx = bas + i;
        if (idx >= liste.length) break;
        var m = liste[idx];
        var y = rowY + i * 44;
        var sec = st.mailSec === m.id;
        G.rect(listX + 6, y, listW - 12, 40, sec ? t.secim : (i % 2 === 0 ? t.cam : t.cam2));
        G.rect(listX + 6, y, 3, 40, sec ? t.vurgu : (m.okundu ? t.cizgi : t.vurgu2));
        G.text(kisalt(m.kutu === "giden" ? "Kime: " + m.kime : m.kim, 24), listX + 16, y + 5, m.okundu ? t.soluk : t.yazi, 0, 0);
        G.text(kisalt(m.konu, 27), listX + 16, y + 18, m.okundu ? t.soluk : t.yazi, 0, 0);
        G.text(m.saat, listX + listW - 16, y + 5, t.soluk, 1, 0);
        if (!m.okundu && m.kutu === "gelen") G.rect(listX + listW - 20, y + 28, 5, 5, t.vurgu2);
        if (m.yildiz) G.text("*", listX + listW - 20, y + 17, t.uyari, 0.5, 0);
        G.hit(listX + 6, y, listW - 12, 40, "mail_open:" + m.id);
    }

    G.btn(listX + 8, listY + listH - 26, 26, 18, "mail_pg:-", t.cam, "<", t.yazi, t.cizgi);
    G.btn(listX + listW - 34, listY + listH - 26, 26, 18, "mail_pg:+", t.cam, ">", t.yazi, t.cizgi);

    mailReader(G, p, st);
}

// =====================================================================
//  DOSYALAR
// =====================================================================
function fileQuickItem(G, x, y, w, h, label, ik, count, active, act, t) {
    G.rect(x, y, w, h, active ? t.secim : t.cam2);
    if (active) G.rect(x, y, 3, h, t.vurgu);
    ikon(G, ik, x + 7, y + Math.floor((h - 12) / 2), 12, active ? t.vurgu2 : t.soluk);
    G.text(label, x + 24, y + Math.floor((h - 8) / 2), active ? t.yazi : t.soluk, 0, 0);
    if (count > 0) G.text(String(count), x + w - 8, y + Math.floor((h - 8) / 2), t.soluk, 1, 0);
    G.hit(x, y, w, h, act);
}

function dosyaListe(p, st) {
    var arr = dosyalarAl(p);
    var out = [];
    var q = lk(st.fileAra);
    if (q) {
        for (var i = 0; i < arr.length; i++) {
            if (lk(arr[i].ad).indexOf(q) >= 0) out.push(arr[i]);
        }
    } else {
        out = dosyaCocuklar(p, st.fileFolder);
    }
    out.sort(function (a, b) {
        var af = a.tur === "folder" ? 0 : 1;
        var bf = b.tur === "folder" ? 0 : 1;
        if (af !== bf) return af - bf;
        return String(a.ad).toLowerCase() < String(b.ad).toLowerCase() ? -1 : 1;
    });
    return out;
}

function fileBreadcrumb(G, p, st, x, y, maxW, t) {
    var yol = dosyaYol(p, st.fileFolder);
    var bas = 0;
    if (yol.length > 3) bas = yol.length - 3;

    var cx = x;
    if (bas > 0) {
        G.text("...", cx, y, t.soluk, 0, 0);
        cx += 18;
    }
    G.text("Ana Dizin", cx, y, t.vurgu2, 0, 0);
    G.hit(cx, y - 2, 54, 12, "file_go:");
    cx += 58;
    for (var i = bas; i < yol.length; i++) {
        G.text("/", cx, y, t.soluk, 0, 0);
        cx += 8;
        var ad = kisalt(yol[i].ad, 14);
        if (cx + ad.length * 6 > x + maxW) break;
        G.text(ad, cx, y, i === yol.length - 1 ? t.yazi : t.soluk, 0, 0);
        G.hit(cx, y - 2, ad.length * 6 + 4, 12, "file_go:" + yol[i].id);
        cx += ad.length * 6 + 6;
    }
}

function fileRow(G, p, st, f, x, y, w, t, arama) {
    var sec = st.fileSec === f.id;
    G.rect(x, y, w, 28, sec ? t.secim : t.cam2);
    G.rect(x, y, 2, 28, sec ? t.vurgu : renkAlpha(dosyaTurRenk(f.tur), 0x66));
    ikon(G, f.tur === "folder" ? "folder" : (f.tur === "cizim" ? "gallery" : "news"), x + 7, y + 7, 14, dosyaTurRenk(f.tur));

    G.text(kisalt(f.ad, 25), x + 26, y + 5, t.yazi, 0, 0);
    var alt = dosyaTurAd(f.tur);
    if (f.tur === "folder") alt += "  |  " + String(dosyaCocuklar(p, f.id).length) + " oge";
    else alt += "  |  " + dosyaBoyutStr(dosyaBoyut(f));
    if (arama) alt = dosyaYolStr(p, f.parent) + "  |  " + alt;
    G.text(kisalt(alt, 34), x + 26, y + 16, t.soluk, 0, 0);

    G.btn(x + w - 22, y + 6, 16, 16, "file_del:" + f.id, renkAlpha(t.kotu, 0x44), "x", t.kotu, t.cizgi);
    G.hit(x, y, w - 24, 28, "file_open:" + f.id);
}

function fileSidebar(G, p, st, t) {
    var x = 22, y = 66, w = 136, h = 336;
    G.rect(x, y, w, h, t.cam2);
    G.rect(x, y, w, 1, t.cizgi);
    G.text("DOSYALAR", x + 10, y + 7, t.yazi, 0, 0);
    G.text("EzoicDrive", x + 10, y + 20, t.soluk, 0, 0);
    G.rect(x + 8, y + 34, w - 16, 1, t.cizgi);

    var belgeler = klasorBulAd(p, "Belgeler");
    var resimler = klasorBulAd(p, "Resimler");
    var sistem = klasorBulAd(p, "Sistem");

    fileQuickItem(G, x + 8, y + 42, w - 16, 26, "Ana Dizin", "folder", dosyaCocuklar(p, "").length, st.fileFolder === "" && !st.fileAra, "file_go:", t);
    fileQuickItem(G, x + 8, y + 72, w - 16, 26, "Belgeler", "news", belgeler ? dosyaCocuklar(p, belgeler.id).length : 0, st.fileFolder === (belgeler ? belgeler.id : ""), "file_go:" + (belgeler ? belgeler.id : ""), t);
    fileQuickItem(G, x + 8, y + 102, w - 16, 26, "Resimler", "gallery", resimler ? dosyaCocuklar(p, resimler.id).length : 0, st.fileFolder === (resimler ? resimler.id : ""), "file_go:" + (resimler ? resimler.id : ""), t);
    fileQuickItem(G, x + 8, y + 132, w - 16, 26, "Sistem", "settings", sistem ? dosyaCocuklar(p, sistem.id).length : 0, st.fileFolder === (sistem ? sistem.id : ""), "file_go:" + (sistem ? sistem.id : ""), t);

    G.btn(x + 8, y + 174, w - 16, 26, "file_new", t.vurgu, "+ Yeni", t.yazi, t.vurgu2);

    var arr = dosyalarAl(p);
    G.rect(x + 8, y + 214, w - 16, 1, t.cizgi);
    G.text("DEPOLAMA", x + 10, y + 224, t.soluk, 0, 0);
    G.text(String(arr.length) + " / " + CONFIG.maxDosya, x + w - 10, y + 224, t.yazi, 1, 0);
    G.rect(x + 10, y + 238, w - 20, 5, t.cam);
    G.rect(x + 10, y + 238, Math.max(1, Math.floor((w - 20) * Math.min(1, arr.length / CONFIG.maxDosya))), 5, t.vurgu);

    G.text("Ipucu:", x + 10, y + 258, t.soluk, 0, 0);
    metinCiz(G, "Klasor icine gir, belge sec ve duzenle. Yeni belge icin + Yeni.", x + 10, y + 270, 18, 5, t.soluk, 9);
}

function fileEditor(G, p, st, t) {
    var ex = 428, ey = 116, ew = 264, eh = 286;
    var f = dosyaBul(p, st.fileSec);

    G.rect(ex, ey, ew, eh, t.cam2);
    G.rect(ex, ey, ew, 1, t.cizgi);

    if (!f) {
        ikon(G, "folder", ex + ew / 2 - 20, ey + 64, 40, t.cizgi);
        G.text("Bir dosya sec", ex + ew / 2, ey + 120, t.soluk, 0.5, 0);
        G.text("Soldaki listeden bir belge ac.", ex + ew / 2, ey + 134, t.soluk, 0.5, 0);
        G.text("Yeni belge icin + Yeni.", ex + ew / 2, ey + 154, t.soluk, 0.5, 0);
        return;
    }

    ikon(G, f.tur === "folder" ? "folder" : (f.tur === "cizim" ? "gallery" : "news"), ex + 10, ey + 8, 16, dosyaTurRenk(f.tur));
    G.text(kisalt(f.ad, 28), ex + 32, ey + 8, t.yazi, 0, 0);
    G.text(dosyaTurAd(f.tur) + "  |  " + f.tarih, ex + 32, ey + 20, t.soluk, 0, 0);
    G.rect(ex + 10, ey + 36, ew - 20, 1, t.cizgi);

    if (f.tur === "folder") {
        var cocuk = dosyaCocuklar(p, f.id);
        ikon(G, "folder", ex + 12, ey + 52, 30, t.vurgu2);
        G.text(kisalt(f.ad, 26), ex + 50, ey + 54, t.yazi, 0, 0);
        G.text(String(cocuk.length) + " oge", ex + 50, ey + 68, t.soluk, 0, 0);
        G.text("Klasor yolu:", ex + 12, ey + 96, t.soluk, 0, 0);
        metinCiz(G, dosyaYolStr(p, f.id), ex + 12, ey + 110, 38, 3, t.yazi, 10);
        G.btn(ex + 12, ey + 150, 100, 22, "file_open:" + f.id, t.vurgu, "Klasoru Ac", t.yazi, t.vurgu2);
        G.btn(ex + 120, ey + 150, 74, 22, "file_rename:" + f.id, t.cam, "Yeniden Ad", t.yazi, t.cizgi);
        G.btn(ex + 12, ey + eh - 28, 70, 20, "file_del:" + f.id, t.kotu, "Sil", t.yazi, t.cizgi);
        return;
    }

    if (f.tur === "cizim") {
        var gi = galeriBul(p, f.galeriId);
        if (gi) {
            cizMini(G, gi.grid, ex + 12, ey + 50, 216, 144, 12, 8);
            cerceve(G, ex + 12, ey + 50, 216, 144, renkAlpha(t.cizgi, 0x88));
            G.text(kisalt(gi.ad, 28), ex + 12, ey + 204, t.yazi, 0, 0);
            G.text(gi.tarih + "  " + gi.saat, ex + 12, ey + 218, t.soluk, 0, 0);
        } else {
            G.text("Cizim verisi bulunamadi.", ex + 12, ey + 60, t.soluk, 0, 0);
        }
        G.btn(ex + 12, ey + eh - 28, 100, 20, "galeri_edit:" + f.galeriId, t.vurgu, "Duzenle", t.yazi, t.vurgu2);
        G.btn(ex + 120, ey + eh - 28, 70, 20, "file_del:" + f.id, t.kotu, "Sil", t.yazi, t.cizgi);
        return;
    }

    var icerik = (st.fileTaslakId === f.id) ? st.fileTaslak : f.icerik;
    G.text("ICERIK", ex + 12, ey + 46, t.soluk, 0, 0);
    G.rect(ex + 8, ey + 58, ew - 16, 170, t.cam);
    G.rect(ex + 8, ey + 58, ew - 16, 1, t.cizgi);

    var kelime = trim(icerik) ? trim(icerik).split(/\s+/).length : 0;
    G.text(String(icerik.length) + " karakter  |  " + String(kelime) + " kelime", ex + 12, ey + 236, t.soluk, 0, 0);
    G.btn(ex + 8, ey + eh - 30, 84, 22, "file_save", t.vurgu, "Kaydet", t.yazi, t.vurgu2);
    G.btn(ex + 98, ey + eh - 30, 74, 22, "file_rename:" + f.id, t.cam, "Yeniden Ad", t.yazi, t.cizgi);
    G.btn(ex + 178, ey + eh - 30, 66, 22, "file_del:" + f.id, t.kotu, "Sil", t.yazi, t.cizgi);
}

function appFiles(G, p, st) {
    var t = st.tema;
    fileSidebar(G, p, st, t);

    var mainX = 166, mainY = 66, mainW = 526, mainH = 336;
    G.rect(mainX, mainY, mainW, mainH, t.cam2);
    G.rect(mainX, mainY, mainW, 1, t.cizgi);

    fileBreadcrumb(G, p, st, mainX + 10, mainY + 6, mainW - 100, t);
    G.text(st.fileAra ? "ARAMA: " + kisalt(st.fileAra, 16) : "", mainX + 10, mainY + 20, st.fileAra ? t.uyari : t.soluk, 0, 0);

    G.rect(mainX + 10, mainY + 26, 148, 16, t.cam);
    G.btn(mainX + 162, mainY + 26, 34, 16, "file_search", t.vurgu, "Ara", t.yazi, t.cizgi);
    G.btn(mainX + 200, mainY + 26, 20, 16, "file_clear_search", t.cam, "x", t.soluk, t.cizgi);
    G.btn(mainX + mainW - 78, mainY + 24, 68, 18, "file_new", t.vurgu, "+ Yeni", t.yazi, t.vurgu2);

    var listX = mainX + 10, listY = mainY + 50, listW = 250, listH = 286;
    G.rect(listX, listY, listW, listH, t.cam);
    G.rect(listX, listY, listW, 1, t.cizgi);
    G.text(st.fileAra ? "ARAMA SONUCLARI" : "DOSYALAR", listX + 10, listY + 5, t.soluk, 0, 0);

    var liste = dosyaListe(p, st);
    var per = 8;
    var maxSayfa = Math.max(0, Math.ceil(liste.length / per) - 1);
    var sayfa = Math.min(st.fileSayfa, maxSayfa);
    var bas = sayfa * per;

    if (!liste.length) {
        G.text(st.fileAra ? "Sonuc bulunamadi." : "Bu klasor bos.", listX + 12, listY + 26, t.soluk, 0, 0);
    }

    for (var i = 0; i < per; i++) {
        var idx = bas + i;
        if (idx >= liste.length) break;
        fileRow(G, p, st, liste[idx], listX + 4, listY + 20 + i * 30, listW - 8, t, !!st.fileAra);
    }

    G.text(String(sayfa + 1) + "/" + String(maxSayfa + 1), listX + 10, listY + listH - 16, t.soluk, 0, 0);
    G.btn(listX + listW - 52, listY + listH - 20, 20, 16, "file_pg:-", t.cam2, "<", t.yazi, t.cizgi);
    G.btn(listX + listW - 28, listY + listH - 20, 20, 16, "file_pg:+", t.cam2, ">", t.yazi, t.cizgi);

    fileEditor(G, p, st, t);
}

// =====================================================================
//  CIZIM
// =====================================================================
function cizGrid(G, grid, x, y, cell) {
    for (var gy = 0; gy < grid.length; gy++) {
        for (var gx = 0; gx < grid[gy].length; gx++) {
            G.rect(x + gx * cell, y + gy * cell, cell, cell, grid[gy][gx]);
        }
    }
}

function cizMini(G, grid, x, y, w, h, cols, rows) {
    var cw = w / cols;
    var ch = h / rows;
    for (var gy = 0; gy < rows; gy++) {
        for (var gx = 0; gx < cols; gx++) {
            var sx = Math.floor(gx * grid[0].length / cols);
            var sy = Math.floor(gy * grid.length / rows);
            G.rect(x + gx * cw, y + gy * ch, cw + 1, ch + 1, grid[sy][sx]);
        }
    }
}

function fircaBas(grid, px, py, renk, boyut) {
    var bas = -Math.floor((boyut - 1) / 2);
    for (var oy = 0; oy < boyut; oy++) {
        for (var ox = 0; ox < boyut; ox++) {
            var x = px + bas + ox;
            var y = py + bas + oy;
            if (x >= 0 && x < CONFIG.tuvalW && y >= 0 && y < CONFIG.tuvalH) grid[y][x] = renk;
        }
    }
}

function doldur(grid, px, py, renk) {
    var eski = grid[py][px];
    if (eski === renk) return;
    var kuyruk = [[px, py]];
    var guard = 0;
    while (kuyruk.length && guard < 5000) {
        guard++;
        var c = kuyruk.shift();
        var x = c[0], y = c[1];
        if (x < 0 || x >= CONFIG.tuvalW || y < 0 || y >= CONFIG.tuvalH) continue;
        if (grid[y][x] !== eski) continue;
        grid[y][x] = renk;
        kuyruk.push([x + 1, y]);
        kuyruk.push([x - 1, y]);
        kuyruk.push([x, y + 1]);
        kuyruk.push([x, y - 1]);
    }
}

function cizgiCiz(grid, x0, y0, x1, y1, renk, boyut) {
    var dx = Math.abs(x1 - x0);
    var dy = Math.abs(y1 - y0);
    var sx = x0 < x1 ? 1 : -1;
    var sy = y0 < y1 ? 1 : -1;
    var err = dx - dy;
    var guard = 0;
    while (guard < 200) {
        guard++;
        fircaBas(grid, x0, y0, renk, boyut);
        if (x0 === x1 && y0 === y1) break;
        var e2 = 2 * err;
        if (e2 > -dy) { err -= dy; x0 += sx; }
        if (e2 < dx) { err += dx; y0 += sy; }
    }
}

function resimGeriAl(p) {
    var u = undoAl(p);
    if (!u.length) return false;
    var cur = tuvalAl(p);
    var prev = u.pop();
    undoYaz(p, u);
    var r = redoAl(p);
    r.push(cur);
    redoYaz(p, r);
    tuvalYaz(p, prev);
    return true;
}

function resimIleriAl(p) {
    var r = redoAl(p);
    if (!r.length) return false;
    var cur = tuvalAl(p);
    var next = r.pop();
    redoYaz(p, r);
    var u = undoAl(p);
    u.push(cur);
    undoYaz(p, u);
    tuvalYaz(p, next);
    return true;
}

function resimKaydet(p, st, ad) {
    ad = trim(ad);
    if (!ad) ad = "Cizim " + tarihStr() + " " + saatStr(st.ayar);

    var gal = galeriAl(p);
    if (gal.length >= CONFIG.maxGaleri) {
        return "Galeri dolu (" + CONFIG.maxGaleri + "). Once bir cizim sil.";
    }

    var grid = tuvalAl(p);
    var gid = uid("img");
    var galAd = galeriAdBenzersiz(p, kisalt(ad, 24), null);
    gal.unshift({
        id: gid,
        ad: galAd,
        grid: klonGrid(grid),
        tarih: tarihStr(),
        saat: saatStr(st.ayar),
        ts: nowMs()
    });
    galeriYaz(p, gal);

    var arr = dosyalarAl(p);
    if (arr.length < CONFIG.maxDosya) {
        var rid = resimKlasorId(p);
        arr = dosyalarAl(p);
        var cad = dosyaAdBenzersiz(p, rid, kisalt(galAd, 20) + ".cizim", "cizim", null);
        arr.push({
            id: uid("cizim"),
            tur: "cizim",
            ad: cad,
            parent: rid,
            icerik: "EzoicOS Cizim",
            galeriId: gid,
            tarih: tarihStr(),
            ts: nowMs()
        });
        dosyalarYaz(p, arr);
        return "Cizim galeriye ve Resimler klasorune kaydedildi.";
    }
    return "Cizim galeriye kaydedildi. Dosya limiti dolu.";
}

function appPaint(G, p, st) {
    var t = st.tema;
    var toolX = 22, toolY = 66, toolW = 150, toolH = 336;
    var cx = 180, cy = 94, cw = 384, ch = 256;

    G.rect(toolX, toolY, toolW, toolH, t.cam2);
    G.rect(toolX, toolY, toolW, 1, t.cizgi);
    G.text("ARACLAR", toolX + 10, toolY + 7, t.yazi, 0, 0);
    G.text("EzoicPaint", toolX + 10, toolY + 20, t.soluk, 0, 0);
    G.rect(toolX + 8, toolY + 34, toolW - 16, 1, t.cizgi);

    var araclar = [
        ["firca", "Firca"], ["silgi", "Silgi"], ["doldur", "Doldur"],
        ["cizgi", "Cizgi"], ["secici", "Secici"]
    ];
    for (var i = 0; i < araclar.length; i++) {
        var ay = toolY + 42 + i * 22;
        var aktif = st.paintAlet === araclar[i][0];
        G.rect(toolX + 8, ay, toolW - 16, 20, aktif ? t.vurgu : t.cam);
        if (aktif) G.rect(toolX + 8, ay, 3, 20, t.vurgu2);
        G.text(araclar[i][1], toolX + 18, ay + 6, aktif ? t.yazi : t.soluk, 0, 0);
        G.hit(toolX + 8, ay, toolW - 16, 20, "paint_tool:" + araclar[i][0]);
    }

    G.text("FIRCA BOYUTU", toolX + 10, toolY + 156, t.soluk, 0, 0);
    for (var b = 1; b <= 3; b++) {
        var bx = toolX + 8 + (b - 1) * 30;
        var baktif = st.paintFirca === b;
        G.btn(bx, toolY + 168, 24, 20, "paint_brush:" + b, baktif ? t.vurgu : t.cam, String(b) + "x", baktif ? t.yazi : t.soluk, t.cizgi);
    }

    G.text("RENKLER", toolX + 10, toolY + 196, t.soluk, 0, 0);
    for (var r = 0; r < RENKLER.length; r++) {
        var rx = toolX + 8 + (r % 4) * 19;
        var ry = toolY + 208 + Math.floor(r / 4) * 17;
        if (st.paintRenk === RENKLER[r]) {
            G.rect(rx - 2, ry - 2, 20, 20, t.yazi);
        }
        G.rect(rx, ry, 16, 16, RENKLER[r]);
        G.rect(rx, ry, 16, 1, 0x33ffffff);
        G.hit(rx, ry, 16, 16, "paint_color:" + RENKLER[r]);
    }

    G.rect(toolX + 8, toolY + 280, toolW - 16, 1, t.cizgi);
    G.btn(toolX + 8, toolY + 288, 60, 18, "paint_undo", t.cam, "Geri Al", t.yazi, t.cizgi);
    G.btn(toolX + 72, toolY + 288, 60, 18, "paint_redo", t.cam, "Ileri Al", t.yazi, t.cizgi);
    G.btn(toolX + 8, toolY + 310, 60, 18, "paint_clear", t.kotu, "Temizle", t.yazi, t.cizgi);
    G.btn(toolX + 72, toolY + 310, 60, 18, "paint_gallery", t.vurgu, "Galeri", t.yazi, t.cizgi);

    G.text("BASLIK", 180, 70, t.soluk, 0, 0);
    G.rect(230, 66, 170, 18, t.cam);

    G.rect(cx - 2, cy - 2, cw + 4, ch + 4, t.cizgi);
    G.rect(cx - 1, cy - 1, cw + 2, ch + 2, t.cam);
    var grid = tuvalAl(p);
    cizGrid(G, grid, cx, cy, CONFIG.tuvalPx);
    for (var gx = 0; gx <= CONFIG.tuvalW; gx++) G.rect(cx + gx * CONFIG.tuvalPx, cy, 1, ch, 0x22ffffff);
    for (var gy = 0; gy <= CONFIG.tuvalH; gy++) G.rect(cx, cy + gy * CONFIG.tuvalPx, cw, 1, 0x22ffffff);

    if (st.paintBas) {
        var bp = st.paintBas.split(":");
        var bx2 = parseInt(bp[0], 10), by2 = parseInt(bp[1], 10);
        if (!isNaN(bx2) && !isNaN(by2)) {
            G.rect(cx + bx2 * CONFIG.tuvalPx - 1, cy + by2 * CONFIG.tuvalPx - 1, CONFIG.tuvalPx + 2, 2, t.uyari);
            G.rect(cx + bx2 * CONFIG.tuvalPx - 1, cy + by2 * CONFIG.tuvalPx - 1, 2, CONFIG.tuvalPx + 2, t.uyari);
            G.rect(cx + bx2 * CONFIG.tuvalPx + CONFIG.tuvalPx - 1, cy + by2 * CONFIG.tuvalPx - 1, 2, CONFIG.tuvalPx + 2, t.uyari);
            G.rect(cx + bx2 * CONFIG.tuvalPx - 1, cy + by2 * CONFIG.tuvalPx + CONFIG.tuvalPx - 1, CONFIG.tuvalPx + 2, 2, t.uyari);
        }
    }
    G.hit(cx, cy, cw, ch, "paint_px");

    var ix = 572, iy = 94, iw = 126, ih = 256;
    G.rect(ix, iy, iw, ih, t.cam2);
    G.rect(ix, iy, iw, 1, t.cizgi);
    G.text("AKTIF RENK", ix + 8, iy + 8, t.soluk, 0, 0);
    G.rect(ix + 8, iy + 20, 32, 32, t.cam);
    G.rect(ix + 10, iy + 22, 28, 28, st.paintRenk);
    G.text("#" + ("00000000" + (st.paintRenk >>> 0).toString(16)).slice(-8).toUpperCase(), ix + 8, iy + 58, t.soluk, 0, 0);

    G.text("ALET", ix + 8, iy + 76, t.soluk, 0, 0);
    G.text(st.paintAlet.toUpperCase(), ix + 8, iy + 88, t.yazi, 0, 0);
    G.text("FIRCA", ix + 8, iy + 104, t.soluk, 0, 0);
    G.text(String(st.paintFirca) + "x" + String(st.paintFirca), ix + 8, iy + 116, t.yazi, 0, 0);
    G.text("TUVAL", ix + 8, iy + 132, t.soluk, 0, 0);
    G.text(String(CONFIG.tuvalW) + " x " + String(CONFIG.tuvalH), ix + 8, iy + 144, t.yazi, 0, 0);
    G.text("GALERI", ix + 8, iy + 160, t.soluk, 0, 0);
    G.text(String(galeriAl(p).length) + " / " + String(CONFIG.maxGaleri), ix + 8, iy + 172, t.yazi, 0, 0);

    G.rect(ix + 8, iy + 188, iw - 16, 1, t.cizgi);
    metinCiz(G, "Sol tik boyar. Sag tik siler. Cizgi aleti iki nokta ister.", ix + 8, iy + 196, 18, 5, t.soluk, 9);

    G.btn(ix + 4, iy + ih - 52, iw - 8, 22, "paint_save", t.vurgu, "Kaydet", t.yazi, t.vurgu2);
    G.btn(ix + 4, iy + ih - 26, 57, 18, "paint_gallery", t.cam, "Galeri", t.soluk, t.cizgi);
    G.btn(ix + 65, iy + ih - 26, 57, 18, "paint_new", t.cam, "Yeni", t.soluk, t.cizgi);
}

// =====================================================================
//  GALERI
// =====================================================================
function appGallery(G, p, st) {
    var t = st.tema;
    var gx = 22, gy = 66, gw = 430, gh = 336;
    var dx = 460, dy = 66, dw = 238, dh = 336;

    G.text("GALERI", gx, gy + 2, t.yazi, 0, 0);
    G.text(String(galeriAl(p).length) + " cizim", gx + 54, gy + 2, t.soluk, 0, 0);
    G.btn(gx + gw - 88, gy, 88, 20, "paint_new", t.vurgu, "+ Yeni Cizim", t.yazi, t.vurgu2);

    var gal = galeriAl(p);
    var per = 6;
    var maxSayfa = Math.max(0, Math.ceil(gal.length / per) - 1);
    var sayfa = Math.min(st.galeriSayfa, maxSayfa);
    var bas = sayfa * per;

    G.rect(gx, gy + 26, gw, gh - 26, t.cam2);
    G.rect(gx, gy + 26, gw, 1, t.cizgi);

    if (!gal.length) {
        ikon(G, "gallery", gx + gw / 2 - 22, gy + 96, 44, t.cizgi);
        G.text("Henuz cizim yok", gx + gw / 2, gy + 154, t.soluk, 0.5, 0);
        G.text("Cizim uygulamasindan ilk resmini yap.", gx + gw / 2, gy + 168, t.soluk, 0.5, 0);
    }

    for (var i = 0; i < per; i++) {
        var idx = bas + i;
        if (idx >= gal.length) break;
        var it = gal[idx];
        var col = i % 3;
        var row = Math.floor(i / 3);
        var x = gx + 4 + col * 143;
        var y = gy + 32 + row * 138;
        var sec = st.galeriSec === it.id;

        G.rect(x, y, 137, 132, sec ? t.secim : t.cam);
        G.rect(x, y, 137, 1, sec ? t.vurgu2 : t.cizgi);
        cizMini(G, it.grid, x + 8, y + 8, 120, 72, 12, 8);
        cerceve(G, x + 8, y + 8, 120, 72, renkAlpha(t.cizgi, 0x66));
        G.text(kisalt(it.ad, 19), x + 8, y + 88, t.yazi, 0, 0);
        G.text(it.tarih + " " + it.saat, x + 8, y + 100, t.soluk, 0, 0);
        G.text(String(it.grid[0].length) + "x" + String(it.grid.length), x + 129, y + 88, t.soluk, 1, 0);
        G.hit(x, y, 137, 132, "galeri_open:" + it.id);
    }

    G.text(String(sayfa + 1) + "/" + String(maxSayfa + 1), gx + 8, gy + gh - 16, t.soluk, 0, 0);
    G.btn(gx + gw - 52, gy + gh - 20, 20, 16, "galeri_pg:-", t.cam, "<", t.yazi, t.cizgi);
    G.btn(gx + gw - 28, gy + gh - 20, 20, 16, "galeri_pg:+", t.cam, ">", t.yazi, t.cizgi);

    G.rect(dx, dy, dw, dh, t.cam2);
    G.rect(dx, dy, dw, 1, t.cizgi);

    var secili = galeriBul(p, st.galeriSec);
    if (!secili) {
        ikon(G, "gallery", dx + dw / 2 - 20, dy + 70, 40, t.cizgi);
        G.text("Bir cizim sec", dx + dw / 2, dy + 126, t.soluk, 0.5, 0);
        G.text("Detay ve duzenleme burada.", dx + dw / 2, dy + 140, t.soluk, 0.5, 0);
        return;
    }

    G.text("ONIZLEME", dx + 10, dy + 8, t.soluk, 0, 0);
    cizGrid(G, secili.grid, dx + 11, dy + 24, 9);
    cerceve(G, dx + 11, dy + 24, 216, 144, renkAlpha(t.cizgi, 0x88));

    G.text(kisalt(secili.ad, 30), dx + 10, dy + 180, t.yazi, 0, 0);
    G.text(secili.tarih + "  " + secili.saat, dx + 10, dy + 194, t.soluk, 0, 0);
    G.text("Boyut: " + String(secili.grid[0].length) + " x " + String(secili.grid.length), dx + 10, dy + 208, t.soluk, 0, 0);

    G.btn(dx + 10, dy + dh - 56, 100, 20, "galeri_edit:" + secili.id, t.vurgu, "Duzenle", t.yazi, t.vurgu2);
    G.btn(dx + 116, dy + dh - 56, 100, 20, "galeri_rename:" + secili.id, t.cam, "Yeniden Ad", t.yazi, t.cizgi);
    G.btn(dx + 10, dy + dh - 30, 100, 20, "galeri_del:" + secili.id, t.kotu, "Sil", t.yazi, t.cizgi);
    G.btn(dx + 116, dy + dh - 30, 100, 20, "paint_new", t.cam, "Yeni Cizim", t.yazi, t.cizgi);
}

// =====================================================================
//  UI YARDIMCILARI
// =====================================================================
function cerceve(G, x, y, w, h, c) {
    G.rect(x, y, w, 1, c);
    G.rect(x, y + h - 1, w, 1, c);
    G.rect(x, y, 1, h, c);
    G.rect(x + w - 1, y, 1, h, c);
}

function clamp(v, a, b) {
    v = Number(v);
    if (isNaN(v)) v = a;
    return v < a ? a : (v > b ? b : v);
}

function yenidenAc(c, p) {
    var ad = pName(p);
    try { p.closeUI(); } catch (e) {}
    try {
        c.scheduleScript(1, function (ctx) {
            try {
                var pl = ctx.getServer().getPlayer(ad);
                if (pl) uiAc(ctx, pl);
            } catch (e2) {}
        });
    } catch (e3) {}
}

function yerindeCiz(c, p, st) {
    try {
        var uc = p.getUIContext();
        if (!uc) return false;
        var panel = uc.get("panel");
        if (!panel) return false;
        panel.removeAll();
        cizPC(panel, p, st, -1, -1);
        return true;
    } catch (e) {
        return false;
    }
}

function setApp(p, app) {
    if (!appGecerli(app)) app = "desktop";
    ss(p, "pc_app", app);
    ss(p, "pc_start", 0);
    ss(p, "pc_bildirim", 0);
    ss(p, "pc_ctx", 0);
    ss(p, "pc_modal", "");
    ss(p, "pc_modal_id", "");
    ss(p, "pc_modal_ad", "");
    ss(p, "pc_paint_bas", "");
    if (app === "files") {
        ss(p, "pc_file_ara", "");
        ss(p, "pc_file_sayfa", 0);
        ss(p, "pc_file_taslak", "");
        ss(p, "pc_file_taslak_id", "");
    }
    if (app === "news") ss(p, "pc_news_sayfa", 0);
    if (app === "gallery") ss(p, "pc_galeri_sayfa", 0);
}

function overlayKapat(p) {
    ss(p, "pc_start", 0);
    ss(p, "pc_bildirim", 0);
    ss(p, "pc_ctx", 0);
    ss(p, "pc_modal", "");
    ss(p, "pc_modal_id", "");
    ss(p, "pc_modal_ad", "");
}

function modalAc(p, tur, id, ad) {
    ss(p, "pc_modal", tur);
    ss(p, "pc_modal_id", id || "");
    ss(p, "pc_modal_ad", ad || "");
    ss(p, "pc_start", 0);
    ss(p, "pc_bildirim", 0);
    ss(p, "pc_ctx", 0);
}

function modalKapat(p) {
    overlayKapat(p);
}

function temizAd(s, def) {
    s = trim(String(s === null || s === undefined ? "" : s));
    s = s.replace(/[\r\n\t]/g, " ");
    s = s.replace(/[\\\/:*?"<>|]/g, "_");
    s = s.replace(/\s+/g, " ");
    if (s.length > 28) s = s.substring(0, 28);
    s = trim(s);
    if (!s) s = def || "Yeni";
    return s;
}

function dosyaAdBenzersiz(p, parent, ad, tur, haricId) {
    var arr = dosyalarAl(p);
    var ad0 = String(ad === null || ad === undefined ? "" : ad);
    var uzanti = "";
    if (tur !== "folder") {
        var nokta = ad0.lastIndexOf(".");
        if (nokta > 0) {
            uzanti = ad0.substring(nokta);
            ad0 = ad0.substring(0, nokta);
        }
    }
    var aday = ad0 + uzanti;
    var sayac = 2;
    while (sayac < 30) {
        var varMi = false;
        for (var i = 0; i < arr.length; i++) {
            if (haricId && arr[i].id === haricId) continue;
            if (String(arr[i].parent || "") !== String(parent || "")) continue;
            if (lk(arr[i].ad) === lk(aday)) { varMi = true; break; }
        }
        if (!varMi) return aday;
        aday = ad0 + " (" + sayac + ")" + uzanti;
        sayac++;
    }
    return ad0 + " (" + nowMs() + ")" + uzanti;
}

function galeriAdBenzersiz(p, ad, haricId) {
    var arr = galeriAl(p);
    var ad0 = String(ad === null || ad === undefined ? "" : ad);
    if (!trim(ad0)) ad0 = "Cizim";
    var aday = ad0;
    var sayac = 2;
    while (sayac < 30) {
        var varMi = false;
        for (var i = 0; i < arr.length; i++) {
            if (haricId && arr[i].id === haricId) continue;
            if (lk(arr[i].ad) === lk(aday)) { varMi = true; break; }
        }
        if (!varMi) return aday;
        aday = ad0 + " (" + sayac + ")";
        sayac++;
    }
    return ad0 + " (" + nowMs() + ")";
}

function tuvalDolu(grid) {
    if (!grid || !grid.length) return false;
    for (var y = 0; y < grid.length; y++) {
        for (var x = 0; x < grid[y].length; x++) {
            if (grid[y][x] !== 0xffffffff) return true;
        }
    }
    return false;
}

function galeriYukle(p, id) {
    var g = galeriBul(p, id);
    if (!g) return false;
    undoPush(p, tuvalAl(p));
    tuvalYaz(p, klonGrid(g.grid));
    ss(p, "pc_paint_baslik", g.ad);
    return true;
}

function tbEkle(ui, id, x, y, w, h, deger, maxLen, tip) {
    var tb;
    var s = String(deger === null || deger === undefined ? "" : deger);
    if (tip === "area") tb = ui.textarea(s);
    else tb = ui.textbox(s);
    tb.id(id);
    tb.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h).anchor(0, 0);
    tb.updateDelay(120);
    try { tb.noBackground(); } catch (e) {}
    try { tb.color(0xe8f1ff); } catch (e2) {}
    if (maxLen && tip !== "area") {
        try { tb.maxLength(maxLen); } catch (e3) {}
    }
    return tb;
}

function metinleriOku(p, uc, st) {
    var d = null;
    try { d = uc.getData(); } catch (e) { return; }
    if (!d) return;

    function varMi(id) {
        try { return d.has(id); } catch (e) { return false; }
    }
    function al(id) {
        try { return String(d.getString(id)); } catch (e) { return ""; }
    }

    if (varMi("tb_mail_kime")) ss(p, "pc_mail_kime", al("tb_mail_kime"));
    if (varMi("tb_mail_konu")) ss(p, "pc_mail_konu", al("tb_mail_konu"));
    if (varMi("tb_mail_icerik")) {
        var mi = al("tb_mail_icerik");
        if (mi.length > 4000) mi = mi.substring(0, 4000);
        ss(p, "pc_mail_icerik", mi);
    }
    if (varMi("tb_file_ara")) ss(p, "pc_file_ara", al("tb_file_ara"));
    if (varMi("tb_paint_baslik")) ss(p, "pc_paint_baslik", al("tb_paint_baslik"));
    if (varMi("tb_modal_input")) ss(p, "pc_modal_ad", al("tb_modal_input"));

    if (varMi("tb_file_icerik")) {
        var f = dosyaBul(p, st.fileSec);
        if (f && (f.tur === "txt" || f.tur === "belge")) {
            var fi = al("tb_file_icerik");
            if (fi.length > 20000) fi = fi.substring(0, 20000);
            ss(p, "pc_file_taslak", fi);
            ss(p, "pc_file_taslak_id", f.id);
        }
    }
}

function modalInputVar(st) {
    return st.modal === "file_new" || st.modal === "file_rename" ||
        st.modal === "galeri_rename" || st.modal === "paint_save";
}

function modalTanimi(st) {
    var d = {
        baslik: "Onay",
        aciklama: "",
        onay: "Tamam",
        input: modalInputVar(st),
        tur: false,
        tehlike: false
    };

    if (st.modal === "file_new") {
        d.baslik = "Yeni Olustur";
        d.aciklama = "Olusturulacak ogenin adini yaz ve turunu sec.";
        d.onay = "Olustur";
        d.tur = true;
    } else if (st.modal === "file_rename") {
        d.baslik = "Yeniden Adlandir";
        d.aciklama = "Dosya veya klasor icin yeni bir ad yaz.";
        d.onay = "Kaydet";
    } else if (st.modal === "file_del") {
        d.baslik = "Silme Onayi";
        d.aciklama = "Bu oge kalici olarak silinecek. Klasorler icindekilerle birlikte silinir.";
        d.onay = "Sil";
        d.tehlike = true;
    } else if (st.modal === "galeri_rename") {
        d.baslik = "Cizimi Adlandir";
        d.aciklama = "Galeride gorunecek yeni adi yaz.";
        d.onay = "Kaydet";
    } else if (st.modal === "galeri_del") {
        d.baslik = "Cizimi Sil";
        d.aciklama = "Bu cizim galeriden ve bagli dosyalardan kalici olarak silinecek.";
        d.onay = "Sil";
        d.tehlike = true;
    } else if (st.modal === "paint_save") {
        d.baslik = "Cizimi Kaydet";
        d.aciklama = "Cizim galeriye ve Resimler klasorune kaydedilecek.";
        d.onay = "Kaydet";
    } else if (st.modal === "paint_clear" || st.modal === "paint_new") {
        d.baslik = "Tuvali Temizle";
        d.aciklama = "Tuvaldeki tum cizim silinecek. Geri Al ile kurtarabilirsin.";
        d.onay = "Temizle";
        d.tehlike = true;
    } else if (st.modal === "mail_empty") {
        d.baslik = "Copu Bosalt";
        d.aciklama = "Cop kutusundaki tum mailler kalici olarak silinecek.";
        d.onay = "Bosalt";
        d.tehlike = true;
    } else if (st.modal === "veri_reset") {
        d.baslik = "Verileri Sifirla";
        d.aciklama = "Dosyalar, mailler, cizimler ve ayarlar sifirlanacak. Bu islem geri alinamaz.";
        d.onay = "Sifirla";
        d.tehlike = true;
    }
    return d;
}

function modalHedefAd(p, st) {
    if (st.modal === "file_rename" || st.modal === "file_del") {
        var f = dosyaBul(p, st.modalId);
        return f ? f.ad : "-";
    }
    if (st.modal === "galeri_rename" || st.modal === "galeri_del") {
        var g = galeriBul(p, st.modalId);
        return g ? g.ad : "-";
    }
    if (st.modal === "file_new") return dosyaYolStr(p, st.fileFolder);
    return "";
}

// =====================================================================
//  HABERLER
// =====================================================================
function haberKategoriSayisi(kat, arr) {
    if (kat === "Tumu") return arr.length;
    var n = 0;
    for (var i = 0; i < arr.length; i++) if (arr[i].kategori === kat) n++;
    return n;
}

function appNews(G, p, st) {
    var t = st.tema;
    var navX = 22, navY = 66, navW = 132, navH = 336;
    var listX = 162, listY = 66, listW = 270, listH = 336;
    var readX = 440, readY = 66, readW = 258, readH = 336;

    var hepsi = haberleriAl();
    var okunan = okunanHaberler(p);
    var okMap = {};
    for (var o = 0; o < okunan.length; o++) okMap[okunan[o]] = 1;

    G.rect(navX, navY, navW, navH, t.cam2);
    G.rect(navX, navY, navW, 1, t.cizgi);
    G.text("HABERLER", navX + 10, navY + 7, t.yazi, 0, 0);
    G.text("EzoicHaber", navX + 10, navY + 20, t.soluk, 0, 0);
    G.rect(navX + 8, navY + 34, navW - 16, 1, t.cizgi);

    var katlar = ["Tumu", "Sehir", "Guvenlik", "Ekonomi", "Etkinlik", "Sistem"];
    for (var i = 0; i < katlar.length; i++) {
        var ky = navY + 42 + i * 30;
        var aktif = st.newsKat === katlar[i];
        var sayi = haberKategoriSayisi(katlar[i], hepsi);
        G.rect(navX + 8, ky, navW - 16, 26, aktif ? t.secim : t.cam);
        if (aktif) G.rect(navX + 8, ky, 3, 26, t.vurgu);
        G.rect(navX + 16, ky + 9, 8, 8, katlar[i] === "Tumu" ? t.soluk : kategoriRenk(katlar[i]));
        G.text(katlar[i], navX + 30, ky + 9, aktif ? t.yazi : t.soluk, 0, 0);
        G.text(String(sayi), navX + navW - 14, ky + 9, t.soluk, 1, 0);
        G.hit(navX + 8, ky, navW - 16, 26, "news_cat:" + katlar[i]);
    }

    G.rect(navX + 8, navY + navH - 76, navW - 16, 1, t.cizgi);
    G.text("TOPLAM", navX + 10, navY + navH - 64, t.soluk, 0, 0);
    G.text(String(hepsi.length) + " haber", navX + navW - 10, navY + navH - 64, t.yazi, 1, 0);
    G.text("OKUNMAMIS", navX + 10, navY + navH - 50, t.soluk, 0, 0);
    G.text(String(okunmamisHaberSayisi(p)), navX + navW - 10, navY + navH - 50, t.uyari, 1, 0);
    G.btn(navX + 8, navY + navH - 34, navW - 16, 24, "news_readall", t.cam, "Tumunu Okundu", t.yazi, t.cizgi);

    var liste = [];
    for (var j = 0; j < hepsi.length; j++) {
        if (st.newsKat === "Tumu" || hepsi[j].kategori === st.newsKat) liste.push(hepsi[j]);
    }

    var per = 5;
    var maxSayfa = Math.max(0, Math.ceil(liste.length / per) - 1);
    var sayfa = Math.min(st.newsSayfa, maxSayfa);
    var bas = sayfa * per;

    G.rect(listX, listY, listW, listH, t.cam2);
    G.rect(listX, listY, listW, 1, t.cizgi);
    G.text(st.newsKat === "Tumu" ? "TUM HABERLER" : st.newsKat.toUpperCase(), listX + 10, listY + 7, t.yazi, 0, 0);
    G.text(String(sayfa + 1) + "/" + String(maxSayfa + 1), listX + listW - 10, listY + 7, t.soluk, 1, 0);
    G.rect(listX + 8, listY + 20, listW - 16, 1, t.cizgi);

    if (!liste.length) {
        G.text("Bu kategoride haber yok.", listX + 12, listY + 40, t.soluk, 0, 0);
    }

    for (var k = 0; k < per; k++) {
        var idx = bas + k;
        if (idx >= liste.length) break;
        var hb = liste[idx];
        var ry = listY + 30 + k * 52;
        var sec = st.newsSec === hb.id;
        var okundu = !!okMap[hb.id];

        G.rect(listX + 6, ry, listW - 12, 48, sec ? t.secim : (k % 2 === 0 ? t.cam : t.cam2));
        G.rect(listX + 6, ry, 3, 48, sec ? t.vurgu : kategoriRenk(hb.kategori));
        G.text(kisalt(hb.kategori.toUpperCase(), 12), listX + 16, ry + 5, kategoriRenk(hb.kategori), 0, 0);
        G.text(kisalt(hb.baslik, 31), listX + 16, ry + 17, okundu ? t.soluk : t.yazi, 0, 0);
        G.text(kisalt(hb.detay, 40), listX + 16, ry + 31, t.soluk, 0, 0);
        G.text(hb.saat, listX + listW - 14, ry + 5, t.soluk, 1, 0);
        if (!okundu) G.rect(listX + listW - 18, ry + 37, 5, 5, t.vurgu2);
        G.hit(listX + 6, ry, listW - 12, 48, "news_open:" + hb.id);
    }

    G.text(String(sayfa + 1) + "/" + String(maxSayfa + 1), listX + 10, listY + listH - 18, t.soluk, 0, 0);
    G.btn(listX + listW - 52, listY + listH - 22, 20, 16, "news_pg:-", t.cam, "<", t.yazi, t.cizgi);
    G.btn(listX + listW - 28, listY + listH - 22, 20, 16, "news_pg:+", t.cam, ">", t.yazi, t.cizgi);

    G.rect(readX, readY, readW, readH, t.cam2);
    G.rect(readX, readY, readW, 1, t.cizgi);

    var secili = null;
    for (var m = 0; m < hepsi.length; m++) if (hepsi[m].id === st.newsSec) { secili = hepsi[m]; break; }

    if (!secili) {
        ikon(G, "news", readX + readW / 2 - 20, readY + 76, 40, t.cizgi);
        G.text("Bir haber sec", readX + readW / 2, readY + 132, t.soluk, 0.5, 0);
        G.text("Soldaki listeden bir haber ac.", readX + readW / 2, readY + 146, t.soluk, 0.5, 0);
        G.text("Sunucu haberleri burada gorunur.", readX + readW / 2, readY + 166, t.soluk, 0.5, 0);
        return;
    }

    var kr = kategoriRenk(secili.kategori);
    G.rect(readX + 10, readY + 10, 72, 14, kr);
    G.text(secili.kategori.toUpperCase(), readX + 46, readY + 13, 0xff08101c, 0.5, 0);

    var basliklar = sar(secili.baslik, 38, 2);
    for (var b = 0; b < basliklar.length; b++) {
        G.text(basliklar[b], readX + 10, readY + 32 + b * 11, t.yazi, 0, 0);
    }
    G.text(secili.tarih + "  " + secili.saat, readX + 10, readY + 58, t.soluk, 0, 0);
    G.rect(readX + 10, readY + 72, readW - 20, 1, t.cizgi);

    metinCiz(G, secili.detay, readX + 10, readY + 82, 40, 18, t.yazi, 10);

    G.rect(readX + 10, readY + readH - 50, readW - 20, 1, t.cizgi);
    G.text("Kaynak: Sunucu Haberleri", readX + 10, readY + readH - 38, t.soluk, 0, 0);
    G.btn(readX + 10, readY + readH - 26, 120, 18, "news_readall", t.cam, "Tumunu Okundu", t.yazi, t.cizgi);
}

// =====================================================================
//  AYARLAR
// =====================================================================
function ayarSatir(G, x, y, w, label, desc, acik, act, t) {
    G.rect(x, y, w, 40, t.cam);
    G.rect(x, y, w, 1, t.cizgi);
    G.text(label, x + 10, y + 7, t.yazi, 0, 0);
    G.text(desc, x + 10, y + 20, t.soluk, 0, 0);
    G.rect(x + w - 50, y + 11, 36, 18, acik ? t.vurgu : t.cizgi);
    G.rect(x + w - 48 + (acik ? 18 : 0), y + 13, 14, 14, acik ? t.yazi : t.soluk);
    G.hit(x, y, w, 40, act);
}

function temaKarti(G, x, y, w, h, tema, secili, act, t) {
    G.rect(x, y, w, h, secili ? t.secim : t.cam);
    cerceve(G, x, y, w, h, secili ? t.vurgu : t.cizgi);
    G.grad(x + 1, y + 1, 64, h - 2, tema.bg2, tema.bg1);
    G.rect(x + 8, y + 8, 48, 8, tema.vurgu);
    G.rect(x + 8, y + 20, 48, 4, tema.cam2);
    G.rect(x + 8, y + 28, 48, 4, tema.cizgi);
    G.rect(x + 8, y + 36, 48, 4, tema.yazi);
    G.text(tema.ad, x + 76, y + 14, t.yazi, 0, 0);
    G.text(secili ? "SECILI" : "Tema", x + 76, y + 30, secili ? t.vurgu2 : t.soluk, 0, 0);
    G.text("Gece arayuzu", x + 76, y + 46, t.soluk, 0, 0);
    G.hit(x, y, w, h, act);
}

function duvarKarti(G, x, y, w, h, duvar, secili, act, t) {
    G.grad(x, y, w, h, duvar.a, duvar.b);
    G.grad(x, y, w, Math.floor(h * 0.5), renkAlpha(duvar.c, 0x55), renkAlpha(duvar.a, 0x00));
    G.rect(x, y + h - 16, w, 16, 0xaa070d18);
    G.text(duvar.ad, x + w / 2, y + h - 13, t.yazi, 0.5, 0);
    cerceve(G, x, y, w, h, secili ? t.vurgu2 : t.cizgi);
    if (secili) G.rect(x + 3, y + 3, 5, 5, t.vurgu2);
    G.hit(x, y, w, h, act);
}

function ayarDepolama(G, x, y, w, label, deger, max, renk, t) {
    var oran = max > 0 ? Math.min(1, deger / max) : 0;
    G.text(label, x, y, t.yazi, 0, 0);
    G.text(String(deger) + " / " + String(max), x + w, y, t.soluk, 1, 0);
    G.rect(x, y + 13, w, 6, t.cam);
    G.rect(x, y + 13, Math.max(1, Math.floor(w * oran)), 6, renk);
}

function appSettings(G, p, st) {
    var t = st.tema;
    var sx = 22, sy = 66, sw = 150, sh = 336;
    var cx = 182, cy = 66, cw = 516, ch = 336;

    G.rect(sx, sy, sw, sh, t.cam2);
    G.rect(sx, sy, sw, 1, t.cizgi);
    G.text("AYARLAR", sx + 10, sy + 7, t.yazi, 0, 0);
    G.text("EzoicOS", sx + 10, sy + 20, t.soluk, 0, 0);
    G.rect(sx + 8, sy + 34, sw - 16, 1, t.cizgi);

    var sekmeler = ["Genel", "Gorunum", "Hesap", "Veriler", "Hakkinda"];
    for (var i = 0; i < sekmeler.length; i++) {
        var ty = sy + 42 + i * 30;
        var aktif = st.ayarTab === sekmeler[i];
        G.rect(sx + 8, ty, sw - 16, 26, aktif ? t.secim : t.cam);
        if (aktif) G.rect(sx + 8, ty, 3, 26, t.vurgu);
        G.text(sekmeler[i], sx + 18, ty + 9, aktif ? t.yazi : t.soluk, 0, 0);
        G.hit(sx + 8, ty, sw - 16, 26, "ayar_tab:" + sekmeler[i]);
    }

    G.rect(sx + 8, sy + sh - 58, sw - 16, 1, t.cizgi);
    G.text("v" + CONFIG.surum, sx + 10, sy + sh - 46, t.soluk, 0, 0);
    G.text("Mappet 1.12.2", sx + 10, sy + sh - 32, t.soluk, 0, 0);
    G.btn(sx + 8, sy + sh - 22, sw - 16, 16, "app:about", t.cam, "Bu Bilgisayar", t.yazi, t.cizgi);

    G.rect(cx, cy, cw, ch, t.cam2);
    G.rect(cx, cy, cw, 1, t.cizgi);
    G.text(st.ayarTab.toUpperCase(), cx + 14, cy + 10, t.yazi, 0, 0);
    G.rect(cx + 10, cy + 24, cw - 20, 1, t.cizgi);

    if (st.ayarTab === "Genel") {
        G.text("GENEL TERCIHLER", cx + 14, cy + 36, t.soluk, 0, 0);
        ayarSatir(G, cx + 10, cy + 50, cw - 20, "Bildirimler", "Chat ve sistem bildirimlerini goster.", st.ayar.bildirim !== false, "ayar_toggle:bildirim", t);
        ayarSatir(G, cx + 10, cy + 94, cw - 20, "24 Saat Formati", "Saati 24 saat formatinda goster.", st.ayar.saat24 !== false, "ayar_toggle:saat24", t);
        ayarSatir(G, cx + 10, cy + 138, cw - 20, "Haber Seridi", "Masaustunde son dakika seridini goster.", st.ayar.ticker !== false, "ayar_toggle:ticker", t);

        G.rect(cx + 10, cy + 194, cw - 20, 1, t.cizgi);
        G.text("BILGISAYAR", cx + 14, cy + 206, t.soluk, 0, 0);
        G.text("Ad: " + pName(p), cx + 14, cy + 222, t.yazi, 0, 0);
        G.text("Sistem: EzoicOS v" + CONFIG.surum, cx + 14, cy + 236, t.yazi, 0, 0);
        G.text("Motor: Mappet 1.12.2 / Nashorn", cx + 14, cy + 250, t.yazi, 0, 0);
        G.text("Cevrimici oyuncu: " + String(ONLINE_SAYI), cx + 14, cy + 264, t.yazi, 0, 0);
        metinCiz(G, "Tum veriler oyuncuya ozeldir ve sunucu state'inde saklanir. Baska bir oyuncunun dosyalarina erisemezsin.", cx + 14, cy + 290, 70, 3, t.soluk, 10);
    } else if (st.ayarTab === "Gorunum") {
        G.text("TEMA", cx + 14, cy + 36, t.soluk, 0, 0);
        for (var ti = 0; ti < TEMALAR.length; ti++) {
            var tcol = ti % 2;
            var trow = Math.floor(ti / 2);
            temaKarti(G, cx + 10 + tcol * 252, cy + 50 + trow * 90, 240, 82, TEMALAR[ti], st.ayar.tema === ti, "ayar_tema:" + ti, t);
        }

        G.text("DUVAR KAGIDI", cx + 14, cy + 240, t.soluk, 0, 0);
        for (var di = 0; di < DUVARLAR.length; di++) {
            duvarKarti(G, cx + 10 + di * 124, cy + 254, 116, 56, DUVARLAR[di], st.ayar.duvar === di, "ayar_duvar:" + di, t);
        }
    } else if (st.ayarTab === "Hesap") {
        avatar(G, cx + 20, cy + 40, 64, pName(p), t);
        G.text(kisalt(pName(p), 24), cx + 98, cy + 44, t.yazi, 0, 0);
        G.text("RP Hesabi  |  Cevrimici", cx + 98, cy + 60, t.iyi, 0, 0);
        G.text("EzoicBook Pro", cx + 98, cy + 74, t.soluk, 0, 0);

        G.rect(cx + 14, cy + 118, cw - 28, 1, t.cizgi);
        G.text("HESAP OZETI", cx + 14, cy + 130, t.soluk, 0, 0);

        var satirlar = [
            ["Gelen mail", mailSay(p, "gelen"), t.vurgu2],
            ["Okunmamis mail", okunmamisMailSayisi(p), t.uyari],
            ["Dosya ve klasor", dosyalarAl(p).length, t.vurgu2],
            ["Galeri cizimi", galeriAl(p).length, t.vurgu2],
            ["Okunmamis haber", okunmamisHaberSayisi(p), t.uyari]
        ];
        for (var s = 0; s < satirlar.length; s++) {
            var sy2 = cy + 148 + s * 22;
            G.text(satirlar[s][0], cx + 18, sy2, t.soluk, 0, 0);
            G.text(String(satirlar[s][1]), cx + cw - 20, sy2, satirlar[s][2], 1, 0);
        }

        G.rect(cx + 14, cy + 270, cw - 28, 1, t.cizgi);
        G.btn(cx + 14, cy + 284, 140, 24, "app:about", t.vurgu, "Bu Bilgisayar", t.yazi, t.vurgu2);
        G.btn(cx + 160, cy + 284, 120, 24, "app:desktop", t.cam, "Masaustu", t.yazi, t.cizgi);
    } else if (st.ayarTab === "Veriler") {
        G.text("DEPOLAMA KULLANIMI", cx + 14, cy + 36, t.soluk, 0, 0);
        ayarDepolama(G, cx + 14, cy + 54, cw - 28, "Dosyalar", dosyalarAl(p).length, CONFIG.maxDosya, t.vurgu, t);
        ayarDepolama(G, cx + 14, cy + 88, cw - 28, "Mailler", maillerAl(p).length, CONFIG.maxMail, t.vurgu2, t);
        ayarDepolama(G, cx + 14, cy + 122, cw - 28, "Galeri", galeriAl(p).length, CONFIG.maxGaleri, t.uyari, t);
        ayarDepolama(G, cx + 14, cy + 156, cw - 28, "Haberler", haberleriAl().length, CONFIG.maxHaber, t.iyi, t);

        G.rect(cx + 14, cy + 194, cw - 28, 1, t.cizgi);
        G.text("VERI YONETIMI", cx + 14, cy + 206, t.soluk, 0, 0);
        metinCiz(G, "Dosyalar, mailler, cizimler ve ayarlar bu bilgisayara ozel sunucu state'lerinde tutulur. Sifirlama islemi geri alinamaz.", cx + 14, cy + 222, 70, 3, t.soluk, 10);
        G.btn(cx + 14, cy + 268, 150, 24, "veri_reset", t.kotu, "Verileri Sifirla", t.yazi, t.cizgi);
        G.btn(cx + 174, cy + 268, 120, 24, "app:desktop", t.cam, "Masaustu", t.yazi, t.cizgi);
    } else if (st.ayarTab === "Hakkinda") {
        G.text("EZOIC OS", cx + 14, cy + 40, t.vurgu2, 0, 0);
        G.text("Surum " + CONFIG.surum, cx + 14, cy + 56, t.yazi, 0, 0);
        G.text("Mappet 1.12.2  |  Nashorn", cx + 14, cy + 70, t.soluk, 0, 0);
        G.rect(cx + 14, cy + 86, cw - 28, 1, t.cizgi);
        G.text("OZELLIKLER", cx + 14, cy + 98, t.soluk, 0, 0);

        var ozellikler = [
            "Posta: mail gonderme, okuma, yildizlama ve cop kutusu.",
            "Dosyalar: klasor, TXT ve belge olusturma ve duzenleme.",
            "Cizim: 24x16 piksel tuval, firca, doldurma ve cizgi.",
            "Galeri: cizimleri kaydetme, onizleme ve duzenleme.",
            "Haberler: sunucu olaylarini kategoriye gore takip etme.",
            "Ayarlar: 4 tema, 4 duvar kagidi ve kisisel tercihler."
        ];
        for (var z = 0; z < ozellikler.length; z++) {
            G.rect(cx + 16, cy + 118 + z * 20 + 3, 4, 4, t.vurgu2);
            G.text(kisalt(ozellikler[z], 66), cx + 26, cy + 116 + z * 20, t.yazi, 0, 0);
        }

        G.rect(cx + 14, cy + 252, cw - 28, 1, t.cizgi);
        G.text("EzoicOS, RP sunuculari icin hazirlanmis bir Mappet arayuzudur.", cx + 14, cy + 264, t.soluk, 0, 0);
        G.btn(cx + 14, cy + 284, 130, 24, "app:about", t.vurgu, "Bu Bilgisayar", t.yazi, t.vurgu2);
        G.btn(cx + 150, cy + 284, 110, 24, "app:desktop", t.cam, "Masaustu", t.yazi, t.cizgi);
    }
}

// =====================================================================
//  BU BILGISAYAR
// =====================================================================
var ONLINE_SAYI = 1;

function appAbout(G, p, st) {
    var t = st.tema;
    var lx = 22, ly = 66, lw = 300, lh = 336;
    var rx = 334, ry = 66, rw = 364, rh = 150;
    var bx = 334, by = 228, bw = 364, bh = 174;

    G.rect(lx, ly, lw, lh, t.cam2);
    G.rect(lx, ly, lw, 1, t.cizgi);
    G.rect(lx, ly, lw, 4, t.vurgu);

    G.rect(lx + lw / 2 - 34, ly + 20, 68, 56, renkAlpha(t.vurgu, 0x22));
    cerceve(G, lx + lw / 2 - 34, ly + 20, 68, 56, t.cizgi);
    ikon(G, "pc", lx + lw / 2 - 24, ly + 30, 48, t.vurgu2);

    G.text("EZOIC OS", lx + lw / 2, ly + 88, t.yazi, 0.5, 0);
    G.text("Surum " + CONFIG.surum, lx + lw / 2, ly + 104, t.vurgu2, 0.5, 0);
    G.text("RP Bilgisayar Sistemi", lx + lw / 2, ly + 118, t.soluk, 0.5, 0);

    G.rect(lx + 14, ly + 140, lw - 28, 1, t.cizgi);
    G.text("SISTEM BILESENLERI", lx + 16, ly + 150, t.soluk, 0, 0);

    var parcalar = [
        ["Islemci", "Mappet Script Engine"],
        ["Bellek", "Sunucu State"],
        ["Disk", "Global Storage"],
        ["Ekran", "720 x 460"],
        ["Ag", "Minecraft 1.12.2"]
    ];
    for (var i = 0; i < parcalar.length; i++) {
        var py = ly + 168 + i * 20;
        G.text(parcalar[i][0], lx + 18, py, t.soluk, 0, 0);
        G.text(parcalar[i][1], lx + lw - 18, py, t.yazi, 1, 0);
    }

    G.rect(lx + 14, ly + lh - 44, lw - 28, 1, t.cizgi);
    G.rect(lx + 18, ly + lh - 30, 6, 6, t.iyi);
    G.text("SISTEM HAZIR", lx + 30, ly + lh - 31, t.iyi, 0, 0);
    G.text("Cevrimici: " + String(ONLINE_SAYI), lx + lw - 18, ly + lh - 31, t.soluk, 1, 0);

    G.rect(rx, ry, rw, rh, t.cam2);
    G.rect(rx, ry, rw, 1, t.cizgi);
    G.text("HESAP", rx + 12, ry + 10, t.soluk, 0, 0);
    avatar(G, rx + 14, ry + 26, 48, pName(p), t);
    G.text(kisalt(pName(p), 24), rx + 76, ry + 30, t.yazi, 0, 0);
    G.text("Cevrimici  |  RP Hesabi", rx + 76, ry + 46, t.iyi, 0, 0);
    G.text("EzoicBook Pro", rx + 76, ry + 60, t.soluk, 0, 0);
    G.rect(rx + 12, ry + 86, rw - 24, 1, t.cizgi);

    var ist = [
        ["Posta", mailSay(p, "gelen")],
        ["Dosya", dosyalarAl(p).length],
        ["Galeri", galeriAl(p).length],
        ["Haber", okunmamisHaberSayisi(p)]
    ];
    for (var s = 0; s < ist.length; s++) {
        var sx = rx + 12 + s * 88;
        G.text(String(ist[s][1]), sx, ry + 100, t.vurgu2, 0, 0);
        G.text(ist[s][0], sx, ry + 116, t.soluk, 0, 0);
    }

    G.rect(bx, by, bw, bh, t.cam2);
    G.rect(bx, by, bw, 1, t.cizgi);
    G.text("SISTEM DURUMU", bx + 12, by + 10, t.soluk, 0, 0);
    G.rect(bx + 12, by + 24, bw - 24, 1, t.cizgi);

    var sistem = [
        ["Tarih", tarihStr()],
        ["Saat", saatStr(st.ayar)],
        ["Cevrimici oyuncu", String(ONLINE_SAYI)],
        ["Sunucu durumu", "Cevrimici"],
        ["Surum", "v" + CONFIG.surum],
        ["Motor", "Mappet 1.12.2 / Nashorn"]
    ];
    for (var k = 0; k < sistem.length; k++) {
        var ky = by + 34 + k * 18;
        G.text(sistem[k][0], bx + 14, ky, t.soluk, 0, 0);
        G.text(sistem[k][1], bx + bw - 14, ky, t.yazi, 1, 0);
    }

    G.rect(bx + 12, by + bh - 38, bw - 24, 1, t.cizgi);
    G.btn(bx + 12, by + bh - 28, 120, 20, "app:settings", t.vurgu, "Ayarlar", t.yazi, t.vurgu2);
    G.btn(bx + 140, by + bh - 28, 110, 20, "app:desktop", t.cam, "Masaustu", t.yazi, t.cizgi);
    G.btn(bx + 258, by + bh - 28, 94, 20, "kapat", t.kotu, "Kapat", t.yazi, t.cizgi);
}

// =====================================================================
//  BASLAT MENUSU
// =====================================================================
function cizStartMenu(G, p, st) {
    var t = st.tema;
    var x = 20, y = 72, w = 448, h = 318;

    G.rect(x + 5, y + 5, w, h, 0x66000000);
    G.rect(x, y, w, h, 0xff23262a);
    G.rect(x + 2, y + 2, w - 4, h - 4, t.cam);

    G.rect(x + 2, y + 2, w - 4, 26, t.bar);
    G.rect(x + 2, y + 2, w - 4, 1, 0xff5c6167);
    G.rect(x + 2, y + 28, w - 4, 1, 0xff1b1e21);
    G.text("UYGULAMALAR", x + 12, y + 10, t.yazi, 0, 0);
    G.text(kisalt(pName(p), 18), x + w - 44, y + 10, t.soluk, 1, 0);
    G.btn(x + w - 30, y + 6, 22, 18, "overlay_close", 0xff7a2f2f, "X", t.yazi, 0xff2b2f33);

    var uyg = [
        { id: "mail", ad: "Posta", ikon: "ender_mail" },
        { id: "files", ad: "Dosyalar", ikon: "file_browser" },
        { id: "paint", ad: "Cizim", ikon: "pixel_painter" },
        { id: "gallery", ad: "Galeri", ikon: "gallery" },
        { id: "news", ad: "Haberler", ikon: "gitweb" },
        { id: "settings", ad: "Ayarlar", ikon: "settings" },
        { id: "about", ad: "Bilgisayar", ikon: "boat_racers" },
        { id: "kapat", ad: "Kapat", ikon: "power" }
    ];

    for (var i = 0; i < uyg.length; i++) {
        var u = uyg[i];
        var col = i % 4;
        var row = Math.floor(i / 4);
        var ix = x + 14 + col * 104;
        var iy = y + 42 + row * 104;
        var tehlike = u.id === "kapat";

        G.rect(ix, iy, 94, 94, tehlike ? 0x33ff5555 : t.cam2);
        G.rect(ix, iy, 94, 1, 0x33ffffff);
        G.rect(ix, iy, 1, 94, 0x22ffffff);
        G.rect(ix, iy + 93, 94, 1, 0x44000000);
        G.rect(ix + 93, iy, 1, 94, 0x44000000);

        if (tehlike) ikon(G, "power", ix + 33, iy + 14, 28, 0xffff8a8a);
        else ikon(G, u.ikon, ix + 33, iy + 14, 28, t.vurgu2);

        G.text(u.ad, ix + 47, iy + 56, t.yazi, 0.5, 0);

        if (u.id === "mail") {
            var um = okunmamisMailSayisi(p);
            if (um > 0) G.badge(ix + 72, iy + 6, um > 9 ? "9+" : String(um), t.kotu, t.yazi);
        }
        if (u.id === "news") {
            var uh = okunmamisHaberSayisi(p);
            if (uh > 0) G.badge(ix + 72, iy + 6, uh > 9 ? "9+" : String(uh), t.kotu, t.yazi);
        }

        G.hit(ix, iy, 94, 94, tehlike ? "kapat" : "app:" + u.id);
    }

    G.rect(x + 10, y + h - 36, w - 20, 1, 0xff1b1e21);
    G.btn(x + 10, y + h - 28, w - 20, 20, "app:desktop", 0xff3a3f45, "Masaustu", t.yazi, 0xff23262a);

    G.hit(x, y, w, h, "overlay_block");
}
function cizBildirim(G, p, st) {
    var t = st.tema;
    var x = 412, y = 30, w = 300, h = 330;

    G.rect(x + 4, y + 4, w, h, 0x66000000);
    G.rect(x, y, w, h, t.cam);
    cerceve(G, x, y, w, h, t.cizgi);
    G.rect(x + 1, y + 1, w - 2, 30, t.bar);
    G.rect(x + 1, y + 30, w - 2, 1, t.cizgi);

    G.text("BILDIRIMLER", x + 12, y + 10, t.yazi, 0, 0);
    G.btn(x + w - 70, y + 6, 58, 18, "notif_clear", t.cam2, "Temizle", t.soluk, t.cizgi);

    var um = okunmamisMailSayisi(p);
    var uh = okunmamisHaberSayisi(p);
    var dn = dosyalarAl(p).length;
    var gn = galeriAl(p).length;
    var mn = maillerAl(p).length;

    var satirlar = [
        { ikon: "mail", baslik: "Posta", alt: um > 0 ? String(um) + " okunmamis mail" : "Yeni mail yok", act: "notif_mail", renk: t.vurgu2, sayi: um },
        { ikon: "news", baslik: "Haberler", alt: uh > 0 ? String(uh) + " okunmamis haber" : "Tum haberler okundu", act: "notif_news", renk: t.iyi, sayi: uh },
        { ikon: "folder", baslik: "Dosyalar", alt: String(dn) + " dosya ve klasor", act: "notif_files", renk: t.uyari, sayi: 0 },
        { ikon: "gallery", baslik: "Galeri", alt: String(gn) + " kayitli cizim", act: "notif_gallery", renk: 0xffa78bfa, sayi: 0 },
        { ikon: "settings", baslik: "Sistem", alt: st.mesaj ? kisalt(st.mesaj, 32) : "Sistem hazir", act: "notif_settings", renk: t.soluk, sayi: 0 },
        { ikon: "pc", baslik: "Depolama", alt: String(mn) + " / " + String(CONFIG.maxMail) + " mail", act: "notif_settings", renk: t.soluk, sayi: 0 }
    ];

    for (var i = 0; i < satirlar.length; i++) {
        var s = satirlar[i];
        var ry = y + 38 + i * 42;
        G.rect(x + 6, ry, w - 12, 38, i % 2 === 0 ? t.cam2 : t.cam);
        G.rect(x + 6, ry, 2, 38, s.renk);
        ikon(G, s.ikon, x + 16, ry + 12, 14, s.renk);
        G.text(s.baslik, x + 38, ry + 7, t.yazi, 0, 0);
        G.text(s.alt, x + 38, ry + 21, t.soluk, 0, 0);
        if (s.sayi > 0) G.badge(x + w - 34, ry + 8, s.sayi > 9 ? "9+" : String(s.sayi), t.kotu, t.yazi);
        G.hit(x + 6, ry, w - 12, 38, s.act);
    }

    G.rect(x + 8, y + h - 44, w - 16, 1, t.cizgi);
    G.btn(x + 8, y + h - 34, 136, 24, "notif_readall", t.vurgu, "Tumunu Okundu", t.yazi, t.vurgu2);
    G.btn(x + 150, y + h - 34, 142, 24, "notif_settings", t.cam2, "Ayarlar", t.yazi, t.cizgi);

    G.hit(x, y, w, h, "overlay_block");
}

// =====================================================================
//  SAG TIK MENUSU
// =====================================================================
function cizCtx(G, p, st) {
    var t = st.tema;
    var w = 184, h = 160;
    var x = clamp(st.ctxX, 4, W - w - 4);
    var y = clamp(st.ctxY, TOP + 4, H - TASKH - h - 4);

    G.rect(x + 4, y + 4, w, h, 0x66000000);
    G.rect(x, y, w, h, t.cam);
    cerceve(G, x, y, w, h, t.cizgi);
    G.rect(x + 1, y + 1, w - 2, 22, t.bar);
    G.text("MASAUSTU", x + 10, y + 7, t.soluk, 0, 0);

    var items = [
        { ad: "Yenile", act: "ctx_refresh", renk: t.iyi },
        { ad: "Yeni Klasor", act: "ctx_new_folder", renk: t.uyari },
        { ad: "Yeni Belge", act: "ctx_new_doc", renk: t.uyari },
        { ad: "Duvar Kagidi", act: "ctx_wallpaper", renk: t.vurgu2 },
        { ad: "Ayarlar", act: "ctx_settings", renk: t.soluk },
        { ad: "Bu Bilgisayar", act: "ctx_about", renk: t.soluk }
    ];

    for (var i = 0; i < items.length; i++) {
        var iy = y + 26 + i * 22;
        if (i === 3) G.rect(x + 8, iy - 2, w - 16, 1, t.cizgi);
        G.rect(x + 10, iy + 7, 4, 4, items[i].renk);
        G.text(items[i].ad, x + 20, iy + 5, t.yazi, 0, 0);
        G.text(">", x + w - 14, iy + 5, t.soluk, 1, 0);
        G.hit(x + 4, iy, w - 8, 22, items[i].act);
    }

    G.hit(x, y, w, h, "overlay_block");
}

// =====================================================================
//  MODAL
// =====================================================================
function cizModal(G, p, st) {
    var t = st.tema;
    var tanim = modalTanimi(st);
    var x = 180, y = 110, w = 360, h = 230;

    G.rect(x + 5, y + 5, w, h, 0x77000000);
    G.rect(x, y, w, h, 0xff23262a);
    G.rect(x + 2, y + 2, w - 4, h - 4, t.cam);
    G.rect(x + 2, y + 2, w - 4, 24, t.bar);
    G.rect(x + 2, y + 2, w - 4, 1, 0xff5c6167);
    G.rect(x + 2, y + 26, w - 4, 1, 0xff1b1e21);

    G.text(tanim.baslik, x + 12, y + 9, t.yazi, 0, 0);
    G.btn(x + w - 28, y + 5, 20, 18, "modal_cancel", 0xff7a2f2f, "X", t.yazi, 0xff23262a);

    var aciklama = sar(tanim.aciklama, 56, 2);
    for (var a = 0; a < aciklama.length; a++) {
        G.text(aciklama[a], x + 14, y + 36 + a * 10, t.soluk, 0, 0);
    }

    if (tanim.tur) {
        G.text("TUR", x + 14, y + 60, t.soluk, 0, 0);
        var turler = [
            { id: "klasor", ad: "Klasor" },
            { id: "txt", ad: "TXT" },
            { id: "belge", ad: "Belge" }
        ];
        for (var i = 0; i < turler.length; i++) {
            var tx = x + 14 + i * 110;
            var sec = st.modalTur === turler[i].id;
            G.btn(tx, y + 72, 106, 20, "modal_type:" + turler[i].id, sec ? t.vurgu : t.cam2, turler[i].ad, sec ? t.yazi : t.soluk, t.cizgi);
        }
    }

    if (tanim.input) {
        G.text("AD", x + 14, y + 102, t.soluk, 0, 0);
        G.rect(x + 14, y + 116, w - 28, 18, t.cam);
        cerceve(G, x + 14, y + 116, w - 28, 18, t.cizgi);
    } else {
        var tehlikeIkon = tanim.tehlike ? "trash" : "settings";
        if (st.modal === "paint_clear" || st.modal === "paint_new") tehlikeIkon = "paint";
        if (st.modal === "mail_empty") tehlikeIkon = "trash";
        if (st.modal === "veri_reset") tehlikeIkon = "settings";
        ikon(G, tehlikeIkon, x + w / 2 - 16, y + 64, 32, tanim.tehlike ? t.kotu : t.vurgu2);
        G.text("Bu islem geri alinamaz.", x + w / 2, y + 104, tanim.tehlike ? t.kotu : t.soluk, 0.5, 0);
    }

    var hedef = modalHedefAd(p, st);
    if (hedef) {
        G.text(kisalt(hedef, 48), x + 14, y + 142, t.yazi, 0, 0);
    } else if (st.modal === "paint_save" || st.modal === "paint_clear" || st.modal === "paint_new") {
        G.text("Tuval: " + String(CONFIG.tuvalW) + " x " + String(CONFIG.tuvalH) + " piksel", x + 14, y + 142, t.soluk, 0, 0);
    } else if (st.modal === "mail_empty") {
        G.text("Cop kutusu: " + String(mailSay(p, "cop")) + " mail", x + 14, y + 142, t.soluk, 0, 0);
    } else if (st.modal === "veri_reset") {
        G.text("Dosya: " + String(dosyalarAl(p).length) + "  |  Mail: " + String(maillerAl(p).length) + "  |  Cizim: " + String(galeriAl(p).length), x + 14, y + 142, t.soluk, 0, 0);
    }

    G.text("Enter yerine butonlari kullan.", x + 14, y + 166, t.soluk, 0, 0);

    G.btn(x + 120, y + 188, 100, 22, "modal_cancel", t.cam2, "Vazgec", t.yazi, t.cizgi);
    G.btn(x + 230, y + 188, 110, 22, "modal_ok", tanim.tehlike ? t.kotu : t.vurgu, tanim.onay, t.yazi, tanim.tehlike ? t.kotu : t.vurgu2);

    G.hit(x, y, w, h, "overlay_block");
}

// =====================================================================
//  TOAST
// =====================================================================
function cizToast(G, p, st) {
    if (!st.mesaj) return;
    if (st.mesajTs > 0 && nowMs() - st.mesajTs > 6000) return;

    var s = kisalt(st.mesaj, 72);
    var w = Math.min(430, Math.max(170, s.length * 6 + 26));
    var x = Math.floor((W - w) / 2);
    var y = H - TASKH - 32;

    G.rect(x, y, w, 22, 0xee0b1422);
    G.rect(x, y, 3, 22, st.tema.vurgu);
    cerceve(G, x, y, w, 22, st.tema.cizgi);
    G.text(s, x + 12, y + 7, st.tema.yazi, 0, 0);
}

// =====================================================================
//  ANA CIZIM
// =====================================================================
function cizPC(panel, p, st, mx, my) {
    var G = makeG(panel, mx, my);
    var t = st.tema;

    G.hitEnabled = !st.overlay;
    G.rect(0, 0, W, H, t.bg1);
    cizDuvarKagit(G, st, 0, 0, W, H);
    cizUstBar(G, p, st);
    cizPencere(G, p, st);

    if (st.app === "desktop") appDesktop(G, p, st);
    else if (st.app === "mail") appMail(G, p, st);
    else if (st.app === "files") appFiles(G, p, st);
    else if (st.app === "paint") appPaint(G, p, st);
    else if (st.app === "gallery") appGallery(G, p, st);
    else if (st.app === "news") appNews(G, p, st);
    else if (st.app === "settings") appSettings(G, p, st);
    else if (st.app === "about") appAbout(G, p, st);

    cizTaskbar(G, p, st);

    if (st.overlay) {
        G.hitEnabled = true;
        G.rect(0, 0, W, H, 0x99040a12);

        if (st.start) cizStartMenu(G, p, st);
        else if (st.bildirim) cizBildirim(G, p, st);
        else if (st.ctx) cizCtx(G, p, st);
        else if (st.modal) cizModal(G, p, st);

        G.hit(0, 0, W, H, "overlay_close");
    }

    cizToast(G, p, st);
}

// =====================================================================
//  LISTE YARDIMCILARI
// =====================================================================
function mailIdx(arr, id) {
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return i;
    return -1;
}

function dosyaIdx(arr, id) {
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return i;
    return -1;
}

function galeriIdx(arr, id) {
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return i;
    return -1;
}

// =====================================================================
//  UI AC
// =====================================================================
function uiAc(c, p) {
    sunucuHazirla(c);
    try { ONLINE_SAYI = onlineSayisi(c); } catch (e0) {}
    oyuncuHazirla(p);
    var st = durumOku(p);

    var ui = mappet.createUI(c, "pcHandler").background();
    var panel = ui.graphics().id("panel");
    panel.rxy(0.5, 0.5).wh(W, H).anchor(0.5);

    var click = ui.click().id("click");
    click.rxy(0.5, 0.5).wh(W, H).anchor(0.5);

    cizPC(panel, p, st, -1, -1);

    if (!st.overlay) {
        if (st.app === "mail" && st.mailTab === "yeni") {
            tbEkle(ui, "tb_mail_kime", 408, 120, 280, 18, st.mailKime, 32, "box");
            tbEkle(ui, "tb_mail_konu", 408, 158, 280, 18, st.mailKonu, 48, "box");
            tbEkle(ui, "tb_mail_icerik", 408, 196, 280, 160, st.mailIcerik, 0, "area");
        } else if (st.app === "files") {
            tbEkle(ui, "tb_file_ara", 176, 92, 148, 16, st.fileAra, 24, "box");
            var f = dosyaBul(p, st.fileSec);
            if (f && (f.tur === "txt" || f.tur === "belge")) {
                var ic = (st.fileTaslakId === f.id) ? st.fileTaslak : f.icerik;
                tbEkle(ui, "tb_file_icerik", 436, 174, 248, 170, ic, 0, "area");
            }
        } else if (st.app === "paint") {
            tbEkle(ui, "tb_paint_baslik", 230, 66, 170, 18, st.paintBaslik, 32, "box");
        }
    } else if (st.modal && modalInputVar(st)) {
        tbEkle(ui, "tb_modal_input", 194, 226, 332, 18, st.modalAd, 40, "box");
    }

    try { p.openUI(ui, true); } catch (e1) {}
}

// =====================================================================
//  AKSIYON DAGITICI
// =====================================================================
function aksiyon(c, p, act, st, mx, my, btn) {
    if (!act) return;
    if (act === "overlay_block") return;

    if (act === "overlay_close" || act === "kapat" || act === "masaustu" ||
        act === "start" || act === "bildirim" || act === "about" ||
        act.indexOf("app:") === 0 || act.indexOf("ctx_") === 0 ||
        act.indexOf("notif_") === 0 || act.indexOf("modal_") === 0) {
        aksiyonKabuk(c, p, act, st);
        return;
    }

    if (act.indexOf("mail_") === 0) { aksiyonMail(c, p, act, st); return; }
    if (act.indexOf("file_") === 0) { aksiyonFile(c, p, act, st); return; }
    if (act.indexOf("paint_") === 0) { aksiyonPaint(c, p, act, st, mx, my, btn); return; }
    if (act.indexOf("galeri_") === 0) { aksiyonGaleri(c, p, act, st); return; }
    if (act.indexOf("news_") === 0) { aksiyonHaber(c, p, act, st); return; }
    if (act.indexOf("ayar_") === 0 || act === "veri_reset") { aksiyonAyar(c, p, act, st); return; }
}

// =====================================================================
//  POSTA AKSIYONLARI
// =====================================================================
function aksiyonMail(c, p, act, st) {
    if (act === "mail_yeni_hizli") {
        setApp(p, "mail");
        ss(p, "pc_mail_tab", "yeni");
        ss(p, "pc_mail_sec", "");
        ss(p, "pc_mail_kime", "");
        ss(p, "pc_mail_konu", "");
        ss(p, "pc_mail_icerik", "");
        yenidenAc(c, p);
        return;
    }

    if (act === "mail_send") {
        var hata = mailGonder(c, p, st.mailKime, st.mailKonu, st.mailIcerik);
        if (hata) {
            toast(p, hata);
            ses(p, "minecraft:block.note.bass");
        } else {
            ss(p, "pc_mail_kime", "");
            ss(p, "pc_mail_konu", "");
            ss(p, "pc_mail_icerik", "");
            ss(p, "pc_mail_tab", "giden");
            ss(p, "pc_mail_sec", "");
            ss(p, "pc_mail_sayfa", 0);
            toast(p, "Mail gonderildi.");
            ses(p, "minecraft:entity.experience_orb.pickup");
        }
        yenidenAc(c, p);
        return;
    }

    if (act === "mail_cancel") {
        ss(p, "pc_mail_kime", "");
        ss(p, "pc_mail_konu", "");
        ss(p, "pc_mail_icerik", "");
        ss(p, "pc_mail_tab", "gelen");
        ss(p, "pc_mail_sec", "");
        ss(p, "pc_mail_sayfa", 0);
        yenidenAc(c, p);
        return;
    }

    if (act === "mail_clear_draft") {
        ss(p, "pc_mail_kime", "");
        ss(p, "pc_mail_konu", "");
        ss(p, "pc_mail_icerik", "");
        yenidenAc(c, p);
        return;
    }

    if (act === "mail_readall") {
        var arr0 = maillerAl(p);
        for (var i0 = 0; i0 < arr0.length; i0++) {
            if (arr0[i0].kutu === "gelen") arr0[i0].okundu = true;
        }
        maillerYaz(p, arr0);
        toast(p, "Tum mailler okundu.");
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "mail_empty") {
        modalAc(p, "mail_empty", "", "");
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("mail_tab:") === 0) {
        var tab = act.substring(9);
        if (tab !== "gelen" && tab !== "giden" && tab !== "cop" && tab !== "yeni") tab = "gelen";
        ss(p, "pc_mail_tab", tab);
        ss(p, "pc_mail_sec", "");
        ss(p, "pc_mail_sayfa", 0);
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("mail_open:") === 0) {
        var id1 = act.substring(10);
        var arr1 = maillerAl(p);
        var i1 = mailIdx(arr1, id1);
        if (i1 >= 0) {
            if (arr1[i1].kutu === "gelen") arr1[i1].okundu = true;
            maillerYaz(p, arr1);
            ss(p, "pc_mail_sec", id1);
        }
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("mail_star:") === 0) {
        var id2 = act.substring(10);
        var arr2 = maillerAl(p);
        var i2 = mailIdx(arr2, id2);
        if (i2 >= 0) {
            arr2[i2].yildiz = !arr2[i2].yildiz;
            maillerYaz(p, arr2);
        }
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("mail_del:") === 0) {
        var id3 = act.substring(9);
        var arr3 = maillerAl(p);
        var i3 = mailIdx(arr3, id3);
        if (i3 >= 0) {
            arr3[i3].kutu = "cop";
            arr3[i3].okundu = true;
            maillerYaz(p, arr3);
        }
        if (st.mailSec === id3) ss(p, "pc_mail_sec", "");
        toast(p, "Mail cop kutusuna tasindi.");
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("mail_restore:") === 0) {
        var id4 = act.substring(13);
        var arr4 = maillerAl(p);
        var i4 = mailIdx(arr4, id4);
        if (i4 >= 0) {
            arr4[i4].kutu = (arr4[i4].kim === pName(p)) ? "giden" : "gelen";
            arr4[i4].okundu = true;
            maillerYaz(p, arr4);
        }
        if (st.mailSec === id4) ss(p, "pc_mail_sec", "");
        toast(p, "Mail geri alindi.");
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("mail_purge:") === 0) {
        var id5 = act.substring(11);
        var arr5 = maillerAl(p);
        var i5 = mailIdx(arr5, id5);
        if (i5 >= 0) {
            arr5.splice(i5, 1);
            maillerYaz(p, arr5);
        }
        if (st.mailSec === id5) ss(p, "pc_mail_sec", "");
        toast(p, "Mail kalici olarak silindi.");
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("mail_tekrar:") === 0) {
        var id6 = act.substring(12);
        var m6 = mailBul(p, id6);
        if (m6) {
            var hata6 = mailGonder(c, p, m6.kime, m6.konu, m6.icerik);
            toast(p, hata6 ? hata6 : "Mail tekrar gonderildi.");
        }
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("mail_reply:") === 0) {
        var id7 = act.substring(11);
        var m7 = mailBul(p, id7);
        if (m7) {
            ss(p, "pc_mail_tab", "yeni");
            ss(p, "pc_mail_kime", m7.kim);
            ss(p, "pc_mail_konu", "Re: " + m7.konu);
            ss(p, "pc_mail_icerik", "\n\n--- " + m7.tarih + " " + m7.saat + " ---\n" + m7.icerik);
            ss(p, "pc_mail_sec", "");
            yenidenAc(c, p);
        }
        return;
    }

    if (act.indexOf("mail_pg:") === 0) {
        var yon = act.substring(8);
        var liste = mailListe(p, st);
        var max = Math.max(0, Math.ceil(liste.length / 6) - 1);
        var sy = st.mailSayfa + (yon === "+" ? 1 : -1);
        ss(p, "pc_mail_sayfa", clamp(sy, 0, max));
        yerindeCiz(c, p, durumOku(p));
        return;
    }
}

// =====================================================================
//  DOSYA AKSIYONLARI
// =====================================================================
function aksiyonFile(c, p, act, st) {
    if (act === "file_yeni_hizli") {
        setApp(p, "files");
        ss(p, "pc_modal_tur", "txt");
        modalAc(p, "file_new", "", "yeni.txt");
        yenidenAc(c, p);
        return;
    }

    if (act === "file_new") {
        ss(p, "pc_modal_tur", "klasor");
        modalAc(p, "file_new", "", "Yeni Klasor");
        yenidenAc(c, p);
        return;
    }

    if (act === "file_save") {
        var f = dosyaBul(p, st.fileSec);
        if (f && (f.tur === "txt" || f.tur === "belge")) {
            var arr = dosyalarAl(p);
            var i = dosyaIdx(arr, f.id);
            if (i >= 0) {
                var yeniIcerik = (st.fileTaslakId === f.id) ? st.fileTaslak : f.icerik;
                if (yeniIcerik.length > 20000) yeniIcerik = yeniIcerik.substring(0, 20000);
                arr[i].icerik = yeniIcerik;
                arr[i].tarih = tarihStr();
                arr[i].ts = nowMs();
                dosyalarYaz(p, arr);
                toast(p, "Dosya kaydedildi.");
                ses(p, "minecraft:entity.experience_orb.pickup");
            }
        } else {
            toast(p, "Kaydedilecek bir belge sec.");
        }
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "file_search") {
        ss(p, "pc_file_sayfa", 0);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "file_clear_search") {
        ss(p, "pc_file_ara", "");
        ss(p, "pc_file_sayfa", 0);
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("file_go:") === 0) {
        var id = act.substring(8);
        var f2 = id ? dosyaBul(p, id) : null;
        if (id && (!f2 || f2.tur !== "folder")) id = "";
        ss(p, "pc_file_folder", id);
        ss(p, "pc_file_sec", "");
        ss(p, "pc_file_ara", "");
        ss(p, "pc_file_sayfa", 0);
        ss(p, "pc_file_taslak", "");
        ss(p, "pc_file_taslak_id", "");
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("file_open:") === 0) {
        var id2 = act.substring(10);
        var f3 = dosyaBul(p, id2);
        if (!f3) return;
        if (f3.tur === "folder") {
            ss(p, "pc_file_folder", id2);
            ss(p, "pc_file_sec", "");
            ss(p, "pc_file_ara", "");
            ss(p, "pc_file_sayfa", 0);
            ss(p, "pc_file_taslak", "");
            ss(p, "pc_file_taslak_id", "");
        } else {
            ss(p, "pc_file_sec", id2);
            if (f3.tur === "txt" || f3.tur === "belge") {
                ss(p, "pc_file_taslak", f3.icerik);
                ss(p, "pc_file_taslak_id", id2);
            } else {
                ss(p, "pc_file_taslak", "");
                ss(p, "pc_file_taslak_id", "");
            }
        }
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("file_del:") === 0) {
        modalAc(p, "file_del", act.substring(9), "");
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("file_rename:") === 0) {
        var id4 = act.substring(12);
        var f4 = dosyaBul(p, id4);
        if (f4) {
            modalAc(p, "file_rename", id4, f4.ad);
            yenidenAc(c, p);
        }
        return;
    }

    if (act.indexOf("file_pg:") === 0) {
        var yon = act.substring(8);
        var liste = dosyaListe(p, st);
        var max = Math.max(0, Math.ceil(liste.length / 8) - 1);
        var sy = st.fileSayfa + (yon === "+" ? 1 : -1);
        ss(p, "pc_file_sayfa", clamp(sy, 0, max));
        yerindeCiz(c, p, durumOku(p));
        return;
    }
}

// =====================================================================
//  CIZIM AKSIYONLARI
// =====================================================================
function aksiyonPaint(c, p, act, st, mx, my, btn) {
    if (act.indexOf("paint_tool:") === 0) {
        var alet = act.substring(11);
        if (alet !== "firca" && alet !== "silgi" && alet !== "doldur" && alet !== "cizgi" && alet !== "secici") alet = "firca";
        ss(p, "pc_paint_alet", alet);
        ss(p, "pc_paint_bas", "");
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("paint_brush:") === 0) {
        var b = parseInt(act.substring(12), 10);
        if (isNaN(b) || b < 1 || b > 3) b = 1;
        ss(p, "pc_paint_firca", b);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("paint_color:") === 0) {
        var renk = parseInt(act.substring(12), 10);
        if (isNaN(renk)) renk = 0xff1a1a1a;
        ss(p, "pc_paint_renk", renk);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "paint_undo") {
        resimGeriAl(p);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "paint_redo") {
        resimIleriAl(p);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "paint_clear") {
        modalAc(p, "paint_clear", "", "");
        yenidenAc(c, p);
        return;
    }

    if (act === "paint_new") {
        if (st.app === "gallery") {
            setApp(p, "paint");
            undoPush(p, tuvalAl(p));
            tuvalYaz(p, bosTuval());
            ss(p, "pc_paint_baslik", "");
            ss(p, "pc_paint_bas", "");
            toast(p, "Yeni tuval hazir.");
            yenidenAc(c, p);
            return;
        }
        if (tuvalDolu(tuvalAl(p))) {
            modalAc(p, "paint_new", "", "");
            yenidenAc(c, p);
        } else {
            undoPush(p, tuvalAl(p));
            tuvalYaz(p, bosTuval());
            ss(p, "pc_paint_bas", "");
            toast(p, "Tuval temizlendi.");
            yerindeCiz(c, p, durumOku(p));
        }
        return;
    }

    if (act === "paint_gallery") {
        setApp(p, "gallery");
        yenidenAc(c, p);
        return;
    }

    if (act === "paint_save") {
        var def = trim(st.paintBaslik);
        if (!def) def = "Cizim " + tarihStr() + " " + saatStr(st.ayar);
        modalAc(p, "paint_save", "", def);
        yenidenAc(c, p);
        return;
    }

    if (act === "paint_px") {
        var gx = Math.floor((mx - 180) / CONFIG.tuvalPx);
        var gy = Math.floor((my - 94) / CONFIG.tuvalPx);
        if (gx < 0 || gx >= CONFIG.tuvalW || gy < 0 || gy >= CONFIG.tuvalH) return;

        var grid = tuvalAl(p);
        var alet2 = st.paintAlet;
        if (btn === 1) alet2 = "silgi";

        if (alet2 === "secici") {
            ss(p, "pc_paint_renk", grid[gy][gx]);
            toast(p, "Renk secildi.");
            yerindeCiz(c, p, durumOku(p));
            return;
        }

        if (alet2 === "cizgi") {
            if (!st.paintBas) {
                ss(p, "pc_paint_bas", String(gx) + ":" + String(gy));
                toast(p, "Simdi ikinci noktaya tikla.");
                yerindeCiz(c, p, durumOku(p));
                return;
            }
            var bp = st.paintBas.split(":");
            var bx = parseInt(bp[0], 10);
            var by = parseInt(bp[1], 10);
            if (isNaN(bx) || isNaN(by)) { bx = gx; by = gy; }
            undoPush(p, grid);
            cizgiCiz(grid, bx, by, gx, gy, st.paintRenk, st.paintFirca);
            tuvalYaz(p, grid);
            ss(p, "pc_paint_bas", "");
            yerindeCiz(c, p, durumOku(p));
            return;
        }

        undoPush(p, grid);
        if (alet2 === "doldur") {
            doldur(grid, gx, gy, st.paintRenk);
        } else {
            var renk2 = (alet2 === "silgi") ? 0xffffffff : st.paintRenk;
            fircaBas(grid, gx, gy, renk2, st.paintFirca);
        }
        tuvalYaz(p, grid);
        yerindeCiz(c, p, durumOku(p));
        return;
    }
}

// =====================================================================
//  GALERI AKSIYONLARI
// =====================================================================
function aksiyonGaleri(c, p, act, st) {
    if (act.indexOf("galeri_open:") === 0) {
        ss(p, "pc_galeri_sec", act.substring(12));
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("galeri_pg:") === 0) {
        var yon = act.substring(10);
        var max = Math.max(0, Math.ceil(galeriAl(p).length / 6) - 1);
        var sy = st.galeriSayfa + (yon === "+" ? 1 : -1);
        ss(p, "pc_galeri_sayfa", clamp(sy, 0, max));
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("galeri_edit:") === 0) {
        var id = act.substring(12);
        if (galeriYukle(p, id)) {
            setApp(p, "paint");
            toast(p, "Cizim duzenlemeye acildi.");
            yenidenAc(c, p);
        }
        return;
    }

    if (act.indexOf("galeri_rename:") === 0) {
        var id2 = act.substring(14);
        var g = galeriBul(p, id2);
        if (g) {
            modalAc(p, "galeri_rename", id2, g.ad);
            yenidenAc(c, p);
        }
        return;
    }

    if (act.indexOf("galeri_del:") === 0) {
        modalAc(p, "galeri_del", act.substring(11), "");
        yenidenAc(c, p);
        return;
    }
}

// =====================================================================
//  HABER AKSIYONLARI
// =====================================================================
function aksiyonHaber(c, p, act, st) {
    if (act === "news_readall") {
        haberTumunuOkundu(p);
        toast(p, "Tum haberler okundu.");
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("news_cat:") === 0) {
        var kat = act.substring(9);
        if (kat !== "Tumu" && kat !== "Sehir" && kat !== "Guvenlik" && kat !== "Ekonomi" && kat !== "Etkinlik" && kat !== "Sistem") kat = "Tumu";
        ss(p, "pc_news_kat", kat);
        ss(p, "pc_news_sayfa", 0);
        ss(p, "pc_news_sec", "");
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("news_open:") === 0) {
        var id = act.substring(10);
        ss(p, "pc_news_sec", id);
        haberOkundu(p, id);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("news_pg:") === 0) {
        var yon = act.substring(8);
        var arr = haberleriAl();
        var n = 0;
        for (var i = 0; i < arr.length; i++) {
            if (st.newsKat === "Tumu" || arr[i].kategori === st.newsKat) n++;
        }
        var max = Math.max(0, Math.ceil(n / 5) - 1);
        var sy = st.newsSayfa + (yon === "+" ? 1 : -1);
        ss(p, "pc_news_sayfa", clamp(sy, 0, max));
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("news_git:") === 0) {
        var id2 = act.substring(9);
        setApp(p, "news");
        ss(p, "pc_news_kat", "Tumu");
        ss(p, "pc_news_sec", id2);
        ss(p, "pc_news_sayfa", 0);
        haberOkundu(p, id2);
        yenidenAc(c, p);
        return;
    }
}

// =====================================================================
//  AYAR AKSIYONLARI
// =====================================================================
function aksiyonAyar(c, p, act, st) {
    if (act.indexOf("ayar_tab:") === 0) {
        var tab = act.substring(9);
        if (tab !== "Genel" && tab !== "Gorunum" && tab !== "Hesap" && tab !== "Veriler" && tab !== "Hakkinda") tab = "Genel";
        ss(p, "pc_ayar_tab", tab);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("ayar_tema:") === 0) {
        var ti = parseInt(act.substring(10), 10);
        var a = ayarlarAl(p);
        a.tema = clamp(ti, 0, TEMALAR.length - 1);
        ayarYaz(p, a);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("ayar_duvar:") === 0) {
        var di = parseInt(act.substring(11), 10);
        var a2 = ayarlarAl(p);
        a2.duvar = clamp(di, 0, DUVARLAR.length - 1);
        ayarYaz(p, a2);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("ayar_toggle:") === 0) {
        var k = act.substring(12);
        var a3 = ayarlarAl(p);
        if (k === "bildirim") a3.bildirim = !a3.bildirim;
        else if (k === "saat24") a3.saat24 = !a3.saat24;
        else if (k === "ticker") a3.ticker = !a3.ticker;
        ayarYaz(p, a3);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "veri_reset") {
        modalAc(p, "veri_reset", "", "");
        yenidenAc(c, p);
        return;
    }
}

// =====================================================================
//  KABUK / OVERLAY AKSIYONLARI
// =====================================================================
function aksiyonKabuk(c, p, act, st) {
    if (act === "overlay_close") {
        overlayKapat(p);
        yenidenAc(c, p);
        return;
    }

    if (act === "kapat") {
        try { p.closeUI(); } catch (e) {}
        return;
    }

    if (act === "masaustu") {
        setApp(p, "desktop");
        yenidenAc(c, p);
        return;
    }

    if (act === "about") {
        setApp(p, "about");
        yenidenAc(c, p);
        return;
    }

    if (act === "start") {
        var acik = !st.start;
        overlayKapat(p);
        if (acik) ss(p, "pc_start", 1);
        yenidenAc(c, p);
        return;
    }

    if (act === "bildirim") {
        var acik2 = !st.bildirim;
        overlayKapat(p);
        if (acik2) ss(p, "pc_bildirim", 1);
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("app:") === 0) {
        var app = act.substring(4);
        if (!appGecerli(app)) app = "desktop";

        if (app === st.app && !st.overlay) {
            setApp(p, "desktop");
        } else {
            setApp(p, app);
            if (app === "mail") {
                ss(p, "pc_mail_tab", "gelen");
                ss(p, "pc_mail_sec", "");
                ss(p, "pc_mail_sayfa", 0);
            } else if (app === "news") {
                ss(p, "pc_news_sec", "");
                ss(p, "pc_news_sayfa", 0);
            } else if (app === "gallery") {
                ss(p, "pc_galeri_sec", "");
                ss(p, "pc_galeri_sayfa", 0);
            }
        }
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("ctx_") === 0) {
        if (act === "ctx_refresh") {
            overlayKapat(p);
            toast(p, "Masaustu yenilendi.");
            yenidenAc(c, p);
            return;
        }
        if (act === "ctx_new_folder") {
            setApp(p, "files");
            ss(p, "pc_modal_tur", "klasor");
            modalAc(p, "file_new", "", "Yeni Klasor");
            yenidenAc(c, p);
            return;
        }
        if (act === "ctx_new_doc") {
            setApp(p, "files");
            ss(p, "pc_modal_tur", "txt");
            modalAc(p, "file_new", "", "yeni.txt");
            yenidenAc(c, p);
            return;
        }
        if (act === "ctx_wallpaper") {
            var a = ayarlarAl(p);
            a.duvar = (a.duvar + 1) % DUVARLAR.length;
            ayarYaz(p, a);
            overlayKapat(p);
            toast(p, "Duvar kagidi: " + DUVARLAR[a.duvar].ad);
            yenidenAc(c, p);
            return;
        }
        if (act === "ctx_settings") {
            setApp(p, "settings");
            yenidenAc(c, p);
            return;
        }
        if (act === "ctx_about") {
            setApp(p, "about");
            yenidenAc(c, p);
            return;
        }
    }

    if (act.indexOf("notif_") === 0) {
        if (act === "notif_mail") {
            setApp(p, "mail");
            ss(p, "pc_mail_tab", "gelen");
            ss(p, "pc_mail_sec", "");
            ss(p, "pc_mail_sayfa", 0);
            yenidenAc(c, p);
            return;
        }
        if (act === "notif_news") { setApp(p, "news"); yenidenAc(c, p); return; }
        if (act === "notif_files") { setApp(p, "files"); yenidenAc(c, p); return; }
        if (act === "notif_gallery") { setApp(p, "gallery"); yenidenAc(c, p); return; }
        if (act === "notif_settings") { setApp(p, "settings"); yenidenAc(c, p); return; }

        if (act === "notif_clear") {
            ss(p, "pc_mesaj", "");
            ss(p, "pc_mesaj_ts", 0);
            yerindeCiz(c, p, durumOku(p));
            return;
        }

        if (act === "notif_readall") {
            var arr = maillerAl(p);
            for (var i = 0; i < arr.length; i++) {
                if (arr[i].kutu === "gelen") arr[i].okundu = true;
            }
            maillerYaz(p, arr);
            haberTumunuOkundu(p);
            toast(p, "Tum bildirimler okundu.");
            yerindeCiz(c, p, durumOku(p));
            return;
        }
    }

    if (act === "modal_cancel") {
        modalKapat(p);
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("modal_type:") === 0) {
        var tur = act.substring(11);
        if (tur !== "klasor" && tur !== "txt" && tur !== "belge") tur = "klasor";
        ss(p, "pc_modal_tur", tur);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "modal_ok") {
        modalUygula(c, p, st);
        return;
    }
}

// =====================================================================
//  MODAL UYGULAMA
// =====================================================================
function modalUygula(c, p, st) {
    if (st.modal === "file_new") {
        var tur = st.modalTur;
        if (tur !== "klasor" && tur !== "txt" && tur !== "belge") tur = "klasor";
        var def = tur === "klasor" ? "Yeni Klasor" : (tur === "belge" ? "yeni.belge" : "yeni.txt");
        var ad = temizAd(st.modalAd, def);
        if (tur === "txt" && !/\.txt$/i.test(ad)) ad += ".txt";
        if (tur === "belge" && !/\.belge$/i.test(ad)) ad += ".belge";
        ad = dosyaAdBenzersiz(p, st.fileFolder, ad, tur === "klasor" ? "folder" : tur, null);

        var arr = dosyalarAl(p);
        if (arr.length >= CONFIG.maxDosya) {
            toast(p, "Dosya limiti dolu. Once bir dosya sil.");
        } else {
            var nf = {
                id: uid("f"),
                tur: tur === "klasor" ? "folder" : tur,
                ad: ad,
                parent: st.fileFolder,
                icerik: "",
                tarih: tarihStr(),
                ts: nowMs()
            };
            arr.push(nf);
            dosyalarYaz(p, arr);
            ss(p, "pc_file_sec", nf.id);
            if (tur !== "klasor") {
                ss(p, "pc_file_taslak", "");
                ss(p, "pc_file_taslak_id", nf.id);
            }
            toast(p, tur === "klasor" ? "Klasor olusturuldu." : "Belge olusturuldu.");
            ses(p, "minecraft:entity.experience_orb.pickup");
        }
    } else if (st.modal === "file_rename") {
        var arr2 = dosyalarAl(p);
        var i2 = dosyaIdx(arr2, st.modalId);
        if (i2 >= 0) {
            var f2 = arr2[i2];
            var ad2 = temizAd(st.modalAd, f2.ad);
            if (f2.tur === "txt" && !/\.txt$/i.test(ad2)) ad2 += ".txt";
            if (f2.tur === "belge" && !/\.belge$/i.test(ad2)) ad2 += ".belge";
            if (f2.tur === "cizim" && !/\.cizim$/i.test(ad2)) ad2 += ".cizim";
            ad2 = dosyaAdBenzersiz(p, f2.parent, ad2, f2.tur === "folder" ? "folder" : f2.tur, f2.id);
            arr2[i2].ad = ad2;
            dosyalarYaz(p, arr2);
            toast(p, "Yeniden adlandirildi.");
        }
    } else if (st.modal === "file_del") {
        var f3 = dosyaBul(p, st.modalId);
        if (f3) {
            var sayi = dosyaSilRecursive(p, f3.id);
            if (st.fileSec === f3.id) {
                ss(p, "pc_file_sec", "");
                ss(p, "pc_file_taslak", "");
                ss(p, "pc_file_taslak_id", "");
            }
            toast(p, String(sayi) + " oge silindi.");
            ses(p, "minecraft:block.wood.break");
        }
    } else if (st.modal === "galeri_rename") {
        var arr4 = galeriAl(p);
        var i4 = galeriIdx(arr4, st.modalId);
        if (i4 >= 0) {
            var ad4 = temizAd(st.modalAd, arr4[i4].ad);
            ad4 = galeriAdBenzersiz(p, ad4, arr4[i4].id);
            arr4[i4].ad = ad4;
            galeriYaz(p, arr4);

            var darr4 = dosyalarAl(p);
            var ddeg = false;
            for (var j4 = 0; j4 < darr4.length; j4++) {
                if (darr4[j4].tur === "cizim" && darr4[j4].galeriId === arr4[i4].id) {
                    darr4[j4].ad = dosyaAdBenzersiz(p, darr4[j4].parent, kisalt(ad4, 20) + ".cizim", "cizim", darr4[j4].id);
                    ddeg = true;
                }
            }
            if (ddeg) dosyalarYaz(p, darr4);

            toast(p, "Cizim adlandirildi.");
        }
    } else if (st.modal === "galeri_del") {
        var arr5 = galeriAl(p);
        var i5 = galeriIdx(arr5, st.modalId);
        if (i5 >= 0) {
            var gid = arr5[i5].id;
            arr5.splice(i5, 1);
            galeriYaz(p, arr5);

            var darr = dosyalarAl(p);
            var kalan = [];
            for (var j = 0; j < darr.length; j++) {
                if (darr[j].tur === "cizim" && darr[j].galeriId === gid) continue;
                kalan.push(darr[j]);
            }
            dosyalarYaz(p, kalan);

            if (st.galeriSec === gid) ss(p, "pc_galeri_sec", "");
            if (st.fileSec && !dosyaBul(p, st.fileSec)) {
                ss(p, "pc_file_sec", "");
                ss(p, "pc_file_taslak", "");
                ss(p, "pc_file_taslak_id", "");
            }
            toast(p, "Cizim silindi.");
            ses(p, "minecraft:block.wood.break");
        }
    } else if (st.modal === "paint_save") {
        if (!tuvalDolu(tuvalAl(p))) {
            toast(p, "Tuval bos. Once bir seyler ciz.");
        } else {
            var ad6 = temizAd(st.modalAd, "Cizim " + tarihStr());
            ad6 = kisalt(ad6, 24);
            ad6 = galeriAdBenzersiz(p, ad6, null);
            var sonuc = resimKaydet(p, st, ad6);
            toast(p, sonuc);
            ses(p, "minecraft:entity.experience_orb.pickup");
        }
    } else if (st.modal === "paint_clear" || st.modal === "paint_new") {
        undoPush(p, tuvalAl(p));
        tuvalYaz(p, bosTuval());
        ss(p, "pc_paint_bas", "");
        toast(p, "Tuval temizlendi.");
    } else if (st.modal === "mail_empty") {
        var arr7 = maillerAl(p);
        var kalan7 = [];
        for (var k = 0; k < arr7.length; k++) {
            if (arr7[k].kutu !== "cop") kalan7.push(arr7[k]);
        }
        maillerYaz(p, kalan7);
        if (st.mailSec && !mailBul(p, st.mailSec)) ss(p, "pc_mail_sec", "");
        toast(p, "Cop kutusu bosaltildi.");
    } else if (st.modal === "veri_reset") {
        var me = lk(pName(p));
        setStr("pc_files_" + me, "");
        setStr("pc_mail_" + me, "");
        setStr("pc_gallery_" + me, "");
        setStr("pc_paint_" + me, "");
        setStr("pc_paint_undo_" + me, "");
        setStr("pc_paint_redo_" + me, "");
        setStr("pc_ayar_" + me, "");
        setStr("pc_news_okunan_" + me, "");

        ss(p, "pc_mail_tab", "gelen");
        ss(p, "pc_mail_sec", "");
        ss(p, "pc_mail_sayfa", 0);
        ss(p, "pc_file_folder", "");
        ss(p, "pc_file_sec", "");
        ss(p, "pc_file_sayfa", 0);
        ss(p, "pc_file_ara", "");
        ss(p, "pc_file_taslak", "");
        ss(p, "pc_file_taslak_id", "");
        ss(p, "pc_paint_bas", "");
        ss(p, "pc_paint_baslik", "");
        ss(p, "pc_galeri_sec", "");
        ss(p, "pc_galeri_sayfa", 0);
        ss(p, "pc_news_sec", "");
        ss(p, "pc_news_sayfa", 0);

        oyuncuHazirla(p);
        setApp(p, "desktop");
        toast(p, "Tum veriler sifirlandi.");
    }

    modalKapat(p);
    yenidenAc(c, p);
}

// =====================================================================
//  UI HANDLER
// =====================================================================
function pcHandler(c) {
    try {
        pcHandlerIc(c);
    } catch (e) {
        try { c.getSubject().send("§c[EzoicOS] " + e); } catch (e2) {}
    }
}

function pcHandlerIc(c) {
    var p = null;
    try { p = c.getSubject(); } catch (e0) { return; }
    if (!p) return;

    sunucuHazirla(c);
    try { ONLINE_SAYI = onlineSayisi(c); } catch (e1) {}

    var uc = null;
    try { uc = p.getUIContext(); } catch (e2) { return; }
    if (!uc) return;
    try { if (uc.isClosed()) return; } catch (e2b) {}

    var st = durumOku(p);
    metinleriOku(p, uc, st);
    st = durumOku(p);

    var last = "";
    try { last = String(uc.getLast()); } catch (e3) { last = ""; }

    if (last === "click") {
        var mx = -1, my = -1, btn = 0;
        try {
            var list = uc.getData().getList("click");
            mx = Math.floor(list.getFloat(0));
            my = Math.floor(list.getFloat(1));
            btn = Math.floor(list.getFloat(4));
        } catch (e4) {
            mx = -1;
            my = -1;
            btn = 0;
        }
        if (mx < 0 || my < 0) return;

        if (btn === 1) {
            if (!st.overlay && st.app === "paint") {
                var Gp = makeG(null, mx, my);
                cizPC(Gp, p, st, mx, my);
                if (Gp.act === "paint_px") {
                    aksiyon(c, p, "paint_px", st, mx, my, 1);
                    return;
                }
            }

            if (st.overlay) {
                overlayKapat(p);
                yenidenAc(c, p);
            } else {
                ss(p, "pc_ctx", 1);
                ss(p, "pc_ctx_x", mx);
                ss(p, "pc_ctx_y", my);
                ss(p, "pc_start", 0);
                ss(p, "pc_bildirim", 0);
                yenidenAc(c, p);
            }
            return;
        }

        var G = makeG(null, mx, my);
        cizPC(G, p, st, mx, my);
        if (G.act) aksiyon(c, p, G.act, st, mx, my, btn);
        return;
    }

    if (last && last.indexOf("tb_") === 0) {
        if (last === "tb_modal_input") {
            yerindeCiz(c, p, durumOku(p));
        }
        return;
    }
}

// =====================================================================
//  GIRIS NOKTASI
// =====================================================================
function main(c) {
    try {
        sunucuHazirla(c);
        var p = c.getSubject();
        if (!p) return;
        oyuncuHazirla(p);
        uiAc(c, p);
    } catch (e) {
        try { c.getSubject().send("§c[EzoicOS] " + e); } catch (e2) {}
    }
}

// =====================================================================
//  SUNUCU HABERI EKLEME
// =====================================================================
function trAscii(s) {
    s = String(s === null || s === undefined ? "" : s);
    var out = "";
    for (var i = 0; i < s.length; i++) {
        var ch = s.charAt(i);
        var code = s.charCodeAt(i);
        if (code === 231) ch = "c";
        else if (code === 199) ch = "C";
        else if (code === 287) ch = "g";
        else if (code === 286) ch = "G";
        else if (code === 305) ch = "i";
        else if (code === 304) ch = "I";
        else if (code === 246) ch = "o";
        else if (code === 214) ch = "O";
        else if (code === 351) ch = "s";
        else if (code === 350) ch = "S";
        else if (code === 252) ch = "u";
        else if (code === 220) ch = "U";
        out += ch;
    }
    return out;
}

function kategoriDuzelt(k) {
    var l = lk(trAscii(k));
    if (l.indexOf("sehir") >= 0 || l.indexOf("city") >= 0) return "Sehir";
    if (l.indexOf("guvenlik") >= 0 || l.indexOf("asayis") >= 0 || l.indexOf("security") >= 0) return "Guvenlik";
    if (l.indexOf("ekonomi") >= 0 || l.indexOf("ticaret") >= 0 || l.indexOf("economy") >= 0) return "Ekonomi";
    if (l.indexOf("etkinlik") >= 0 || l.indexOf("event") >= 0 || l.indexOf("festival") >= 0) return "Etkinlik";
    return "Sistem";
}

function haberEkle(c) {
    try {
        sunucuHazirla(c);

        var kategori = "Sistem";
        var baslik = "Sunucu Duyurusu";
        var detay = "Sunucuda yeni bir gelisme var. Haberler uygulamasindan takip edebilirsin.";

        if (arguments.length >= 4) {
            kategori = String(arguments[1] || "");
            baslik = String(arguments[2] || "");
            detay = String(arguments[3] || "");
        } else if (arguments.length === 3) {
            kategori = String(arguments[1] || "");
            baslik = String(arguments[2] || "");
            detay = "";
        } else if (arguments.length === 2) {
            var s = String(arguments[1] || "");
            var par = s.split("|");
            if (par.length >= 3) {
                kategori = par[0];
                baslik = par[1];
                detay = par.slice(2).join("|");
            } else if (par.length === 2) {
                kategori = par[0];
                baslik = par[1];
                detay = "";
            } else {
                baslik = s;
            }
        }

        kategori = kategoriDuzelt(kategori);
        baslik = trim(baslik);
        detay = trim(detay);
        if (!baslik) baslik = "Sunucu Duyurusu";
        if (!detay) detay = "Detay girilmedi.";

        var arr = haberleriAl();
        var hb = {
            id: uid("n"),
            kategori: kategori,
            baslik: kisalt(baslik, 60),
            detay: detay,
            saat: saatStr(varsayilanAyar()),
            tarih: tarihStr(),
            ts: nowMs()
        };
        arr.unshift(hb);
        while (arr.length > CONFIG.maxHaber) arr.pop();
        saveJSON("pc_news_global", arr);

        try {
            var ps = c.getServer().getAllPlayers();
            var it = ps.iterator();
            while (it.hasNext()) {
                var pl = it.next();
                try { if (bildirimAcik(pl)) pl.send("§b[Haber] §f" + hb.baslik); } catch (e1) {}
                try { toast(pl, "Yeni haber: " + hb.baslik); } catch (e2) {}
            }
        } catch (e3) {}

        return hb.id;
    } catch (e) {
        return "";
    }
}