// =====================================================
//  YAZI STILI (Mappet 1.12.2)
//
//  main : TEK giris. Server > Chat tetikleyicisine bu scripti (fonksiyon: main) bagla.
//         - Chat mesaji geldiyse (message degeri varsa) stil uygulanir.
//         - Normal calistirilirsa (komut/item/buton) GUI acilir.
//         - Sohbete  !stil  yazmak da GUI'yi acar (mesaj gorunmez).
//
//  Stiller (secim oyuncuya ozeldir, oyuncunun state'inde saklanir):
//   - 303 Stil   : mesaj sohbetten silinir, 30 blok icindekilerin ekraninin ORTASINDA (title) koyu kirmizi (dark_red) cikar
//   - Master Stil: mesaj sohbetten silinir, 30 blok icindekilere sade beyaz (kalin degil) sohbet satiri olarak gider
//   - Normal Stil: secim sifirlanir, sohbet varsayilana doner
// =====================================================

var MENZIL = 30;            // Mesajin gorunecegi yaricap (blok)
var DEBUG = false;          // true: sohbete yazinca sana teshis mesaji gelir (sorun cozulunce false yap)
var K_STIL = "yazi_stili";  // oyuncu state anahtari: "303" | "master" | (bos = normal)

var GUI_W = 260;
var GUI_H = 214;

// Renk: golge_paneli ile ayni argb() yontemi (dogru tam sayi uretir)
function argb(a, rgb) { return (a * 16777216 + rgb) | 0; }

function yer(comp, x, y, w, h)
{
    comp.rx(0.5, Math.round(x - GUI_W / 2)).ry(0.5, Math.round(y - GUI_H / 2)).wh(Math.round(w), Math.round(h));

    return comp;
}

function stilAdi(k)
{
    if (k === "303") return "303 Stil";
    if (k === "master") return "Master Stil";

    return "Normal Stil";
}

// Kart: { id, ad, aciklama, y, renk (secili dolgu), sonuk (secili degilken), vurgu (cerceve/golge) }
var KARTLAR = [
    { id: "stil_303",    ad: "303 Stil",    aciklama: "Ekranın ortasında koyu kırmızı yazı", y: 46,  renk: 0xB01818, sonuk: 0x3A0C0C, vurgu: 0xFF3030, anahtar: "303" },
    { id: "stil_master", ad: "Master Stil", aciklama: "Sade beyaz sohbet satırı",           y: 98,  renk: 0x6A6A78, sonuk: 0x2A2A33, vurgu: 0xE8E8E8, anahtar: "master" },
    { id: "stil_normal", ad: "Normal Stil", aciklama: "Varsayılan sohbet (stil kapalı)",     y: 150, renk: 0x2E8B4A, sonuk: 0x143A22, vurgu: 0x50E080, anahtar: "" }
];

