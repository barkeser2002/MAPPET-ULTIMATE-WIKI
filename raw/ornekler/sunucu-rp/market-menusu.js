// market-menusu.js: tabloyla tanımlanan alış ve satış marketi (para: rp_para)
// Tetikleyici: tetik bloğu ya da NPC tıklaması -> main

var PARA = "rp_para";

// al: oyuncunun ödeyeceği, sat: oyuncunun alacağı birim fiyat. 0 = o yön kapalı
var URUNLER = [
    { id: "minecraft:bread",          meta: 0, ad: "Ekmek",        al: 8,   sat: 2 },
    { id: "minecraft:cooked_beef",    meta: 0, ad: "Biftek",       al: 15,  sat: 5 },
    { id: "minecraft:torch",          meta: 0, ad: "Meşale",       al: 3,   sat: 0 },
    { id: "minecraft:planks",         meta: 0, ad: "Meşe tahta",   al: 4,   sat: 1 },
    { id: "minecraft:iron_ingot",     meta: 0, ad: "Demir külçe",  al: 60,  sat: 35 },
    { id: "minecraft:diamond",        meta: 0, ad: "Elmas",        al: 900, sat: 500 }
];

function main(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var adlar = URUNLER.map(function (u)
    {
        return u.ad + "  §7al: " + (u.al || "-") + "  sat: " + (u.sat || "-");
    });

    var ui = mappet.createUI(c, "handler").background();

    ui.label("§6§lMARKET").rx(0.5, -150).ry(0.5, -100).wh(120, 14);
    ui.label(bakiye(p)).id("bakiye").rx(0.5, 20).ry(0.5, -100).wh(130, 14);
    ui.stringList(adlar, 0).id("urun").background(0x88000000).rx(0.5, -150).ry(0.5, -80).wh(300, 110);

    ui.button("1 al").id("al_1").rx(0.5, -150).ry(0.5, 38).wh(72, 20);
    ui.button("16 al").id("al_16").rx(0.5, -74).ry(0.5, 38).wh(72, 20);
    ui.button("1 sat").id("sat_1").rx(0.5, 2).ry(0.5, 38).wh(72, 20);
    ui.button("Hepsini sat").id("sat_hepsi").rx(0.5, 78).ry(0.5, 38).wh(72, 20);
    ui.label("§7Bir ürün seç.").id("not").rx(0.5, -150).ry(0.5, 66).wh(300, 14);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");
    var u = URUNLER[ctx.getData().getInt("urun.index")];

    if (!u || (son.indexOf("al_") !== 0 && son.indexOf("sat_") !== 0)) return;

    var not = son === "al_1" ? al(p, u, 1)
        : son === "al_16" ? al(p, u, 16)
        : son === "sat_1" ? sat(p, u, 1)
        : sat(p, u, say(p, u));

    ctx.get("bakiye").label(bakiye(p));
    ctx.get("not").label(not);
}

function bakiye(p)
{
    return "§7Paran: §a" + Math.floor(p.getStates().getNumber(PARA)) + " TL";
}

function al(p, u, adet)
{
    var st = p.getStates(), tutar = u.al * adet;

    if (u.al < 1) return "§cBu ürün satılık değil.";
    if (st.getNumber(PARA) < tutar) return "§cParan yetmiyor. Gereken: " + tutar + " TL";

    var esya = mappet.createItem(u.id, adet, u.meta);

    if (esya.isEmpty()) return "§cÜrün oluşturulamadı.";

    st.setNumber(PARA, st.getNumber(PARA) - tutar);
    p.giveItem(esya, true, true);               // envanter doluysa yere düşer

    return "§a" + adet + " " + u.ad + " aldın (-" + tutar + " TL).";
}

function sat(p, u, adet)
{
    if (u.sat < 1) return "§cMarket bu ürünü almıyor.";
    if (adet < 1 || say(p, u) < adet) return "§cÜzerinde yeterince yok.";
    if (!dus(p, u, adet)) return "§cEşya alınamadı.";

    var st = p.getStates(), tutar = u.sat * adet;

    st.setNumber(PARA, st.getNumber(PARA) + tutar);

    return "§a" + adet + " " + u.ad + " sattın (+" + tutar + " TL).";
}

// Özel verili (adlı, büyülü) eşyalar satılmaz: oyuncu değerli eşyasını yanlışlıkla satmasın
function uyar(s, u)
{
    return s && !s.isEmpty() && String(s.getItem().getId()) === u.id && s.getMeta() === u.meta && !s.hasData();
}

function say(p, u)
{
    var inv = p.getInventory(), t = 0;

    for (var i = 0; i < 36; i++) if (uyar(inv.getStack(i), u)) t += inv.getStack(i).getCount();

    return t;
}

function dus(p, u, adet)
{
    var inv = p.getInventory();

    for (var i = 0; i < 36 && adet > 0; i++)
    {
        var s = inv.getStack(i);

        if (!uyar(s, u)) continue;

        var n = s.getCount();

        if (n > adet) { s.setCount(n - adet); inv.setStack(i, s); adet = 0; }
        else { inv.removeStack(i); adet -= n; }
    }

    return adet === 0;
}
