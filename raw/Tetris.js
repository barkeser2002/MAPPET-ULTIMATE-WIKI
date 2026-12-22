// =====================================================================
//  TETRIS  -  Mappet script oyunu
//  Script adi: tetris   (sonuna .js yazma)
//
//  main(c) -> oyunu acar (trigger / item / komut blogu / tusa bagla)
//
//  Kontroller:  A D / sol sag ok = hareket     S / asagi ok = yavas dus
//               W / yukari ok / X = dondur     Z = ters dondur
//               SPACE = hizli dus (hard drop)  C = parcayi sakla (hold)
//               P = duraklat   R = bastan basla   M = Arcade menusu
//
//  Ozellikler: 7-bag rastgele parca dagitimi, hayalet parca, hold,
//  3 siradaki parca, duvar itme (wall kick), kilit gecikmesi, satir
//  silme animasyonu, kombo + back-to-back bonusu, seviye hizlanmasi.
//
//  Kasmaz: ekran 6 katmana bolunmustur. Her dongude sadece hareket eden
//  parca gonderilir, yerlesen bloklar sadece parca kilitlenince guncellenir.
//
//  Turkce karakterler \u kodlariyla yazildi, dosya kodlamasi fark etmez.
// =====================================================================

var HUB = "arcade";                 // Arcade menu scriptinin adi

// ---------------------------------------------------------------- sabitler
var PW = 300, PH = 272;             // panel boyutu
var CS = 11;                        // hucre boyutu (piksel)
var NC = 10, NR = 22, HID = 2;      // sutun, toplam satir, gizli satir
var BX = 94, BY = 36;               // tahtanin panel icindeki konumu

var LOOP = 2;                       // oyun dongusu: 2 tick (saniyede 10)
var LOCK_LOOPS = 5;                 // yere degdikten sonra kilitlenme gecikmesi

var COL = [0, 0x26c6da, 0xffd740, 0xab47bc, 0x66bb6a, 0xef5350, 0x5c6bc0, 0xffa726];
// 1=I 2=O 3=T 4=S 5=Z 6=J 7=L

