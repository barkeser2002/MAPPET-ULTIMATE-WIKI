// banka.js: para yatırma, çekme ve günlük faiz menüsü
// Tetikleyici: tetik bloğu, NPC tıklaması ya da player_chat (!banka) -> main

var PARA = "rp_para", BANKA = "rp_banka";
var GUNLUK_FAIZ = 0.01;            // yüzde 1
var EN_COK_GUN = 7;                // girilmeyen günler için en çok bu kadar faiz
var FAIZ_TAVANI = 2000;            // bir seferde verilecek en büyük faiz
var GUN_MS = 86400000;

function main(c)
{
    var p = c.getPlayer();         // NPC tıklamasında oyuncu object olur, bu ikisini de bulur
    var mesaj = c.getValue("message");

    if (!p) return;

    if (mesaj !== null)            // sohbetten geldiyse yalnız kendi komutuna bak
    {
        if (String(mesaj).trim().toLowerCase() !== "!banka") return;

        c.cancel();
    }

    var faiz = faizIsle(p);

    menuAc(c, p, faiz > 0 ? "§aFaiz eklendi: +" + faiz + " TL" : "§7Hoş geldin.");
}

function oku(p, anahtar)
{
    return Math.floor(p.getStates().getNumber(anahtar));
}

// Son hesaplamadan beri geçen tam günler için faiz ekler, eklenen tutarı döndürür
function faizIsle(p)
{
    var st = p.getStates(), simdi = Date.now(), son = st.getNumber("rp_banka_an");

    if (son <= 0 || oku(p, BANKA) < 1) { st.setNumber("rp_banka_an", simdi); return 0; }

    var gun = Math.floor((simdi - son) / GUN_MS);

    if (gun < 1) return 0;

    var faiz = Math.floor(oku(p, BANKA) * GUNLUK_FAIZ * Math.min(gun, EN_COK_GUN));

    faiz = Math.min(faiz, FAIZ_TAVANI);
    st.setNumber("rp_banka_an", son + gun * GUN_MS);      // artan saatler bir sonrakine kalır
    st.setNumber(BANKA, oku(p, BANKA) + faiz);

    return faiz;
}

// Yeni yatan para geçmiş saatler için faiz almasın: sayaç, eklenen payın ağırlığı kadar ileri kayar
function sayacKaydir(p, eklenen)
{
    var st = p.getStates(), simdi = Date.now(), eski = oku(p, BANKA);
    var gecen = Math.max(0, simdi - st.getNumber("rp_banka_an"));

    st.setNumber("rp_banka_an", simdi - gecen * eski / (eski + eklenen));
}

function menuAc(c, p, not)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.graphics().rx(0.5, -110).ry(0.5, -80).wh(220, 160).rect(0, 0, 220, 160, 0xdd10202c);
    ui.label("§b§lBANKA").rx(0.5, -100).ry(0.5, -72).wh(200, 14);
    ui.label(ozet(p)).id("ozet").rx(0.5, -100).ry(0.5, -54).wh(200, 14);
    ui.trackpad(100).id("tutar").limit(1, 100000000, true).rx(0.5, -100).ry(0.5, -32).wh(200, 20);
    ui.button("Yatır").id("yatir").rx(0.5, -100).ry(0.5, -6).wh(96, 20);
    ui.button("Çek").id("cek").rx(0.5, 4).ry(0.5, -6).wh(96, 20);
    ui.button("Hepsini yatır").id("hepsi").rx(0.5, -100).ry(0.5, 20).wh(200, 20);
    ui.label(not).id("not").rx(0.5, -100).ry(0.5, 50).wh(200, 14);

    p.openUI(ui, true);
}

function ozet(p)
{
    return "§7Cüzdan: §f" + oku(p, PARA) + " TL   §7Banka: §f" + oku(p, BANKA) + " TL";
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son !== "yatir" && son !== "cek" && son !== "hepsi") return;

    // Tutarı istemci gönderir: güvenme, sunucudaki bakiyeyle karşılaştır
    var tutar = son === "hepsi" ? oku(p, PARA) : Math.floor(ctx.getData().getDouble("tutar"));
    var kaynak = son === "cek" ? BANKA : PARA, hedef = son === "cek" ? PARA : BANKA;
    var not = "§cGeçersiz tutar.";

    if (tutar >= 1 && tutar > oku(p, kaynak)) not = "§cBu kadar paran yok.";
    else if (tutar >= 1)
    {
        var st = p.getStates();

        if (hedef === BANKA) sayacKaydir(p, tutar);

        st.setNumber(kaynak, oku(p, kaynak) - tutar);
        st.setNumber(hedef, oku(p, hedef) + tutar);
        not = "§a" + tutar + " TL " + (son === "cek" ? "çekildi." : "yatırıldı.");
    }

    ctx.get("ozet").label(ozet(p));
    ctx.get("not").label(not);
}