// Tum panel govdesi: tek grafik katmani, butonlar ve yazilar bunun ustune gelir
function panelCiz(ui, sec)
{
    var g = ui.graphics();

    yer(g, 0, 0, GUI_W, GUI_H);

    // Dis parilti + govde
    g.shadow(0, 0, GUI_W, GUI_H, argb(0x66, 0xB01818), argb(0, 0xB01818), 8);
    g.gradient(0, 0, GUI_W, GUI_H, argb(0xF4, 0x1A0606), argb(0xF4, 0x060202));

    // Kenarlik + kose vurgulari
    var kenar = argb(0xFF, 0x8A1414);
    var vurgu = argb(0xFF, 0xFF4040);

    g.rect(0, 0, GUI_W, 1, kenar);
    g.rect(0, GUI_H - 1, GUI_W, 1, kenar);
    g.rect(0, 0, 1, GUI_H, kenar);
    g.rect(GUI_W - 1, 0, 1, GUI_H, kenar);
    g.rect(0, 0, 16, 2, vurgu);
    g.rect(GUI_W - 16, 0, 16, 2, vurgu);
    g.rect(0, GUI_H - 2, 16, 2, vurgu);
    g.rect(GUI_W - 16, GUI_H - 2, 16, 2, vurgu);

    // Baslik seridi
    g.gradient(1, 1, GUI_W - 2, 34, argb(0xFF, 0x7A1212), argb(0xFF, 0x3A0808));
    g.rect(1, 35, GUI_W - 2, 1, argb(0xFF, 0xB01818));

    // Kartlar
    for (var i = 0; i < KARTLAR.length; i++)
    {
        var k = KARTLAR[i];
        var secili = (k.anahtar === sec);
        var x = 14, w = GUI_W - 28, h = 46;

        if (secili) g.shadow(x, k.y, w, h, argb(0x88, k.vurgu), argb(0, k.vurgu), 8);

        g.gradient(x, k.y, w, h, argb(0xEE, 0x140A0A), argb(0xEE, 0x080404));

        var cerceve = secili ? argb(0xFF, k.vurgu) : argb(0x77, 0x3A3A44);

        g.rect(x, k.y, w, 1, cerceve);
        g.rect(x, k.y + h - 1, w, 1, cerceve);
        g.rect(x, k.y, 1, h, cerceve);
        g.rect(x + w - 1, k.y, 1, h, cerceve);

        // Sol serit (kart rengi)
        g.rect(x, k.y, 4, h, argb(0xFF, k.renk));
    }

    // Alt serit
    g.rect(1, GUI_H - 26, GUI_W - 2, 1, argb(0xFF, 0x3A0A0A));
}

// ---------------------------------------------------
//  GUI
// ---------------------------------------------------
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    // Chat tetikleyicisinden mi geldi? (message degeri varsa evet)
    var gelen = null;

    try { gelen = c.getValue("message"); } catch (e) { gelen = null; }

    if (gelen !== null && gelen !== undefined)
    {
        var m = String(gelen).trim().toLowerCase();

        if (m === "!stil")
        {
            try { c.cancel(); } catch (e2) {}

            guiAc(c, p);

            return;
        }

        sohbet(c);

        return;
    }

    guiAc(c, p);
}

function guiAc(c, p)
{
    var sec = "";

    try
    {
        sec = String(p.getStates().getString(K_STIL));

        if (sec === "null" || sec === "undefined") sec = "";
    }
    catch (e) { sec = ""; }

    var ui = mappet.createUI(c, "stilHandler").background().paused(false);

    panelCiz(ui, sec);

    // Baslik
    var baslik = ui.label("Hangi Yazı Stilini Seçersin?");

    yer(baslik, 0, 18, GUI_W, 14);
    baslik.color(0xFFFFFF);
    baslik.labelAnchor(0.5, 0.5);

    // Kart butonlari ve aciklamalari
    for (var i = 0; i < KARTLAR.length; i++)
    {
        var k = KARTLAR[i];
        var secili = (k.anahtar === sec);

        var b = ui.button((secili ? "▶ " : "") + k.ad).id(k.id);

        yer(b, 24, k.y + 6, GUI_W - 48, 18);
        b.background(argb(0xFF, secili ? k.renk : k.sonuk));

        var acik = ui.label(k.aciklama);

        yer(acik, 24, k.y + 28, GUI_W - 48, 12);
        acik.color(secili ? 0xFFFFFF : 0x9A9AAA);
        acik.labelAnchor(0.5, 0.5);
    }

    // Alt bilgi
    var alt = ui.label("Aktif: " + stilAdi(sec) + "   |   Menzil: " + MENZIL + " blok");

    yer(alt, 0, GUI_H - 14, GUI_W, 12);
    alt.color(0xB9A7A7);
    alt.labelAnchor(0.5, 0.5);

    p.openUI(ui, true);
}

