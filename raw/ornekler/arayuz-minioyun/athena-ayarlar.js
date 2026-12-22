// KİŞİSEL AYARLAR - Tek ayar tablosu, iki arayüz: Athena varsa tuval, yoksa Mappet menüsü.
// Kurulum: main -> tuş, giris -> player_login ve player_respawn tetikleyicileri (ayarları yeniden uygular).
// Athena bölümü Mappet 1.3.18+ ve athena-ui 1.6.0+ ister; yedek menü her sürümde açılır.

// tur "sayi": alt-ust arası kaydırıcı, "acik": aç/kapa
var AYAR = [
    { id: "yurume", ad: "Yürüme hızı",  tur: "sayi", alt: 5, ust: 20, ilk: 10 },
    { id: "ucus",   ad: "Uçuş hızı",    tur: "sayi", alt: 2, ust: 20, ilk: 5 },
    { id: "gece",   ad: "Gece görüşü",  tur: "acik", ilk: 0 },
    { id: "ses",    ad: "Menü sesleri", tur: "acik", ilk: 1 }
];

function deger(p, a)
{
    var st = p.getStates();

    return st.has("ayar_" + a.id) ? st.getNumber("ayar_" + a.id) : a.ilk;
}

function bul(id)
{
    for (var i = 0; i < AYAR.length; i++) if (AYAR[i].id === id) return AYAR[i];

    return null;
}

function kaydet(p, a, v)
{
    if (a.tur === "sayi") v = Math.max(a.alt, Math.min(a.ust, Math.round(v)));

    p.getStates().setNumber("ayar_" + a.id, v);
    uygula(p, a.id, v);
}

// Ayarın oyundaki etkisi. Kaydırıcı sürüklenirken sık çağrılır: ağır iş koyma.
function uygula(p, id, v)
{
    if (id === "yurume") p.setWalkSpeed(v / 100);                    // Minecraft varsayılanı 0.1
    else if (id === "ucus") p.setFlySpeed(v / 100);                  // varsayılan 0.05
    else if (id === "gece")
    {
        var gorus = mappet.getPotion("night_vision");

        if (v === 1) p.applyPotion(gorus, 20 * 60 * 60, 0, false);   // 1 saat
        else p.removePotion(gorus);
    }
}

function giris(c)
{
    var p = c.getSubject();

    for (var i = 0; i < AYAR.length; i++)
    {
        if (p.getStates().has("ayar_" + AYAR[i].id)) uygula(p, AYAR[i].id, deger(p, AYAR[i]));
    }
}

function dugmeYazisi(a, v) { return a.ad + ": " + (v === 1 ? "AÇIK" : "KAPALI"); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (p.hasAthenaUI() && athenaAc(c, p)) return;

    mappetAc(c, p);
}

/* ---- Athena UI ---- */

function athenaAc(c, p)
{
    var ui = mappet.createAthenaUI(c, "athenaIsle").id("ayarlar").title("Ayarlar").size(260, 40 + AYAR.length * 30);

    for (var i = 0; i < AYAR.length; i++)
    {
        var a = AYAR[i], y = 12 + i * 30, v = deger(p, a);

        if (a.tur === "sayi") ui.slider(a.id, 20, y + 6, 190, a.alt, a.ust, v).step(1).text(a.ad);
        else ui.button(a.id, dugmeYazisi(a, v), 20, y, 220, 18);
    }

    ui.button("kapat", "Kapat", 90, 14 + AYAR.length * 30, 80, 18).primary();

    return p.openAthenaUI(ui);
}

function athenaIsle(c)
{
    var p = c.getSubject(), id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (id === "kapat") { p.closeAthenaUI(); return; }

    var a = bul(id);

    if (!a) return;                                                  // kapanış olayında kimlik boştur

    if (tur === "slider") { kaydet(p, a, Number(c.getValue("value"))); return; }

    var yeni = deger(p, a) === 1 ? 0 : 1;

    kaydet(p, a, yeni);
    p.getAthenaUI().text(id, dugmeYazisi(a, yeni));
    tik(p);
}

/* ---- Yedek: createUI ---- */

function mappetAc(c, p)
{
    var ui = mappet.createUI(c, "mappetIsle").background();
    var kutu = ui.column(5, 10);

    kutu.getCurrent().rxy(0.5, 0.5).wh(220, 50 + AYAR.length * 21).anchor(0.5);
    kutu.label("§lAyarlar").h(14);

    for (var i = 0; i < AYAR.length; i++)
    {
        var a = AYAR[i], v = deger(p, a);

        if (a.tur === "acik") { kutu.toggle(a.ad, v === 1).id(a.id).h(16); continue; }

        var satir = kutu.row(4);

        satir.getCurrent().h(16);
        satir.label(a.ad).h(16).labelAnchor(0, 0.5);
        satir.trackpad(v).id(a.id).limit(a.alt, a.ust, true).updateDelay(100).h(16);
    }

    kutu.button("Kapat").id("kapat").h(18).background(0x2f6fde);
    p.openUI(ui, true);
}

function mappetIsle(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var id = String(ctx.getLast() || "");

    if (id === "kapat") { p.closeUI(); return; }

    var a = bul(id);

    if (!a) return;

    if (a.tur === "sayi") kaydet(p, a, ctx.getData().getInt(id));
    else { kaydet(p, a, ctx.getData().getBoolean(id) ? 1 : 0); tik(p); }
}

function tik(p) { if (deger(p, bul("ses")) === 1) p.playStaticSound("minecraft:ui.button.click", 0.4, 1.2); }