var BASE = [
    null,
    [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
    [[1, 1], [1, 1]],
    [[0, 1, 0], [1, 1, 1], [0, 0, 0]],
    [[0, 1, 1], [1, 1, 0], [0, 0, 0]],
    [[1, 1, 0], [0, 1, 1], [0, 0, 0]],
    [[1, 0, 0], [1, 1, 1], [0, 0, 0]],
    [[0, 0, 1], [1, 1, 1], [0, 0, 0]]
];

var LINEPTS = [0, 100, 300, 500, 800];
var KICKS = [[0, 0], [-1, 0], [1, 0], [0, -1], [-2, 0], [2, 0], [0, -2]];

// ---------------------------------------------------------------- yardimcilar
function C(alpha, rgb) { return (alpha << 24) | rgb; }

function pad(n, len) { return ("0000000000" + Math.floor(n)).slice(-(len || 6)); }

function sfx(p, id, vol, pitch)
{
    var pos = p.getPosition();

    p.playSound(id, pos.x, pos.y, pos.z, vol, pitch);
}

function load(name)
{
    var raw = mappet.get("tt.s." + name);

    if (raw === null || raw === undefined) return null;

    try { return JSON.parse(String(raw)); }
    catch (e) { return null; }
}

function save(name, s)
{
    mappet.set("tt.s." + name, JSON.stringify(s));
}

function gnum(key)
{
    var v = mappet.get(key);

    return (v === null || v === undefined) ? 0 : Number(v);
}

function commitHi(p, s)
{
    var st = p.getStates();

    if (s.sc > st.getNumber("tt.hi")) st.setNumber("tt.hi", s.sc);

    s.hi = Math.max(s.hi, s.sc);
}

// ---------------------------------------------------------------- parca sekilleri
function rotCW(m)
{
    var n = m.length, o = [];

    for (var r = 0; r < n; r++)
    {
        o[r] = [];

        for (var c = 0; c < n; c++) o[r][c] = m[n - 1 - c][r];
    }

    return o;
}

// SHAPES[tip][donus] = [[dx, dy], ...]
var SHAPES = [null];
var SIZE = [0];

(function ()
{
    for (var t = 1; t <= 7; t++)
    {
        var m = BASE[t];
        var rots = [];

        SIZE[t] = m.length;

        for (var r = 0; r < 4; r++)
        {
            var cells = [];

            for (var y = 0; y < m.length; y++)
            {
                for (var x = 0; x < m.length; x++)
                {
                    if (m[y][x]) cells.push([x, y]);
                }
            }

            rots.push(cells);
            m = rotCW(m);
        }

        SHAPES[t] = rots;
    }
})();

// ---------------------------------------------------------------- oyun durumu
function emptyBoard()
{
    var out = "";

    for (var i = 0; i < NC * NR; i++) out += "0";

    return out;
}

function refill(s)
{
    while (s.nx.length < 7)
    {
        var bag = [1, 2, 3, 4, 5, 6, 7];

        for (var i = bag.length - 1; i > 0; i--)
        {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = bag[i];

            bag[i] = bag[j];
            bag[j] = tmp;
        }

        s.nx = s.nx.concat(bag);
    }
}

function newGame(hi, phase)
{
    var s = {
        ph: phase, pp: "play",
        sc: 0, lv: 1, ln: 0, hi: hi,
        bd: emptyBoard(),
        pc: null, nx: [], hd: 0, ch: true,
        gc: 0, ld: 0, rs: 0,
        cl: [], ca: 0,
        cmb: 0, b2b: false, fr: 0
    };

    refill(s);

    if (phase !== "menu") spawn(s);

    return s;
}

function dropLoops(lv)
{
    return Math.max(1, Math.round(10 * Math.pow(0.82, lv - 1)));
}

function cellAt(s, x, y)
{
    return s.bd.charAt(y * NC + x);
}

function collide(s, t, rot, x, y)
{
    var cells = SHAPES[t][rot];

    for (var i = 0; i < 4; i++)
    {
        var cx = x + cells[i][0], cy = y + cells[i][1];

        if (cx < 0 || cx >= NC || cy >= NR) return true;
        if (cy >= 0 && cellAt(s, cx, cy) !== "0") return true;
    }

    return false;
}

function spawn(s)
{
    refill(s);

    var t = s.nx.shift();

    refill(s);

    s.pc = { t: t, r: 0, x: Math.floor((NC - SIZE[t]) / 2), y: 0 };
    s.ch = true;
    s.gc = 0;
    s.ld = 0;
    s.rs = 0;

    if (collide(s, t, 0, s.pc.x, s.pc.y))
    {
        s.ph = "over";
        return false;
    }

    return true;
}

function grounded(s)
{
    return collide(s, s.pc.t, s.pc.r, s.pc.x, s.pc.y + 1);
}

// parcayi hareket ettirdikten sonra kilit gecikmesini yenile
function touched(s)
{
    if (grounded(s) && s.rs < 12)
    {
        s.ld = 0;
        s.rs++;
    }
}

function tryMove(s, dx)
{
    var p = s.pc;

    if (collide(s, p.t, p.r, p.x + dx, p.y)) return false;

    p.x += dx;
    touched(s);

    return true;
}

function tryRotate(s, dir)
{
    var p = s.pc;

    if (p.t === 2) return false; // O parcasi donmez

    var nr = (p.r + dir + 4) % 4;

    for (var i = 0; i < KICKS.length; i++)
    {
        var kx = KICKS[i][0], ky = KICKS[i][1];

        if (!collide(s, p.t, nr, p.x + kx, p.y + ky))
        {
            p.r = nr;
            p.x += kx;
            p.y += ky;
            touched(s);

            return true;
        }
    }

    return false;
}

function ghostY(s)
{
    var p = s.pc, y = p.y;

    while (!collide(s, p.t, p.r, p.x, y + 1)) y++;

    return y;
}

function setCell(s, x, y, ch)
{
    var i = y * NC + x;

    s.bd = s.bd.substring(0, i) + ch + s.bd.substring(i + 1);
}

// parcayi tahtaya yerlestir; dolu satir varsa "clear" fazina gec
function lockPiece(s, ev)
{
    var p = s.pc;
    var cells = SHAPES[p.t][p.r];
    var top = NR;

    for (var i = 0; i < 4; i++)
    {
        var cx = p.x + cells[i][0], cy = p.y + cells[i][1];

        if (cy >= 0) setCell(s, cx, cy, String(p.t));
        if (cy < top) top = cy;
    }

    s.pc = null;
    ev.board = true;
    ev.side = true;
    ev.locked = true;

    // gorunur bolgenin tamamen ustunde kilitlendiyse oyun biter
    if (top < HID && false) { s.ph = "over"; return; }

    var full = [];

    for (var y = 0; y < NR; y++)
    {
        if (s.bd.substring(y * NC, y * NC + NC).indexOf("0") < 0) full.push(y);
    }

    if (full.length > 0)
    {
        s.ph = "clear";
        s.cl = full;
        s.ca = 0;
        ev.clear = true;
    }
    else
    {
        s.cmb = 0;

        if (!spawn(s)) ev.over = true;
    }
}

function collapse(s, ev)
{
    var n = s.cl.length;
    var keep = "";

    for (var y = 0; y < NR; y++)
    {
        if (s.cl.indexOf(y) < 0) keep += s.bd.substring(y * NC, y * NC + NC);
    }

    var add = "";

    for (var i = 0; i < n * NC; i++) add += "0";

    s.bd = add + keep;

    // puan
    var pts = LINEPTS[n] * s.lv;

    if (n === 4 && s.b2b) pts = Math.floor(pts * 1.5);

    s.b2b = (n === 4);
    s.cmb++;

    if (s.cmb >= 2) pts += 50 * (s.cmb - 1) * s.lv;

    s.sc += pts;
    s.ln += n;

    var lv = 1 + Math.floor(s.ln / 10);

    if (lv > s.lv) { s.lv = lv; ev.levelUp = true; }

    s.cl = [];
    s.ca = 0;
    s.ph = "play";
    ev.board = true;
    ev.hud = true;
    ev.side = true;
    ev.lines = n;

    if (!spawn(s)) ev.over = true;
}

function hardDrop(s, ev)
{
    var p = s.pc, y = p.y, n = 0;

    while (!collide(s, p.t, p.r, p.x, y + 1)) { y++; n++; }

    p.y = y;
    s.sc += 2 * n;
    ev.hud = true;
    ev.hard = true;

    lockPiece(s, ev);
}

function softDrop(s, ev)
{
    var p = s.pc;

    if (!collide(s, p.t, p.r, p.x, p.y + 1))
    {
        p.y++;
        s.sc += 1;
        s.gc = 0;
        ev.hud = true;

        return true;
    }

    return false;
}

function holdPiece(s, ev)
{
    if (!s.ch || !s.pc) return false;

    var cur = s.pc.t;

    if (s.hd === 0)
    {
        s.hd = cur;
        spawn(s);
    }
    else
    {
        var t = s.hd;

        s.hd = cur;
        s.pc = { t: t, r: 0, x: Math.floor((NC - SIZE[t]) / 2), y: 0 };
        s.gc = 0;
        s.ld = 0;
        s.rs = 0;
    }

    s.ch = false;
    ev.side = true;

    return true;
}

// bir oyun dongusu (her LOOP tick)
function advance(s, ev)
{
    s.fr++;

    if (s.ph === "clear")
    {
        s.ca++;
        ev.flash = true;

        if (s.ca >= 4) collapse(s, ev);

        return;
    }

    if (s.ph !== "play" || !s.pc) return;

    s.gc++;

    if (grounded(s))
    {
        s.ld++;

        if (s.ld >= LOCK_LOOPS) { lockPiece(s, ev); ev.moved = true; }

        return;
    }

    if (s.gc >= dropLoops(s.lv))
    {
        s.gc = 0;
        s.pc.y++;
        s.ld = 0;
        ev.moved = true;
    }
}

// ---------------------------------------------------------------- cizim
function cell(g, x, y, rgb, size, alpha)
{
    var a = alpha === undefined ? 0xff : alpha;

    g.gradient(x, y, size - 1, size - 1, C(a, mix(rgb, 0xffffff, 0.42)), C(a, mix(rgb, 0x000000, 0.18)));
}

function mix(a, b, t)
{
    var ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    var br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;

    return (Math.round(ar + (br - ar) * t) << 16) | (Math.round(ag + (bg - ag) * t) << 8) | Math.round(ab + (bb - ab) * t);
}

// Katman 1 (statik): arka plan, cerceveler
function drawBg(g)
{
    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf8, 0x0a0d14));
    g.gradient(0, 0, PW, 28, C(0xff, 0x1a2433), C(0xf8, 0x0a0d14));

    var stripes = [0x26c6da, 0xffd740, 0xab47bc, 0x66bb6a, 0xef5350];

    for (var i = 0; i < stripes.length; i++) g.rect(0, 28 + i, PW, 1, C(0xff, stripes[i]));

    g.text("T E T R \u0130 S", PW / 2, 10, 0xffffff, 0.5, 0);

    // tahta cercevesi
    var bw = NC * CS, bh = (NR - HID) * CS;

    g.rect(BX - 3, BY - 3, bw + 6, bh + 6, C(0xff, 0x546e7a));
    g.rect(BX - 3, BY - 3, bw + 6, 2, C(0xff, 0xcfd8dc));
    g.gradient(BX, BY, bw, bh, C(0xff, 0x05080f), C(0xff, 0x0b1322));

    for (var x = 1; x < NC; x++) g.rect(BX + x * CS - 1, BY, 1, bh, C(0x12, 0x80d8ff));
    for (var y = 1; y < NR - HID; y++) g.rect(BX, BY + y * CS - 1, bw, 1, C(0x12, 0x80d8ff));

    // sol: HOLD kutusu
    g.text("TUT", 47, 38, 0x80d8ff, 0.5, 0);
    g.rect(12, 50, 70, 54, C(0xff, 0x37474f));
    g.rect(13, 51, 68, 52, C(0xff, 0x0b1019));

    // sag: SIRADAKI kutulari
    g.text("SIRADAK\u0130", 253, 38, 0x80d8ff, 0.5, 0);

    for (var n = 0; n < 3; n++)
    {
        g.rect(219, 50 + n * 46, 70, 42, C(0xff, 0x37474f));
        g.rect(220, 51 + n * 46, 68, 40, C(0xff, 0x0b1019));
    }
}

