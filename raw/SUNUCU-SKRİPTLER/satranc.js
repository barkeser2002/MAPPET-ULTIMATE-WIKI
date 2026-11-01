// ==== SABİTLER ====
var CELL = 36;
var CW = 8 * CELL + 20;
var CH = 8 * CELL + 20;
var TOP_H = 28;
var GAP = 4;

var BG       = 0xff111118;
var PANEL    = 0xff1e1e28;
var LINE     = 0xff3a3a4a;
var TEXT     = 0xfff0f0f8;
var TEXT_DIM = 0xff9090a0;
var KARE_A   = 0xfff0d9b5;
var KARE_B   = 0xffb58863;
var SECILI   = 0xff44ff88;
var HAMLE    = 0xff5aa9ff;
var SAH_RENK = 0xffff4444;

// taş renkleri
var TAS_BG_B = 0xffeeeeee;
var TAS_BG_S = 0xff222222;
var TAS_TX_B = 0xff111111;
var TAS_TX_S = 0xffeeeeee;

// taş değerleri AI için
function tasGucPuani(tip)
{
    if (tip === "P") return 10;
    if (tip === "A") return 30;
    if (tip === "F") return 30;
    if (tip === "K") return 50;
    if (tip === "V") return 90;
    if (tip === "S") return 900;
    return 0;
}

function tasEtiket(tas)
{
    if (tas === "") return "";
    var tip = tas.charAt(1);
    if (tip === "P") return "Pi";
    if (tip === "K") return "Ka";
    if (tip === "A") return "At";
    if (tip === "F") return "Fi";
    if (tip === "V") return "Ve";
    if (tip === "S") return "Sh";
    return "";
}

function idx(r, c) { return r * 8 + c; }
function row(i) { return Math.floor(i / 8); }
function col(i) { return i % 8; }

// ==== TAHTA ====
function yeniTahta()
{
    var t = [];
    for (var i = 0; i < 64; i++) t[i] = "";
    t[0]="SK"; t[1]="SA"; t[2]="SF"; t[3]="SV"; t[4]="SS"; t[5]="SF"; t[6]="SA"; t[7]="SK";
    for (var i = 8; i < 16; i++) t[i] = "SP";
    for (var i = 48; i < 56; i++) t[i] = "BP";
    t[56]="BK"; t[57]="BA"; t[58]="BF"; t[59]="BV"; t[60]="BS"; t[61]="BF"; t[62]="BA"; t[63]="BK";
    return t;
}

function tahtaToString(t)
{
    var s = "";
    for (var i = 0; i < 64; i++)
    {
        s += (t[i] === "" ? "." : t[i]);
        if (i < 63) s += ",";
    }
    return s;
}

function stringToTahta(s)
{
    var parts = s.split(",");
    var t = [];
    for (var i = 0; i < 64; i++)
        t[i] = parts[i] === "." ? "" : parts[i];
    return t;
}

