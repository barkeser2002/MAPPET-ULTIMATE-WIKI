// ATHENA IŞIKLARI SÖNDÜR - Bastığın lamba ve dört komşusu değişir; hepsini söndür.
// Gerekir: Mappet 1.3.18+ ve oyuncuda athena-ui 1.6.0+. Kurulum: main fonksiyonunu bir tuşa ya da bloğa bağla.

var N = 5;                                   // tahta kenarı (3-7)
var KARISIM = 8;                             // bulmaca kurulurken yapılan rastgele basış sayısı

function oku(ad)
{
    var ham = mappet.get("isiklar." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("isiklar." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (!p.hasAthenaUI()) { p.send("§cBu oyun Athena UI 1.6.0 ister."); return; }

    var ui = mappet.createAthenaUI(c, "handler").id("isiklar").title("Işıkları söndür").size(N * 34 + 110, N * 30 + 16), i;

    for (i = 0; i < N * N; i++)
    {
        var x = 10 + (i % N) * 34, y = 8 + Math.floor(i / N) * 30;

        ui.button("h_" + i, "", x, y, 30, 18);
        ui.rect(x, y + 20, 30, 5).id("l_" + i).color("panel");       // lambanın kendisi: rengi değişir
    }

    var sag = N * 34 + 16;

    ui.label("hamle", "Hamle: 0", sag, 12);
    ui.label("rekor", "", sag, 28).color("dim");
    ui.label("durum", "", sag, 44).color("green");
    ui.button("yeni", "Yeni oyun", sag, N * 30 - 34, 84, 18).primary();
    ui.button("kapat", "Kapat", sag, N * 30 - 12, 84, 18);

    if (p.openAthenaUI(ui)) yeniOyun(p);
}

// Basılan hücre ve sağ, sol, üst, alt komşuları
function etkilenen(i)
{
    var x = i % N, y = Math.floor(i / N), s = [i];

    if (x > 0) s.push(i - 1);
    if (x < N - 1) s.push(i + 1);
    if (y > 0) s.push(i - N);
    if (y < N - 1) s.push(i + N);

    return s;
}

function bas(tahta, i)
{
    var e = etkilenen(i);

    for (var k = 0; k < e.length; k++) tahta[e[k]] = 1 - tahta[e[k]];

    return e;
}

function yananSayisi(tahta)
{
    var n = 0;

    for (var i = 0; i < tahta.length; i++) n += tahta[i];

    return n;
}

function yeniOyun(p)
{
    var tahta = [], i;

    for (i = 0; i < N * N; i++) tahta.push(0);

    // Sönük tahtadan rastgele basarak kurulur: bu yüzden her bulmaca çözülebilir
    while (yananSayisi(tahta) < 4) for (i = 0; i < KARISIM; i++) bas(tahta, Math.floor(Math.random() * N * N));

    var ui = p.getAthenaUI(), rekor = p.getStates().getNumber("isiklar_rekor");

    for (i = 0; i < N * N; i++) lamba(ui, tahta, i);

    ui.text("hamle", "Hamle: 0");
    ui.text("rekor", rekor > 0 ? "Rekor: " + rekor : "Rekor: -");
    ui.text("durum", "");
    yaz(String(p.getName()), { tahta: tahta, hamle: 0, bitti: false });
}

function lamba(ui, tahta, i) { ui.color("l_" + i, tahta[i] === 1 ? "amber" : "panel"); }

function handler(c)
{
    if (String(c.getValue("kind")) !== "button") return;

    var p = c.getSubject(), id = String(c.getValue("id")), ad = String(p.getName());

    if (id === "kapat") { p.closeAthenaUI(); return; }
    if (id === "yeni") { yeniOyun(p); return; }

    var s = oku(ad);

    if (!s || s.bitti) return;

    var ui = p.getAthenaUI(), degisen = bas(s.tahta, Number(id.substring(2)));

    s.hamle++;

    for (var i = 0; i < degisen.length; i++) lamba(ui, s.tahta, degisen[i]);     // yalnızca değişen lambalar

    ui.text("hamle", "Hamle: " + s.hamle);
    p.playStaticSound("minecraft:block.note.hat", 0.5, 1.2);

    if (yananSayisi(s.tahta) === 0)
    {
        var st = p.getStates(), rekor = st.getNumber("isiklar_rekor");

        s.bitti = true;
        ui.text("durum", "Hepsi söndü!");
        p.playStaticSound("minecraft:entity.player.levelup", 0.7, 1);

        if (rekor === 0 || s.hamle < rekor) { st.setNumber("isiklar_rekor", s.hamle); ui.text("rekor", "Yeni rekor: " + s.hamle); }
    }

    yaz(ad, s);
}