// Katman 2: yerlesmis bloklar (sadece parca kilitlenince guncellenir)
function drawBoard(g, s)
{
    g.removeAll();

    for (var y = HID; y < NR; y++)
    {
        for (var x = 0; x < NC; x++)
        {
            var ch = cellAt(s, x, y);

            if (ch === "0") continue;

            cell(g, BX + x * CS, BY + (y - HID) * CS, COL[Number(ch)], CS);
        }
    }
}

// Katman 3: aktif parca + hayalet + satir silme flasi (her dongude, kucuk)
function drawDyn(g, s)
{
    g.removeAll();

    if (s.ph === "clear")
    {
        var on = (s.ca % 2 === 0);

        for (var i = 0; i < s.cl.length; i++)
        {
            var ry = s.cl[i] - HID;

            if (ry >= 0) g.rect(BX, BY + ry * CS, NC * CS, CS - 1, C(on ? 0xe0 : 0x70, 0xffffff));
        }

        return;
    }

    if (!s.pc || s.ph === "over") return;

    var p = s.pc;
    var cells = SHAPES[p.t][p.r];
    var gy = ghostY(s);
    var k, cx, cy;

    // hayalet
    if (gy !== p.y)
    {
        for (k = 0; k < 4; k++)
        {
            cx = p.x + cells[k][0];
            cy = gy + cells[k][1] - HID;

            if (cy >= 0) g.rect(BX + cx * CS, BY + cy * CS, CS - 1, CS - 1, C(0x40, COL[p.t]));
        }
    }

    // aktif parca
    for (k = 0; k < 4; k++)
    {
        cx = p.x + cells[k][0];
        cy = p.y + cells[k][1] - HID;

        if (cy >= 0) cell(g, BX + cx * CS, BY + cy * CS, COL[p.t], CS);
    }
}