// ==== HAMLE KURALLARI ====
function hamleListesi(tahta, pos, enPasant)
{
    var tas = tahta[pos];
    if (tas === "") return [];
    var renk = tas.charAt(0);
    var tip = tas.charAt(1);
    var r = row(pos);
    var c = col(pos);
    var hamleler = [];

    function ekle(nr, nc)
    {
        if (nr < 0 || nr >= 8 || nc < 0 || nc >= 8) return false;
        var hedef = tahta[idx(nr, nc)];
        if (hedef !== "" && hedef.charAt(0) === renk) return false;
        hamleler.push(idx(nr, nc));
        return hedef === "";
    }

    function kaydir(dr, dc)
    {
        var nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8)
        {
            var hedef = tahta[idx(nr, nc)];
            if (hedef !== "")
            {
                if (hedef.charAt(0) !== renk) hamleler.push(idx(nr, nc));
                break;
            }
            hamleler.push(idx(nr, nc));
            nr += dr; nc += dc;
        }
    }

    if (tip === "P")
    {
        var yon = renk === "B" ? -1 : 1;
        var baslangic = renk === "B" ? 6 : 1;
        if (r + yon >= 0 && r + yon < 8 && tahta[idx(r + yon, c)] === "")
        {
            hamleler.push(idx(r + yon, c));
            if (r === baslangic && tahta[idx(r + yon * 2, c)] === "")
                hamleler.push(idx(r + yon * 2, c));
        }
        for (var dc = -1; dc <= 1; dc += 2)
        {
            var nc = c + dc;
            var nr = r + yon;
            if (nc >= 0 && nc < 8 && nr >= 0 && nr < 8)
            {
                var hedef = tahta[idx(nr, nc)];
                if (hedef !== "" && hedef.charAt(0) !== renk)
                    hamleler.push(idx(nr, nc));
                if (enPasant === idx(nr, nc))
                    hamleler.push(idx(nr, nc));
            }
        }
    }
    else if (tip === "K") { kaydir(1,0); kaydir(-1,0); kaydir(0,1); kaydir(0,-1); }
    else if (tip === "A")
    {
        var atH = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
        for (var i = 0; i < atH.length; i++) ekle(r+atH[i][0], c+atH[i][1]);
    }
    else if (tip === "F") { kaydir(1,1); kaydir(1,-1); kaydir(-1,1); kaydir(-1,-1); }
    else if (tip === "V")
    {
        kaydir(1,0); kaydir(-1,0); kaydir(0,1); kaydir(0,-1);
        kaydir(1,1); kaydir(1,-1); kaydir(-1,1); kaydir(-1,-1);
    }
    else if (tip === "S")
    {
        var sahH = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
        for (var i = 0; i < sahH.length; i++) ekle(r+sahH[i][0], c+sahH[i][1]);
    }

    return hamleler;
}

function sahTehdit(tahta, renk)
{
    var sahPos = -1;
    for (var i = 0; i < 64; i++)
        if (tahta[i] === renk + "S") { sahPos = i; break; }
    if (sahPos === -1) return false;
    var diger = renk === "B" ? "S" : "B";
    for (var i = 0; i < 64; i++)
    {
        if (tahta[i] === "" || tahta[i].charAt(0) !== diger) continue;
        var h = hamleListesi(tahta, i, -1);
        for (var j = 0; j < h.length; j++)
            if (h[j] === sahPos) return true;
    }
    return false;
}

function gecerliHamleler(tahta, pos, enPasant)
{
    var tas = tahta[pos];
    var renk = tas.charAt(0);
    var hamleler = hamleListesi(tahta, pos, enPasant);
    var gecerli = [];
    for (var i = 0; i < hamleler.length; i++)
    {
        var hedef = hamleler[i];
        var kopya = tahta.slice(0);
        kopya[hedef] = kopya[pos];
        kopya[pos] = "";
        if (!sahTehdit(kopya, renk)) gecerli.push(hedef);
    }
    return gecerli;
}

function sahMatMi(tahta, renk, enPasant)
{
    for (var i = 0; i < 64; i++)
    {
        if (tahta[i] === "" || tahta[i].charAt(0) !== renk) continue;
        if (gecerliHamleler(tahta, i, enPasant).length > 0) return false;
    }
    return true;
}

// ==== AI ====
function tahtaPuani(tahta)
{
    var puan = 0;
    for (var i = 0; i < 64; i++)
    {
        if (tahta[i] === "") continue;
        var renk = tahta[i].charAt(0);
        var tip = tahta[i].charAt(1);
        var guc = tasGucPuani(tip);
        // merkez bonusu
        var r = row(i), c = col(i);
        var merkez = (3 - Math.abs(r - 3.5)) + (3 - Math.abs(c - 3.5));
        guc += merkez;
        if (renk === "S") puan += guc;
        else puan -= guc;
    }
    return puan;
}

function hamleYap(tahta, den, e)
{
    var kopya = tahta.slice(0);
    kopya[e] = kopya[den];
    kopya[den] = "";
    // piyon terfisi
    if (kopya[e] === "BP" && row(e) === 0) kopya[e] = "BV";
    if (kopya[e] === "SP" && row(e) === 7) kopya[e] = "SV";
    return kopya;
}

