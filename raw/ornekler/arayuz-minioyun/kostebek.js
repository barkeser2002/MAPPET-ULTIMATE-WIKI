// KÖSTEBEK - Kutudan çıkan köstebeğe batmadan tıkla. Yakaladıkça hızlanır.
// Kurulum: main fonksiyonunu bir tuşa ya da bloğa bağla.

var SURE = 30;                               // saniye
var N = 3, KARE = 48;                        // 3x3 delik
var ILK = 22, EN_HIZLI = 9;                  // köstebeğin görünme süresi (tick)
var ALTIN = 0.12;                            // altın köstebek olasılığı (3 puan)

function oku(ad)
{
    var ham = mappet.get("kostebek." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("kostebek." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ui = mappet.createUI(c, "handler").background().paused(false), boy = N * KARE + 16;    // paused: tek oyunculuda sayaç durmasın

    ui.graphics().rxy(0.5, 0.5).wh(boy, boy + 46).anchor(0.5).rect(0, 0, boy, boy + 46, 0xf02a2118);
    ui.label("Başlamak için düğmeye bas").id("bilgi").rx(0.5, -boy / 2).ry(0.5, -boy / 2 - 16).wh(boy, 14).labelAnchor(0.5, 0.5);

    for (var i = 0; i < N * N; i++)
    {
        ui.button("").id("d_" + i).rx(0.5, -boy / 2 + 9 + (i % N) * KARE).ry(0.5, -boy / 2 + 4 + Math.floor(i / N) * KARE)
            .wh(KARE - 2, KARE - 2).background(0x4a3626);
    }

    ui.button("Başla").id("basla").rx(0.5, -boy / 2 + 8).ry(0.5, boy / 2 - 1).wh(boy - 16, 16).background(0x2f8f5b);
    p.openUI(ui);
    yaz(String(p.getName()), { jeton: "", puan: 0, yer: -1, altin: false, bitis: 0 });
}

function sira(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad), ctx = p ? p.getUIContext() : null, s = oku(ad);

    if (!ctx || ctx.isClosed() || !ctx.get("d_0") || !s || s.jeton !== jeton) return;

    if (s.yer >= 0) ctx.get("d_" + s.yer).label("").background(0x4a3626);

    if (Date.now() >= s.bitis) { bitir(p, ctx, s); ctx.sendToPlayer(); return; }

    var yeni = Math.floor(Math.random() * (N * N - 1));

    s.yer = yeni >= s.yer && s.yer >= 0 ? yeni + 1 : yeni;           // aynı delikten art arda çıkmaz
    s.altin = Math.random() < ALTIN;
    s.jeton = String(Math.random());
    yaz(ad, s);
    ctx.get("d_" + s.yer).label("§l:3").background(s.altin ? 0xf0b23c : 0x9b6b43);
    bilgi(ctx, s);
    ctx.sendToPlayer();

    var j = s.jeton;

    c.scheduleScript(Math.max(EN_HIZLI, ILK - Math.floor(s.puan / 2)), function (x) { sira(x, ad, j); });
}

function bilgi(ctx, s) { ctx.get("bilgi").label("Puan: " + s.puan + "   Kalan: " + Math.max(0, Math.ceil((s.bitis - Date.now()) / 1000)) + " sn"); }

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || ctx.isClosed() || !s) return;

    var son = String(ctx.getLast() || "");

    if (son === "basla" && s.jeton === "")
    {
        s = { jeton: "ilk", puan: 0, yer: -1, altin: false, bitis: Date.now() + SURE * 1000 };
        yaz(ad, s);
        ctx.get("basla").enabled(false);
        sira(c, ad, "ilk");
        return;
    }

    if (son.indexOf("d_") !== 0 || s.jeton === "") return;

    if (Number(son.substring(2)) !== s.yer)  // boşa vurmak bir puan götürür
    {
        s.puan = Math.max(0, s.puan - 1);
        yaz(ad, s);
        bilgi(ctx, s);
        p.playStaticSound("minecraft:block.note.bass", 0.5, 0.7);
        return;
    }

    s.puan += s.altin ? 3 : 1;
    yaz(ad, s);
    p.playStaticSound("minecraft:block.note.pling", 0.7, s.altin ? 2 : 1.4);
    sira(c, ad, s.jeton);                    // yakalanınca bekleme, hemen yenisi çıksın
}

function bitir(p, ctx, s)
{
    var st = p.getStates(), rekor = st.getNumber("kostebek_rekor");

    if (s.puan > rekor) st.setNumber("kostebek_rekor", s.puan);

    s.jeton = "";
    s.yer = -1;
    yaz(String(p.getName()), s);
    ctx.get("bilgi").label("Bitti! Puan: " + s.puan + (s.puan > rekor ? " §eYeni rekor" : " §7Rekor: " + rekor));
    ctx.get("basla").label("Tekrar").enabled(true);
    p.playStaticSound("minecraft:entity.player.levelup", 0.7, 1);
}