function stilHandler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed()) return;

    var last = String(ctx.getLast());
    var st = p.getStates();
    var secilen = "";

    if (last === "stil_303") { st.setString(K_STIL, "303"); secilen = "303"; }
    else if (last === "stil_master") { st.setString(K_STIL, "master"); secilen = "master"; }
    else if (last === "stil_normal") { st.reset(K_STIL); secilen = ""; }
    else return;

    p.closeUI();

    // 303 / Master: /execute @s ~ ~ ~ /mute <isim>   |   Normal: /execute @s ~ ~ ~ /unmute <isim>
    try
    {
        var isim = String(p.getName());
        var komut = (secilen === "")
            ? "/execute @s ~ ~ ~ /unmute " + isim
            : "/execute @s ~ ~ ~ /mute " + isim;

        c.executeCommand(komut);
    }
    catch (eK) {}

    // Kisa onay: sadece actionbar (sohbete yazmaz)
    try { c.executeCommand("/title " + p.getName() + " actionbar {\"text\":\"Yazı stili: " + stilAdi(secilen) + "\",\"color\":\"gray\"}"); } catch (e) {}
}

// ---------------------------------------------------
//  SOHBET (Chat tetikleyicisi)
// ---------------------------------------------------
function jsonKacis(t)
{
    return String(t).replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/[\r\n]+/g, " ");
}

function sohbet(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var stil = "";

    try { stil = String(p.getStates().getString(K_STIL)); } catch (e0) { if (DEBUG) p.send("\u00a77[Stil-debug] state okunamadi: " + e0); return; }

    if (stil === "null" || stil === "undefined") stil = "";

    if (DEBUG) p.send("\u00a77[Stil-debug] secili stil = '" + stil + "'");

    if (stil !== "303" && stil !== "master") return;   // normal: sohbete dokunma

    var msg = "";

    try { msg = String(c.getValue("message")); } catch (e1) { return; }

    // Komutlar ve bos mesajlar etkilenmez
    if (msg === "" || msg.charAt(0) === "/") return;

    // Orijinal mesaj sohbetten silinsin (iptal + yedek olarak mesaji bosalt)
    try { c.cancel(); if (DEBUG) p.send("\u00a77[Stil-debug] cancel() calisti"); } catch (e2) { if (DEBUG) p.send("\u00a7c[Stil-debug] cancel hatasi: " + e2); }
    try { c.setValue("message", ""); } catch (e2b) { if (DEBUG) p.send("\u00a7c[Stil-debug] setValue hatasi: " + e2b); }

    msg = msg.replace(/§./g, "");   // renk kodlarini temizle

    var server = c.getServer();
    var liste = server.getAllPlayers();
    var pp = p.getPosition();
    var dim = p.getDimension();

    for (var i = 0; i < liste.length; i++)
    {
        var o = liste[i];

        try
        {
            if (o.getDimension() !== dim) continue;

            var op = o.getPosition();
            var dx = op.x - pp.x;
            var dy = op.y - pp.y;
            var dz = op.z - pp.z;

            if (dx * dx + dy * dy + dz * dz > MENZIL * MENZIL) continue;

            if (stil === "303")
            {
                c.executeCommand("/title " + o.getName() + " times 5 50 15");
                c.executeCommand("/title " + o.getName() + " subtitle {\"text\":\"\"}");
                c.executeCommand("/title " + o.getName() + " title {\"text\":\"" + jsonKacis(msg) + "\",\"color\":\"dark_red\"}");
            }
            else
            {
                o.send("§f" + msg);   // sade beyaz, kalin degil
            }
        }
        catch (e3) {}
    }
}

// Eski scriptlerdeki gibi: Ayarlar > Tetikleyiciler > "Chat" -> bu script, fonksiyon: chat
function chat(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = "";

    try { m = String(c.getValue("message")).trim().toLowerCase(); } catch (e) { return; }

    if (m === "!stil")
    {
        try { c.cancel(); } catch (e2) {}

        guiAc(c, p);

        return;
    }

    sohbet(c);
}