// SIMON - Yanan renk sırasını aklında tut ve tekrarla. Her turda sıra bir uzar.
// Kurulum: main fonksiyonunu bir tuşa ya da bloğa bağla.

var RENK = [0x8f2f2f, 0x2f6b3a, 0x2f4a8f, 0x8f7a2f];     // sönük
var PARLAK = [0xff5a50, 0x52e070, 0x5a8cff, 0xffe04a];   // yanınca
var TON = [0.7, 0.94, 1.18, 1.4];                        // her rengin kendi sesi
var YANMA = 8, ARA = 4;                                  // tick; tur ilerledikçe kısalır

function oku(ad)
{
    var ham = mappet.get("simon." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("simon." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ui = mappet.createUI(c, "handler").background().paused(false);      // tek oyunculuda sayaçlar durmasın

    ui.graphics().rxy(0.5, 0.5).wh(180, 214).anchor(0.5).rect(0, 0, 180, 214, 0xf0171b24);
    ui.label("§lSIMON").rx(0.5, -80).ry(0.5, -98).wh(80, 14);
    ui.label("Rekor: " + p.getStates().getNumber("simon_rekor")).id("rekor").rx(0.5, 0).ry(0.5, -98).wh(80, 14)
        .labelAnchor(1, 0).color(0xaab2c4);

    for (var i = 0; i < 4; i++)
    {
        ui.button("").id("r_" + i).rx(0.5, i % 2 === 0 ? -80 : 2).ry(0.5, i < 2 ? -80 : 0).wh(78, 76).background(RENK[i]);
    }

    ui.button("Başla").id("basla").rx(0.5, -80).ry(0.5, 82).wh(160, 18).background(0x2f6fde);
    p.openUI(ui);
    yaz(String(p.getName()), { sira: [], yer: 0, evre: "bos", jeton: "" });
}

// Menü hâlâ açıksa bağlamını verir
function baglam(c, ad)
{
    var p = c.getServer().getPlayer(ad), ctx = p ? p.getUIContext() : null;

    return ctx && !ctx.isClosed() && ctx.get("r_0") ? ctx : null;
}

function yeniTur(c, p, ctx, s)
{
    var ad = String(p.getName());

    s.sira.push(Math.floor(Math.random() * 4));
    s.yer = 0;
    s.evre = "izle";                         // gösterim sürerken basışlar sayılmaz
    s.jeton = String(Math.random());
    yaz(ad, s);
    ctx.get("basla").label("İzle... " + s.sira.length);

    var jeton = s.jeton;

    c.scheduleScript(14, function (x) { goster(x, ad, 0, true, jeton); });
}

function goster(c, ad, i, yak, jeton)
{
    var ctx = baglam(c, ad), s = oku(ad);

    if (!ctx || !s || s.jeton !== jeton) return;

    if (i >= s.sira.length)
    {
        s.evre = "tekrar";
        yaz(ad, s);
        ctx.get("basla").label("Sıra sende");
        ctx.sendToPlayer();
        return;
    }

    var r = s.sira[i], hizli = Math.min(4, Math.floor(s.sira.length / 4));

    ctx.get("r_" + r).background(yak ? PARLAK[r] : RENK[r]);
    ctx.sendToPlayer();

    if (yak) c.getServer().getPlayer(ad).playStaticSound("minecraft:block.note.harp", 0.8, TON[r]);

    c.scheduleScript(yak ? YANMA - hizli : ARA, function (x) { goster(x, ad, yak ? i : i + 1, !yak, jeton); });
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || ctx.isClosed() || !s) return;

    var son = String(ctx.getLast() || "");

    if (son === "basla" && s.evre === "bos") { s.sira = []; yeniTur(c, p, ctx, s); return; }
    if (son.indexOf("r_") !== 0 || s.evre !== "tekrar") return;

    var r = Number(son.substring(2));

    p.playStaticSound("minecraft:block.note.harp", 0.8, TON[r]);

    if (r !== s.sira[s.yer]) { bitir(p, ctx, s); return; }

    s.yer++;

    if (s.yer === s.sira.length) yeniTur(c, p, ctx, s);
    else yaz(ad, s);
}

function bitir(p, ctx, s)
{
    var puan = s.sira.length - 1, st = p.getStates();

    if (puan > st.getNumber("simon_rekor")) st.setNumber("simon_rekor", puan);

    s.evre = "bos";
    yaz(String(p.getName()), s);
    ctx.get("basla").label("Yanlış! Puan: " + puan + " - Tekrar");
    ctx.get("rekor").label("Rekor: " + st.getNumber("simon_rekor"));
    p.playStaticSound("minecraft:block.note.bass", 1, 0.5);
}
