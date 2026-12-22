// HESAP MAKİNESİ - Düğme ızgarası, klavye kısayolu ve canlı güncellenen ekran.
// Kurulum: main fonksiyonunu bir tuşa ya da eşyaya bağla.

var W = 132, H = 176;                       // panel boyutu
var TUSLAR = [
    "C", "±", "%", "/",
    "7", "8", "9", "x",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "<", "="
];
// Klavye kodu -> tuş (üst sıra ve sayısal tuş takımı)
var KLAVYE = [
    [2, "1"], [3, "2"], [4, "3"], [5, "4"], [6, "5"], [7, "6"], [8, "7"], [9, "8"], [10, "9"], [11, "0"],
    [79, "1"], [80, "2"], [81, "3"], [75, "4"], [76, "5"], [77, "6"], [71, "7"], [72, "8"], [73, "9"], [82, "0"],
    [78, "+"], [74, "-"], [55, "x"], [181, "/"], [83, "."], [28, "="], [156, "="], [14, "<"], [46, "C"]
];

function oku(ad)
{
    var ham = mappet.get("hesap." + ad);

    return ham ? JSON.parse(String(ham)) : { ekran: "0", sol: null, islem: "", yeni: true };
}

function yaz(ad, s) { mappet.set("hesap." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var s = oku(String(p.getName()));
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);

    g.rect(0, 0, W, H, 0xf01c1c1e);
    g.rect(6, 6, W - 12, 34, 0xff0b0b0c);

    ui.label(ustYazi(s)).id("ust").rx(0.5, -W / 2 + 10).ry(0.5, -H / 2 + 9).wh(W - 20, 10)
        .labelAnchor(1, 0.5).color(0x8a8a8e);
    ui.label(s.ekran).id("ekran").rx(0.5, -W / 2 + 10).ry(0.5, -H / 2 + 22).wh(W - 20, 14)
        .labelAnchor(1, 0.5).color(0xffffff);

    for (var i = 0; i < TUSLAR.length; i++)
    {
        var b = ui.button(TUSLAR[i]).id("t_" + i);
        var renk = i % 4 === 3 ? 0xe08a1e : (i < 4 ? 0x5a5a5e : 0x333336);

        b.rx(0.5, -W / 2 + 6 + (i % 4) * 30).ry(0.5, -H / 2 + 46 + Math.floor(i / 4) * 25).wh(28, 23);
        b.background(renk);
    }

    var kok = ui.getCurrent();

    for (i = 0; i < KLAVYE.length; i++) kok.keybind(KLAVYE[i][0], "k" + KLAVYE[i][1], KLAVYE[i][1]);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || ""), tus = String(ctx.getHotkey() || "");
    var k = tus !== "" ? tus.substring(1) : TUSLAR[Number(son.substring(2))];

    if (!k) return;

    var ad = String(p.getName()), s = oku(ad);

    bas(s, k);
    yaz(ad, s);
    ctx.get("ekran").label(s.ekran);
    ctx.get("ust").label(ustYazi(s));
}

function ustYazi(s) { return s.sol === null ? "" : kisalt(s.sol) + " " + s.islem; }

// 0.1 + 0.2 = 0.30000000000000004 çıkmasın diye 10 basamağa yuvarlanır
function kisalt(n)
{
    if (!isFinite(n)) return "Hata";

    var t = String(Number(n.toPrecision(10)));

    return t.length > 16 ? n.toExponential(6) : t;
}

function hesapla(a, islem, b)
{
    if (islem === "+") return a + b;
    if (islem === "-") return a - b;
    if (islem === "x") return a * b;
    if (islem === "/") return a / b;

    return b;
}

function bas(s, k)
{
    if (s.ekran === "Hata" && k !== "C") return;

    if (/^[0-9]$/.test(k))
    {
        s.ekran = (s.yeni || s.ekran === "0") ? k : (s.ekran.length < 12 ? s.ekran + k : s.ekran);
        s.yeni = false;
    }
    else if (k === ".")
    {
        if (s.yeni) { s.ekran = "0."; s.yeni = false; }
        else if (s.ekran.indexOf(".") < 0) s.ekran += ".";
    }
    else if (k === "C") { s.ekran = "0"; s.sol = null; s.islem = ""; s.yeni = true; }
    else if (k === "<")
    {
        var kisa = s.yeni ? "" : s.ekran.slice(0, -1);

        s.ekran = kisa === "" || isNaN(Number(kisa)) ? "0" : kisa;       // "-" ya da "5e-" kalmasın
    }
    else if (k === "±") s.ekran = kisalt(-Number(s.ekran));
    else if (k === "%") s.ekran = kisalt(Number(s.ekran) / 100);
    else
    {
        // + - x / = : bekleyen işlemi bitir, sonra yenisini beklet
        if (s.sol !== null && !s.yeni) s.ekran = kisalt(hesapla(s.sol, s.islem, Number(s.ekran)));

        if (k === "=" || s.ekran === "Hata") { s.sol = null; s.islem = ""; }
        else { s.sol = Number(s.ekran); s.islem = k; }

        s.yeni = true;
    }
}