function preview(g, t, bx, by, bw, bh, size, alpha)
{
    if (t === 0) return;

    var cells = SHAPES[t][0];
    var minx = 9, maxx = 0, miny = 9, maxy = 0;

    for (var i = 0; i < 4; i++)
    {
        minx = Math.min(minx, cells[i][0]); maxx = Math.max(maxx, cells[i][0]);
        miny = Math.min(miny, cells[i][1]); maxy = Math.max(maxy, cells[i][1]);
    }

    var w = (maxx - minx + 1) * size, h = (maxy - miny + 1) * size;
    var ox = bx + Math.floor((bw - w) / 2), oy = by + Math.floor((bh - h) / 2);

    for (var k = 0; k < 4; k++)
    {
        cell(g, ox + (cells[k][0] - minx) * size, oy + (cells[k][1] - miny) * size, COL[t], size, alpha);
    }
}

// Katman 4: tut + siradaki parcalar (sadece parca degisince guncellenir)
function drawSide(g, s)
{
    g.removeAll();

    preview(g, s.hd, 13, 51, 68, 52, 10, s.ch ? 0xff : 0x70);

    for (var n = 0; n < 3; n++) preview(g, s.nx[n] || 0, 220, 51 + n * 46, 68, 40, 8);
}

// Katman 5: skor paneli (sadece degisince guncellenir)
function drawHud(g, s)
{
    g.removeAll();

    var hi = Math.max(s.hi, s.sc);

    g.text("SKOR", 12, 116, 0x80d8ff);
    g.text(pad(s.sc, 7), 12, 127, 0xffe082);
    g.text("SEV\u0130YE", 12, 144, 0x80d8ff);
    g.text(String(s.lv), 12, 155, 0xffffff);
    g.text("SATIR", 12, 172, 0x80d8ff);
    g.text(String(s.ln), 12, 183, 0xffffff);

    if (s.cmb >= 2) g.text("KOMB\u0130 x" + s.cmb, 12, 200, 0xffd740);
    if (s.b2b) g.text("B2B", 12, 212, 0xff7043);

    g.text("REKOR", 219, 192, 0x80d8ff);
    g.text(pad(hi, 7), 219, 203, 0xffe082);

    g.text("\u2190 \u2192 hareket \u2022 \u2191 d\u00f6nd\u00fcr \u2022 \u2193 yava\u015f \u2022 SPACE h\u0131zl\u0131 \u2022 C tut \u2022 P ara \u2022 M men\u00fc", PW / 2, PH - 13, 0x607d8b, 0.5, 0);
}