function aiHamle(tahta, enPasant)
{
    var enIyi = null;
    var enIyiPuan = -99999;

    for (var i = 0; i < 64; i++)
    {
        if (tahta[i] === "" || tahta[i].charAt(0) !== "S") continue;
        var hamleler = gecerliHamleler(tahta, i, enPasant);
        for (var j = 0; j < hamleler.length; j++)
        {
            var yeniTahta = hamleYap(tahta, i, hamleler[j]);
            var puan = tahtaPuani(yeniTahta);

            // rakip en iyi cevabına bak (2. seviye)
            var rakipEnKotu = 99999;
            for (var k = 0; k < 64; k++)
            {
                if (yeniTahta[k] === "" || yeniTahta[k].charAt(0) !== "B") continue;
                var rakipH = gecerliHamleler(yeniTahta, k, -1);
                for (var l = 0; l < rakipH.length; l++)
                {
                    var rakipTahta = hamleYap(yeniTahta, k, rakipH[l]);
                    var rakipPuan = tahtaPuani(rakipTahta);
                    if (rakipPuan < rakipEnKotu) rakipEnKotu = rakipPuan;
                }
            }
            if (rakipEnKotu !== 99999) puan = rakipEnKotu;

            if (puan > enIyiPuan)
            {
                enIyiPuan = puan;
                enIyi = { den: i, e: hamleler[j] };
            }
        }
    }
    return enIyi;
}

// ==== ÇİZİM ====
function tahtaCiz(uiContext, tahta, secili, hamleler, sahRenk)
{
    var gfx = uiContext.get("board");
    gfx.removeAll();
    gfx.rect(0, 0, CW, CH, BG);
    var ox = 10, oy = 10;

    for (var r = 0; r < 8; r++)
    {
        for (var c = 0; c < 8; c++)
        {
            var x = ox + c * CELL;
            var y = oy + r * CELL;
            var i = idx(r, c);
            var kareRenk = (r + c) % 2 === 0 ? KARE_A : KARE_B;
            if (i === secili) kareRenk = SECILI;
            var hamleVar = false;
            for (var h = 0; h < hamleler.length; h++)
                if (hamleler[h] === i) { hamleVar = true; break; }
            if (hamleVar) kareRenk = HAMLE;
            if (tahta[i] !== "" && tahta[i].charAt(1) === "S" && tahta[i].charAt(0) === sahRenk)
                kareRenk = SAH_RENK;

            gfx.rect(x, y, CELL, CELL, kareRenk);

            if (tahta[i] !== "")
            {
                var tas = tahta[i];
                var bgRenk = tas.charAt(0) === "B" ? TAS_BG_B : TAS_BG_S;
                var txRenk = tas.charAt(0) === "B" ? TAS_TX_B : TAS_TX_S;
                var etiket = tasEtiket(tas);
                // taş kutusu
                gfx.rect(x + 4, y + 4, CELL - 8, CELL - 8, bgRenk);
                // taş yazısı
                gfx.text(etiket, x + CELL / 2, y + 10, txRenk, 0.5, 0.0);
            }

            if (c === 0) gfx.text("" + (8 - r), x + 2, y + 2, TEXT_DIM, 0.0, 0.0);
            if (r === 7) gfx.text(String.fromCharCode(65 + c), x + CELL - 8, y + CELL - 10, TEXT_DIM, 0.0, 0.0);
        }
    }
}

function statusCiz(uiContext, sira, durum)
{
    var bar = uiContext.get("statusBar");
    bar.removeAll();
    bar.rect(0, 0, CW, TOP_H, PANEL);
    bar.rect(0, TOP_H - 1, CW, 1, LINE);
    bar.text("E-Chess", 8, 8, TEXT, 0.0, 0.0);

    if (durum === "mat")
    {
        var kazanan = sira === "B" ? "Siyah (AI)" : "Beyaz";
        bar.text(kazanan + " kazandi! SAH MAT!", CW / 2, 8, 0xff44ff88, 0.5, 0.0);
    }
    else if (durum === "pat")
    {
        bar.text("PAT! Beraberlik!", CW / 2, 8, 0xffffcc00, 0.5, 0.0);
    }
    else if (durum === "ai")
    {
        bar.text("AI dusunuyor...", CW / 2, 8, TEXT_DIM, 0.5, 0.0);
    }
    else
    {
        bar.text("Senin siran (Beyaz)", CW / 2, 8, 0xffffffff, 0.5, 0.0);
    }
}

