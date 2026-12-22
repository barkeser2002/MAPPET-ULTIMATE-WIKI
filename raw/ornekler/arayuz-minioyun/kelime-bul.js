// KELİME BUL - Beş harfli Türkçe kelimeyi altı denemede bul. İstersen herkese her gün aynı kelime.
// Kurulum: main fonksiyonunu bir tuşa ya da NPC'ye bağla.

var GUNLUK = false;                          // true: herkese günde bir, aynı kelime
var KELIME = ("ELMAS KAZMA KILIÇ BALTA SEPET KAPAK FIRIN TAVUK KOYUN BALIK BÖCEK ORMAN TOPAÇ KÖPRÜ SARAY BAHÇE GÜNEŞ YILAN " +
    "ZEMİN DUMAN ŞEKER ÇİÇEK ÇAKIL SANAT DENİZ LİMAN KAYIK FENER KÖMÜR BAKIR ALTIN TOPUZ ÇELİK DEMİR YÜZÜK KOLYE KİTAP MASAL " +
    "BULUT PERDE KASAP NEHİR DOLAP KANAT GÖZCÜ ASKER").split(" ");
var SATIR = ["ERTYUIOPĞÜ", "ASDFGHJKLŞİ", "ZCVBNMÖÇ"];
var HAK = 6, BOY = 5;
var W = 260, H = 226;
var RENK = [0x3a3f4b, 0xc79a2b, 0x2f8f5b];   // yok, başka yerde, doğru yerde

// Oyuncu durumunda saklanır: sunucu yeniden başlasa da kalır
function oku(p)
{
    var ham = String(p.getStates().getString("kelime_oyun") || "");

    return ham === "" ? null : JSON.parse(ham);
}

function yaz(p, s) { p.getStates().setString("kelime_oyun", JSON.stringify(s)); }

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function gun() { return Math.floor((Date.now() + 3 * 3600000) / 86400000); }     // Türkiye saatine göre gün

function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var s = oku(p), i, k;

    if (!s || (GUNLUK ? s.gun !== gun() : s.bitti))
    {
        var no = GUNLUK ? (gun() * 7) % KELIME.length : Math.floor(Math.random() * KELIME.length);

        s = { kelime: KELIME[no], satir: [], yazilan: "", bitti: false, gun: gun() };
        yaz(p, s);
    }

    var ui = mappet.createUI(c, "handler").background();

    ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5).rect(0, 0, W, H, 0xf0171b24);
    yer(ui.graphics().id("tahta"), Math.floor((W - BOY * 21) / 2), 8, BOY * 21, HAK * 21);
    yer(ui.label("").id("durum").labelAnchor(0.5, 0.5), 0, 136, W, 12);

    for (i = 0; i < SATIR.length; i++)
    {
        var bas = (W - SATIR[i].length * 22) / 2;

        for (k = 0; k < SATIR[i].length; k++) yer(ui.button(SATIR[i].charAt(k)).id("h_" + SATIR[i].charAt(k)), bas + k * 22, 152 + i * 21, 20, 19);
    }

    yer(ui.button("Sil").id("sil").background(0x5a2b2b), 6, 194, 34, 19);
    yer(ui.button("Dene").id("dene").background(0x2f6fde), W - 40, 194, 34, 19);
    ui.getCurrent().keybind(28, "dene", "Dene").keybind(14, "sil", "Sil");       // Enter ve geri silme
    p.openUI(ui);
    ciz(p.getUIContext(), s);
    p.getUIContext().sendToPlayer();
}

// Her harf için 0, 1, 2 döner. Önce doğru yerdekiler, sonra kalan harflerden eşleşenler.
function puanla(kelime, tahmin)
{
    var sonuc = [], kalan = [], i;

    for (i = 0; i < BOY; i++)
    {
        var tam = kelime.charAt(i) === tahmin.charAt(i);

        sonuc.push(tam ? 2 : 0);

        if (!tam) kalan.push(kelime.charAt(i));
    }

    for (i = 0; i < BOY; i++)
    {
        var k = sonuc[i] === 2 ? -1 : kalan.indexOf(tahmin.charAt(i));

        if (k >= 0) { sonuc[i] = 1; kalan.splice(k, 1); }
    }

    return sonuc;
}

function ciz(ctx, s)
{
    var g = ctx.get("tahta"), bilinen = {}, y, x;

    g.removeAll();

    for (y = 0; y < HAK; y++)
    {
        var t = s.satir[y] || (y === s.satir.length ? s.yazilan : ""), puan = s.satir[y] ? puanla(s.kelime, t) : null;

        for (x = 0; x < BOY; x++)
        {
            var h = t.charAt(x);

            g.rect(x * 21, y * 21, 19, 19, puan ? (0xff000000 | RENK[puan[x]]) >>> 0 : 0xff20242d);

            if (h !== "") g.text(h, x * 21 + 9, y * 21 + 6, 0xffffffff, 0.5, 0);
            if (puan) bilinen[h] = Math.max(bilinen[h] || 0, puan[x]);
        }
    }

    for (y = 0; y < SATIR.length; y++)
    {
        for (x = 0; x < SATIR[y].length; x++)
        {
            var harf = SATIR[y].charAt(x);

            ctx.get("h_" + harf).background(bilinen[harf] === undefined ? 0x596070 : (bilinen[harf] === 0 ? 0x1c2028 : RENK[bilinen[harf]]));
        }
    }

    if (s.bitti) ctx.get("durum").label(s.satir[s.satir.length - 1] === s.kelime ? "§aBuldun! " + s.satir.length + " / " + HAK : "§cKelime: " + s.kelime);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), s = oku(p);

    if (!ctx || ctx.isClosed() || !s || s.bitti) return;

    var son = String(ctx.getLast() || "") || String(ctx.getHotkey() || "");

    ctx.get("durum").label("");

    if (son === "sil") s.yazilan = s.yazilan.slice(0, -1);
    else if (son.indexOf("h_") === 0 && s.yazilan.length < BOY) s.yazilan += son.substring(2);
    else if (son === "dene")
    {
        if (s.yazilan.length < BOY) { ctx.get("durum").label("§eBeş harf yaz"); return; }

        s.satir.push(s.yazilan);
        s.bitti = s.yazilan === s.kelime || s.satir.length >= HAK;
        p.playStaticSound("minecraft:block.note.pling", 0.6, s.yazilan === s.kelime ? 2 : 1);
        s.yazilan = "";
    }

    ciz(ctx, s);
    yaz(p, s);
}