// Katman 6: ekranlar (menu / duraklat / bitti)
function drawOvl(g, s)
{
    g.removeAll();

    var hi = Math.max(s.hi, s.sc);
    var title = null, color = 0xffffff, lines = [];

    if (s.ph === "menu")
    {
        title = "T E T R \u0130 S"; color = 0x26c6da;
        lines = ["\u2190 \u2192 hareket  \u2191 d\u00f6nd\u00fcr", "\u2193 yava\u015f  SPACE h\u0131zl\u0131 d\u00fc\u015f", "C parca sakla", "", "SPACE ile ba\u015fla", "Rekor: " + pad(hi, 7)];
    }
    else if (s.ph === "pause")
    {
        title = "DURAKLATILDI"; color = 0x80d8ff;
        lines = ["", "SPACE ile devam et"];
    }
    else if (s.ph === "over")
    {
        title = "OYUN B\u0130TT\u0130"; color = 0xff5252;
        lines = ["Skor: " + pad(s.sc, 7), "Rekor: " + pad(hi, 7), (s.sc >= hi && s.sc > 0) ? "Yeni rekor!" : "", "", "SPACE ile tekrar oyna"];
    }

    if (title === null) return;

    var w = 196;
    var h = 30 + lines.length * 12;
    var x = BX + Math.floor((NC * CS - w) / 2);
    var y = BY + Math.floor(((NR - HID) * CS - h) / 2);

    // menu ekraninda genis oldugu icin tahtanin disina tasabilir
    x = Math.floor((PW - w) / 2);

    g.rect(x - 1, y - 1, w + 2, h + 2, C(0x80, color));
    g.rect(x, y, w, h, C(0xf2, 0x04090a));
    g.rect(x, y, w, 2, C(0xff, color));
    g.rect(x, y + h - 2, w, 2, C(0xff, color));
    g.text(title, PW / 2, y + 9, color, 0.5, 0);

    for (var i = 0; i < lines.length; i++)
    {
        g.text(lines[i], PW / 2, y + 26 + i * 12, 0xcfd8dc, 0.5, 0);
    }
}