// ==== MAIN ====
function main(c)
{
    var states = c.getSubject().getStates();
    var tahta = yeniTahta();
    states.setString("tahta", tahtaToString(tahta));
    states.setString("sira", "B");
    states.setString("secili", "-1");
    states.setString("enPasant", "-1");
    states.setString("durum", "oyun");

    var ui = mappet.createUI(c, "handler").background().notClosable();

    var statusBar = ui.graphics().id("statusBar");
    statusBar.rx(0.5, -CW/2).ry(0.5, -CH/2 - GAP - TOP_H).wh(CW, TOP_H);

    var board = ui.graphics().id("board");
    board.rxy(0.5, 0.5).wh(CW, CH).anchor(0.5);

    var click = ui.click().id("click");
    click.rxy(0.5, 0.5).wh(CW, CH).anchor(0.5).updateDelay(0);

    var btnY = CH / 2 + GAP + 4;
    ui.button("Yeni Oyun").id("yeni").rx(0.5, -CW/2+4).ry(0.5, btnY).wh(80, 20);
    ui.icon("close").id("kapat").rx(0.5, CW/2-26).ry(0.5, btnY).wh(20, 20).tooltip("Kapat", 1);

    statusBar.rect(0, 0, CW, TOP_H, PANEL);
    statusBar.rect(0, TOP_H-1, CW, 1, LINE);
    statusBar.text("E-Chess", 8, 8, TEXT, 0.0, 0.0);
    statusBar.text("Senin siran (Beyaz)", CW/2, 8, 0xffffffff, 0.5, 0.0);

    board.rect(0, 0, CW, CH, BG);
    var ox = 10, oy = 10;
    for (var r = 0; r < 8; r++)
    {
        for (var c2 = 0; c2 < 8; c2++)
        {
            var x = ox + c2 * CELL;
            var y = oy + r * CELL;
            var i = idx(r, c2);
            var kareRenk = (r + c2) % 2 === 0 ? KARE_A : KARE_B;
            board.rect(x, y, CELL, CELL, kareRenk);
            var tas = tahta[i];
            if (tas !== "")
            {
                var bgRenk = tas.charAt(0) === "B" ? TAS_BG_B : TAS_BG_S;
                var txRenk = tas.charAt(0) === "B" ? TAS_TX_B : TAS_TX_S;
                board.rect(x+4, y+4, CELL-8, CELL-8, bgRenk);
                board.text(tasEtiket(tas), x+CELL/2, y+10, txRenk, 0.5, 0.0);
            }
            if (c2 === 0) board.text("" + (8-r), x+2, y+2, TEXT_DIM, 0.0, 0.0);
            if (r === 7) board.text(String.fromCharCode(65+c2), x+CELL-8, y+CELL-10, TEXT_DIM, 0.0, 0.0);
        }
    }

    c.getSubject().openUI(ui);
}