// ---------------------------------------------------------------- arayuz
function layer(ui, id)
{
    return ui.graphics().id(id).rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);
}

function render(c, p, s)
{
    var name = String(p.getName());
    var ui = mappet.createUI(c, "handler").background();

    // tek oyunculu modda GUI oyunu durdurmasin
    ui.paused(false);

    drawBg(layer(ui, "bg"));
    drawBoard(layer(ui, "board"), s);
    drawDyn(layer(ui, "dyn"), s);
    drawSide(layer(ui, "side"), s);
    drawHud(layer(ui, "hud"), s);
    drawOvl(layer(ui, "ovl"), s);

    var root = ui.getCurrent();

    root.keybind(203, "left", "Sola");
    root.keybind(30, "left", "Sola");
    root.keybind(205, "right", "Saga");
    root.keybind(32, "right", "Saga");
    root.keybind(208, "down", "Yavas dus");
    root.keybind(31, "down", "Yavas dus");
    root.keybind(200, "rot", "Dondur");
    root.keybind(17, "rot", "Dondur");
    root.keybind(45, "rot", "Dondur");
    root.keybind(44, "rotl", "Ters dondur");
    root.keybind(57, "space", "Hizli dus / basla");
    root.keybind(46, "hold", "Parca sakla");
    root.keybind(25, "pause", "Duraklat");
    root.keybind(19, "restart", "Yeniden");
    root.keybind(50, "menu", "Arcade menusu");

    save(name, s);
    p.openUI(ui);
}

// katmanlari duruma gore guncelle; degisen varsa true doner
function refresh(ctx, s, ev, ovl)
{
    var any = false;

    if (ev.board) { drawBoard(ctx.get("board"), s); any = true; }
    if (ev.side) { drawSide(ctx.get("side"), s); any = true; }
    if (ev.hud) { drawHud(ctx.get("hud"), s); any = true; }
    if (ovl) { drawOvl(ctx.get("ovl"), s); any = true; }

    drawDyn(ctx.get("dyn"), s);

    return any || true;
}

// ---------------------------------------------------------------- giris noktasi
function main(c)
{
    var p = c.getSubject();

    if (!p) return;

    var name = String(p.getName());
    var hi = Math.floor(p.getStates().getNumber("tt.hi"));
    var s = load(name);

    if (!s || s.ph === "over" || s.ph === "menu")
    {
        s = newGame(hi, "menu");
    }
    else
    {
        if (s.ph === "play" || s.ph === "clear") s.pp = s.ph;

        s.ph = "pause";
        s.hi = Math.max(s.hi, hi);
    }

    render(c, p, s);
}

// ---------------------------------------------------------------- tus girdisi
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var key = String(ctx.getHotkey());

    if (key.length === 0) return;

    var name = String(p.getName());
    var s = load(name);

    if (!s) return;

    if (key === "menu")
    {
        if (s.ph === "play" || s.ph === "clear") { s.pp = s.ph; s.ph = "pause"; }

        commitHi(p, s);
        save(name, s);
        p.executeScript(HUB);

        return;
    }

    var ev = {};
    var phBefore = s.ph;
    var playing = (s.ph === "play" && s.pc);

    if (key === "left" && playing) tryMove(s, -1);
    else if (key === "right" && playing) tryMove(s, 1);
    else if (key === "rot" && playing) tryRotate(s, 1);
    else if (key === "rotl" && playing) tryRotate(s, -1);
    else if (key === "down" && playing)
    {
        if (!softDrop(s, ev)) { s.ld = LOCK_LOOPS; }
    }
    else if (key === "hold" && playing) holdPiece(s, ev);
    else if (key === "space")
    {
        if (playing) { hardDrop(s, ev); sfx(p, "minecraft:block.anvil.land", 0.4, 1.6); }
        else if (s.ph === "menu") { s = newGame(s.hi, "play"); ev.board = ev.side = ev.hud = true; }
        else if (s.ph === "pause") { s.ph = s.pp === "clear" ? "clear" : "play"; }
        else if (s.ph === "over") { s = newGame(Math.max(s.hi, s.sc), "play"); ev.board = ev.side = ev.hud = true; }
    }
    else if (key === "pause")
    {
        if (s.ph === "play" || s.ph === "clear") { s.pp = s.ph; s.ph = "pause"; }
        else if (s.ph === "pause") s.ph = s.pp === "clear" ? "clear" : "play";
    }
    else if (key === "restart" && s.ph !== "menu")
    {
        commitHi(p, s);
        s = newGame(s.hi, "play");
        ev.board = ev.side = ev.hud = true;
    }

    afterEvents(p, s, ev);

    if (s.ph === "over") commitHi(p, s);

    save(name, s);

    refresh(ctx, s, ev, s.ph !== phBefore || ev.over);

    ensureLoop(c, p, s);
}

// satir silme / seviye / bitis seslerini cal
function afterEvents(p, s, ev)
{
    if (ev.locked && !ev.clear) sfx(p, "minecraft:block.note.hat", 0.6, 0.8);

    if (ev.clear) sfx(p, ev.lines === 4 ? "minecraft:entity.generic.explode" : "minecraft:block.note.pling", 0.7, 1.4);

    if (ev.lines) sfx(p, "minecraft:entity.experience_orb.pickup", 0.8, 0.8 + ev.lines * 0.2);

    if (ev.levelUp) sfx(p, "minecraft:entity.player.levelup", 0.9, 1.0);

    if (ev.over) sfx(p, "minecraft:entity.villager.death", 1.0, 0.9);
}

// ---------------------------------------------------------------- oyun dongusu
function ensureLoop(c, p, s)
{
    if (s.ph !== "play" && s.ph !== "clear") return;

    var name = String(p.getName());
    var now = p.getWorld().getTotalTime();

    // dongu 2 donguden uzun suredir calismiyorsa yeniden baslat
    if (now - gnum("tt.beat." + name) > LOOP * 2)
    {
        c.setValue("ttName", name);
        mappet.set("tt.beat." + name, now);
        c.scheduleScript("tick", LOOP);
    }
}

function tick(c)
{
    var p = c.getSubject();

    if (!p)
    {
        var nm = c.getValue("ttName");

        if (nm) p = c.getServer().getPlayer(nm);
    }

    if (!p) return;

    var name = String(p.getName());
    var s = load(name);

    if (!s) return;

    var ctx = p.getUIContext();
    var dyn = ctx ? ctx.get("dyn") : null;

    // ekran kapandiysa oyunu duraklat ve donguyu durdur
    if (!ctx || ctx.isClosed() || !dyn)
    {
        if (s.ph === "play" || s.ph === "clear")
        {
            s.pp = s.ph;
            s.ph = "pause";
        }

        commitHi(p, s);
        save(name, s);

        return;
    }

    if (s.ph !== "play" && s.ph !== "clear") return;

    try
    {
        var ev = {};
        var phBefore = s.ph;

        mappet.set("tt.beat." + name, p.getWorld().getTotalTime());
        advance(s, ev);

        afterEvents(p, s, ev);

        if (s.ph === "over") commitHi(p, s);

        save(name, s);

        var phChanged = (s.ph !== phBefore) || ev.over;

        // parca hic oynamadiysa ve flas yoksa hicbir sey gonderme
        if (ev.moved || ev.flash || ev.clear || ev.board || ev.side || ev.hud || phChanged)
        {
            refresh(ctx, s, ev, phChanged);
            ctx.sendToPlayer();
        }
    }
    catch (err)
    {
        mappet.getLogger().error("TETRIS hata: " + err);

        return;
    }

    if (s.ph === "play" || s.ph === "clear") c.scheduleScript("tick", LOOP);
}