// ==== HANDLER ====
function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    if (!uiContext || uiContext.isClosed()) return;

    var last = uiContext.getLast();
    var states = c.getSubject().getStates();

    if (last === "kapat") { c.getSubject().closeUI(); return; }

    if (last === "yeni")
    {
        var tahta = yeniTahta();
        states.setString("tahta", tahtaToString(tahta));
        states.setString("sira", "B");
        states.setString("secili", "-1");
        states.setString("enPasant", "-1");
        states.setString("durum", "oyun");
        tahtaCiz(uiContext, tahta, -1, [], "");
        statusCiz(uiContext, "B", "oyun");
        return;
    }

    if (last === "click")
    {
        var durum = states.getString("durum");
        if (durum !== "oyun") return;

        var data = uiContext.getData();
        var list = data.getList("click");
        var mx = Math.floor(list.getFloat(0));
        var my = Math.floor(list.getFloat(1));

        var c2 = Math.floor((mx - 10) / CELL);
        var r = Math.floor((my - 10) / CELL);
        if (c2 < 0 || c2 >= 8 || r < 0 || r >= 8) return;

        var tikPos = idx(r, c2);
        var tahta = stringToTahta(states.getString("tahta"));
        var sira = states.getString("sira");
        var secili = parseInt(states.getString("secili"));
        var enPasant = parseInt(states.getString("enPasant"));

        if (sira !== "B") return; // sadece beyaz oynayabilir

        if (secili === -1)
        {
            if (tahta[tikPos] !== "" && tahta[tikPos].charAt(0) === "B")
            {
                states.setString("secili", "" + tikPos);
                var hamleler = gecerliHamleler(tahta, tikPos, enPasant);
                var sahRenk = sahTehdit(tahta, "B") ? "B" : "";
                tahtaCiz(uiContext, tahta, tikPos, hamleler, sahRenk);
            }
        }
        else
        {
            var hamleler = gecerliHamleler(tahta, secili, enPasant);
            var hamleGecerli = false;
            for (var h = 0; h < hamleler.length; h++)
                if (hamleler[h] === tikPos) { hamleGecerli = true; break; }

            if (hamleGecerli)
            {
                var tas = tahta[secili];
                var yeniEnPasant = -1;

                if (tas.charAt(1) === "P" && tikPos === enPasant)
                {
                    var yon = 1;
                    tahta[idx(row(tikPos) + yon, col(tikPos))] = "";
                }
                if (tas.charAt(1) === "P" && Math.abs(row(secili) - row(tikPos)) === 2)
                {
                    yeniEnPasant = idx(row(tikPos) + 1, col(tikPos));
                }

                tahta[tikPos] = tas;
                tahta[secili] = "";
                if (tas === "BP" && row(tikPos) === 0) tahta[tikPos] = "BV";

                states.setString("enPasant", "" + yeniEnPasant);
                states.setString("tahta", tahtaToString(tahta));
                states.setString("secili", "-1");

                // AI hamlesi
                statusCiz(uiContext, "S", "ai");
                tahtaCiz(uiContext, tahta, -1, [], "");

                var aiH = aiHamle(tahta, yeniEnPasant);
                if (aiH !== null)
                {
                    tahta = hamleYap(tahta, aiH.den, aiH.e);
                    states.setString("tahta", tahtaToString(tahta));
                }

                var sahRenk = sahTehdit(tahta, "B") ? "B" : "";
                var matMi = sahMatMi(tahta, "B", -1);

                if (matMi)
                {
                    if (sahTehdit(tahta, "B"))
                    {
                        states.setString("durum", "mat");
                        tahtaCiz(uiContext, tahta, -1, [], "B");
                        statusCiz(uiContext, "B", "mat");
                    }
                    else
                    {
                        states.setString("durum", "pat");
                        tahtaCiz(uiContext, tahta, -1, [], "");
                        statusCiz(uiContext, "B", "pat");
                    }
                    return;
                }

                tahtaCiz(uiContext, tahta, -1, [], sahRenk);
                statusCiz(uiContext, "B", "oyun");
            }
            else
            {
                if (tahta[tikPos] !== "" && tahta[tikPos].charAt(0) === "B")
                {
                    states.setString("secili", "" + tikPos);
                    var hamleler = gecerliHamleler(tahta, tikPos, enPasant);
                    var sahRenk = sahTehdit(tahta, "B") ? "B" : "";
                    tahtaCiz(uiContext, tahta, tikPos, hamleler, sahRenk);
                }
                else
                {
                    states.setString("secili", "-1");
                    var sahRenk = sahTehdit(tahta, "B") ? "B" : "";
                    tahtaCiz(uiContext, tahta, -1, [], sahRenk);
                }
            }
        }
    }
}