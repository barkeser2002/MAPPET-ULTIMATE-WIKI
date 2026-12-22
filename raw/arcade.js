// =====================================================================
//  ARCADE  -  Tek scriptte 5 oyun:  Breakout, Tetris, 2048, Satranc
//  Script adi: arcade   (Mappet panelinde sonuna .js yazma)
//
//  main(c)       -> Arcade menusunu acar   (trigger / item / komut / tus)
//  Ek giris noktalari (istersen dogrudan baslat):
//     breakout(c)  tetris(c)  oyun2048(c)  satranc(c)
//
//  Her oyunda  M = Arcade menusu,  ESC = kapat.
//  Oyunlar kapatilinca duraklar, tekrar acinca kaldigin yerden devam eder.
//
//  Turkce karakterler \u kodlariyla yazildi, dosya kodlamasi fark etmez.
//  Script Nashorn (ES5) uyumludur: let / const / => / `` kullanilmaz.
// =====================================================================

// ---------------------------------------------------------------- ortak yardimcilar
function C(a, rgb) { return (a << 24) | (rgb & 0xffffff); }

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

function pad(n, len) { return ("0000000000" + Math.floor(n)).slice(-(len || 6)); }

function mix(a, b, t)
{
    var ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    var br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;

    return (Math.round(ar + (br - ar) * t) << 16) | (Math.round(ag + (bg - ag) * t) << 8) | Math.round(ab + (bb - ab) * t);
}

// Tum cizim cagrilari tam sayiya yuvarlanir (Java int parametreleri icin guvenli)
function R(g, x, y, w, h, col)
{
    var iw = Math.round(w), ih = Math.round(h);

    if (iw <= 0 || ih <= 0) return;

    g.rect(Math.round(x), Math.round(y), iw, ih, col);
}

function GR(g, x, y, w, h, c1, c2, horiz)
{
    var iw = Math.round(w), ih = Math.round(h);

    if (iw <= 0 || ih <= 0) return;

    if (horiz) g.gradient(Math.round(x), Math.round(y), iw, ih, c1, c2, true);
    else g.gradient(Math.round(x), Math.round(y), iw, ih, c1, c2);
}

function TX(g, str, x, y, col, ax, ay)
{
    if (ax === undefined) g.text(String(str), Math.round(x), Math.round(y), col);
    else g.text(String(str), Math.round(x), Math.round(y), col, ax, ay);
}

function layer(ui, id, w, h)
{
    return ui.graphics().id(id).rxy(0.5, 0.5).wh(w, h).anchor(0.5);
}

function jget(key)
{
    var raw = mappet.get(key);

    if (raw === null || raw === undefined) return null;

    try { return JSON.parse(String(raw)); }
    catch (e) { return null; }
}

function jset(key, obj) { mappet.set(key, JSON.stringify(obj)); }

function nm(p) { return String(p.getName()); }

function sfx(p, id, vol, pitch)
{
    var pos = p.getPosition();

    p.playSound(id, pos.x, pos.y, pos.z, vol, pitch);
}

function hiGet(p, key) { return Math.floor(p.getStates().getNumber(key)); }

function hiCommit(p, key, score)
{
    var st = p.getStates();

    if (score > st.getNumber(key)) st.setNumber(key, score);
}

function worldTime(p) { return Number(p.getWorld().getTotalTime()); }

// Ortak ust serit (baslik + renkli cizgiler)
function drawFrame(g, w, h, title, stripes, headH)
{
    var hh = headH || 28;

    g.shadow(4, 4, w - 8, h - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    R(g, 0, 0, w, h, C(0xf8, 0x0a0d14));
    GR(g, 0, 0, w, hh, C(0xff, 0x1d2838), C(0xf8, 0x0a0d14));

    for (var i = 0; i < stripes.length; i++) R(g, 0, hh + i, w, 1, C(0xff, stripes[i]));

    if (title) TX(g, title, Math.floor(w / 2), 10, 0xffffff, 0.5, 0);
}

// Kutu: cerceveli, ustte renkli seritli bilgi penceresi
function drawBox(g, x, y, w, h, color, alpha)
{
    R(g, x - 1, y - 1, w + 2, h + 2, C(0x80, color));
    R(g, x, y, w, h, C(alpha === undefined ? 0xf2 : alpha, 0x04090a));
    R(g, x, y, w, 2, C(0xff, color));
    R(g, x, y + h - 2, w, 2, C(0xff, color));
}

// ---------------------------------------------------------------- oyun dongusu yoneticisi
// Her oyuncu icin tek bir "token"li dongu calisir. Duraklat/devam hizli yapilsa bile
// dongu asla donmaz ve asla cift calismaz.
var Loop = {
    ensure: function (c, p, game, period)
    {
        var name = nm(p);
        var now = worldTime(p);
        var L = jget("arc.loop." + name) || { tok: 0, g: "", t: -9999 };

        if (L.g === game && now - L.t <= period * 4 + 10) return;

        L.tok = (L.tok || 0) + 1;
        L.g = game;
        L.t = now;
        jset("arc.loop." + name, L);

        c.setValue("arcName", name);
        c.setValue("arcGame", game);
        c.setValue("arcTok", String(L.tok));
        c.scheduleScript("tick", period);
    }
};

// ---------------------------------------------------------------- piksel satranc taslari
// 12x12 siluet + otomatik cerceve / isik / golge (Sprites.draw ile 14x14 piksel)
var Sprites = (function ()
{
    var BM = {
        1: ["....XXXX....", "...XXXXXX...", "...XXXXXX...", "....XXXX....", "....XXXX....", ".....XX.....",
            "....XXXX....", "...XXXXXX...", "...XXXXXX...", "..XXXXXXXX..", "..XXXXXXXX..", ".XXXXXXXXXX."],
        2: ["....XX......", "...XXXX.....", "..XXXXXX....", ".XXdXXXXX...", "XXXXXXXXXX..", "XXXXXXXXXXX.",
            ".XXXXXXXXXX.", "...XXXXXXXX.", "...XXXXXXXX.", "..XXXXXXXX..", ".XXXXXXXXXX.", "XXXXXXXXXXXX"],
        3: [".....XX.....", "....XXXX....", "...XXXXdX...", "...XXXdXX...", "...XXdXXX...", "....XXXX....",
            ".....XX.....", "....XXXX....", "...XXXXXX...", "..XXXXXXXX..", ".XXXXXXXXXX.", "XXXXXXXXXXXX"],
        4: ["XX.XX..XX.XX", "XXXXXXXXXXXX", ".XXXXXXXXXX.", "...XXXXXX...", "...XXXXXX...", "...XXXXXX...",
            "...XXXXXX...", "...XXXXXX...", "..XXXXXXXX..", ".XXXXXXXXXX.", ".XXXXXXXXXX.", "XXXXXXXXXXXX"],
        5: ["X..X.XX.X..X", "XX.XXXXXX.XX", ".XXXXXXXXXX.", "..XXXddXXX..", "...XXXXXX...", "...XXXXXX...",
            "....XXXX....", "....XXXX....", "...XXXXXX...", "..XXXXXXXX..", ".XXXXXXXXXX.", "XXXXXXXXXXXX"],
        6: [".....XX.....", "...XXXXXX...", ".....XX.....", "..XXXXXXXX..", ".XXXXXXXXXX.", ".XXXXddXXXX.",
            "..XXXXXXXX..", "...XXXXXX...", "....XXXX....", "..XXXXXXXX..", ".XXXXXXXXXX.", "XXXXXXXXXXXX"]
    };

    // ton: 0 bos, 1 cerceve, 2 govde, 3 isik, 4 golge, 5 detay
    var PAL_W = [0, C(0xff, 0x2b1d12), C(0xff, 0xf4ead2), C(0xff, 0xffffff), C(0xff, 0xb9a784), C(0xff, 0x6b5238)];
    var PAL_B = [0, C(0xff, 0x050507), C(0xff, 0x3d3d4a), C(0xff, 0x7a7a96), C(0xff, 0x1d1d26), C(0xff, 0xb4b4cc)];

    var cache = {};

    function build(t)
    {
        var bm = BM[t], fill = [], det = [], grid = [], r, c;

        for (r = 0; r < 14; r++)
        {
            fill[r] = []; det[r] = []; grid[r] = [];

            for (c = 0; c < 14; c++) { fill[r][c] = false; det[r][c] = false; grid[r][c] = 0; }
        }

        for (r = 0; r < 12; r++)
        {
            for (c = 0; c < 12; c++)
            {
                var ch = bm[r].charAt(c);

                if (ch !== ".") { fill[r + 1][c + 1] = true; det[r + 1][c + 1] = (ch === "d"); }
            }
        }

        function f(rr, cc) { return rr >= 0 && rr < 14 && cc >= 0 && cc < 14 && fill[rr][cc]; }

        for (r = 0; r < 14; r++)
        {
            for (c = 0; c < 14; c++)
            {
                if (fill[r][c])
                {
                    if (det[r][c]) grid[r][c] = 5;
                    else if (!f(r, c - 1) || !f(r - 1, c)) grid[r][c] = 3;
                    else if (!f(r, c + 1) || !f(r + 1, c)) grid[r][c] = 4;
                    else grid[r][c] = 2;
                }
                else if (f(r - 1, c - 1) || f(r - 1, c) || f(r - 1, c + 1) || f(r, c - 1) || f(r, c + 1) || f(r + 1, c - 1) || f(r + 1, c) || f(r + 1, c + 1))
                {
                    grid[r][c] = 1;
                }
            }
        }

        return grid;
    }

    return {
        // pc: +1..+6 beyaz, -1..-6 siyah. S = piksel buyutme (2 -> 28x28)
        draw: function (g, pc, x, y, S)
        {
            var t = Math.abs(pc);

            if (!cache[t]) cache[t] = build(t);

            var grid = cache[t], pal = pc > 0 ? PAL_W : PAL_B;

            for (var r = 0; r < 14; r++)
            {
                var row = grid[r], c = 0;

                while (c < 14)
                {
                    var tone = row[c];

                    if (tone === 0) { c++; continue; }

                    var e = c + 1;

                    while (e < 14 && row[e] === tone) e++;

                    R(g, x + c * S, y + r * S, (e - c) * S, S, pal[tone]);
                    c = e;
                }
            }
        }
    };
})();

// =====================================================================
//  ARCADE MENUSU
// =====================================================================
var Hub = (function ()
{
    var GAMES = [
        { id: "br", key: "g1", name: "BREAKOUT", hi: "br.hi", label: "REKOR", color: 0xff7043, desc: "Tu\u011flalar\u0131 k\u0131r" },
        { id: "tt", key: "g2", name: "TETR\u0130S", hi: "tt.hi", label: "REKOR", color: 0x26c6da, desc: "Sat\u0131rlar\u0131 temizle" },
        { id: "g48", key: "g3", name: "2048", hi: "g48.hi", label: "REKOR", color: 0xedc22e, desc: "Say\u0131lar\u0131 birle\u015ftir" },
        { id: "ch", key: "g4", name: "SATRAN\u00c7", hi: "ch.win", label: "GAL\u0130B\u0130YET", color: 0xab47bc, desc: "Bilgisayara kar\u015f\u0131" }
    ];

    var PW = 464, PH = 236;
    var CW = 104, CH = 150, CY = 56, CG = 8, CX0 = 12;

    function cardX(i) { return CX0 + i * (CW + CG); }

    function previewBreakout(g, x, y)
    {
        var cols = [0xff5252, 0xffd740, 0x66bb6a, 0x42a5f5];

        for (var r = 0; r < 4; r++)
        {
            for (var c = 0; c < 6; c++)
            {
                if (r === 2 && c === 3) continue;

                GR(g, x + c * 15, y + r * 6, 14, 5, C(0xff, mix(cols[r], 0xffffff, 0.4)), C(0xff, cols[r]));
            }
        }

        R(g, x + 36, y + 38, 3, 3, C(0xff, 0xffffff));
        GR(g, x + 26, y + 52, 38, 4, C(0xff, 0xe1f5fe), C(0xff, 0x0288d1));
    }

    function previewTetris(g, x, y)
    {
        var cells = [
            [0, 4, 0xef5350], [1, 4, 0xef5350], [1, 3, 0xef5350], [2, 3, 0xef5350],
            [3, 4, 0x66bb6a], [4, 4, 0x66bb6a], [4, 3, 0x66bb6a], [5, 4, 0xffd740],
            [5, 3, 0xffd740], [6, 4, 0x5c6bc0], [7, 4, 0x5c6bc0], [8, 4, 0x5c6bc0],
            [2, 4, 0xab47bc], [6, 3, 0x26c6da], [7, 3, 0x26c6da], [8, 3, 0x26c6da],
            [4, 0, 0xffa726], [4, 1, 0xffa726], [4, 2, 0xffa726], [5, 2, 0xffa726]
        ];

        for (var i = 0; i < cells.length; i++)
        {
            var cx = x + cells[i][0] * 10, cy = y + cells[i][1] * 10 + 8;

            GR(g, cx, cy, 9, 9, C(0xff, mix(cells[i][2], 0xffffff, 0.4)), C(0xff, mix(cells[i][2], 0x000000, 0.15)));
        }
    }

    function preview2048(g, x, y)
    {
        var t = [[2, 0xeee4da, 0x776e65], [4, 0xede0c8, 0x776e65], [16, 0xf59563, 0xffffff], [128, 0xedcf72, 0xffffff]];

        for (var i = 0; i < 4; i++)
        {
            var tx = x + (i % 2) * 36 + 10, ty = y + Math.floor(i / 2) * 28 + 2;

            GR(g, tx, ty, 32, 24, C(0xff, mix(t[i][1], 0xffffff, 0.2)), C(0xff, mix(t[i][1], 0x000000, 0.1)));
            TX(g, t[i][0], tx + 16, ty + 8, t[i][2], 0.5, 0);
        }
    }

    function previewChess(g, x, y)
    {
        for (var r = 0; r < 4; r++)
        {
            for (var c = 0; c < 6; c++) R(g, x + 7 + c * 15, y + 4 + r * 15, 15, 15, C(0xff, (r + c) % 2 === 0 ? 0xeadfc8 : 0xa67c52));
        }

        Sprites.draw(g, 2, x + 12, y + 10, 2);
        Sprites.draw(g, -5, x + 56, y + 20, 2);
    }

    function drawBg(g, p)
    {
        drawFrame(g, PW, PH, null, [0xff7043, 0xffd740, 0x66bb6a, 0x26c6da, 0xab47bc], 44);

        TX(g, "A R C A D E", PW / 2, 12, 0xffffff, 0.5, 0);
        TX(g, "Bir oyun se\u00e7 \u2022 1 2 3 4 tu\u015flar\u0131 veya butonlar", PW / 2, 28, 0x78909c, 0.5, 0);

        var st = p.getStates();

        for (var n = 0; n < GAMES.length; n++)
        {
            var gm = GAMES[n];
            var x = cardX(n);

            R(g, x - 1, CY - 1, CW + 2, CH + 2, C(0xb0, gm.color));
            R(g, x, CY, CW, CH, C(0xff, 0x0d121b));
            GR(g, x, CY, CW, 70, C(0x40, gm.color), C(0x00, gm.color));
            R(g, x, CY, CW, 3, C(0xff, gm.color));

            if (n === 0) previewBreakout(g, x + 7, CY + 12);
            else if (n === 1) previewTetris(g, x + 7, CY + 6);
            else if (n === 2) preview2048(g, x + 8, CY + 10);
            else previewChess(g, x + 0, CY + 8);

            TX(g, gm.name, x + CW / 2, CY + 80, gm.color, 0.5, 0);
            TX(g, gm.desc, x + CW / 2, CY + 93, 0x90a4ae, 0.5, 0);
            TX(g, gm.label, x + CW / 2, CY + 106, 0x607d8b, 0.5, 0);
            TX(g, gm.id === "ch" ? String(Math.floor(st.getNumber(gm.hi))) : pad(st.getNumber(gm.hi)), x + CW / 2, CY + 116, 0xffe082, 0.5, 0);
        }

        TX(g, "ESC = kapat", PW / 2, PH - 12, 0x455a64, 0.5, 0);
    }

    function open(c, p)
    {
        var ui = mappet.createUI(c, "handler").background();

        ui.paused(false);

        drawBg(layer(ui, "bg", PW, PH), p);

        for (var i = 0; i < GAMES.length; i++)
        {
            var btn = ui.button("\u00a7lOYNA").id(GAMES[i].key);

            btn.tooltip(GAMES[i].name + " oyununu ba\u015flat");
            btn.rx(0.5, cardX(i) + 8 - PW / 2).ry(0.5, CY + 130 - PH / 2).wh(CW - 16, 16);
        }

        var root = ui.getCurrent();

        root.keybind(2, "g1", "Breakout");
        root.keybind(3, "g2", "Tetris");
        root.keybind(4, "g3", "2048");
        root.keybind(5, "g4", "Satran\u00e7");

        p.openUI(ui);
    }

    function input(c, p, ctx, key, last)
    {
        var id = key.length > 0 ? key : last;

        for (var i = 0; i < GAMES.length; i++)
        {
            if (GAMES[i].key === id)
            {
                openGame(c, p, GAMES[i].id);

                return;
            }
        }
    }

    return { open: open, input: input, period: 0 };
})();

// =====================================================================
//  BREAKOUT
// =====================================================================
var Breakout = (function ()
{
    var PW = 340, PH = 262;
    var FW = 308, FH = 196;
    var FX = 16, FY = 40;

    var COLS = 10, ROWS = 7;
    var BW = 28, BH = 8, GAP = 2;
    var BX0 = 4, BY0 = 24;

    var PADW = 44, PADW_WIDE = 70, PADH = 5, PADY = FH - 18;
    var BALL = 4;

    var MAXV = 5.8, IMPULSE = 2.6, FRICTION = 0.9;

    var ROWC = [0xff5252, 0xff9800, 0xffd740, 0x9ccc65, 0x26c6da, 0x5c6bc0, 0xab47bc];
    var ROWPTS = [7, 6, 5, 4, 3, 2, 1];
    var PU_COL = { G: 0x29b6f6, Y: 0x66bb6a, C: 0xef5350 };

    function load(name) { return jget("br.s." + name); }
    function save(name, s) { jset("br.s." + name, s); }

    function commitHi(p, s)
    {
        hiCommit(p, "br.hi", s.sc);
        s.hi = Math.max(s.hi, s.sc);
    }

    function pw(s) { return s.we > 0 ? PADW_WIDE : PADW; }
    function spd(s) { return s.sp * (s.se > 0 ? 0.78 : 1); }

    // '0' bos, '1' normal, '2' zirhli (2 vurus)
    function layout(lv)
    {
        var m = (lv - 1) % 8;
        var arm = Math.min(3, Math.floor((lv - 1) / 2));
        var out = "";

        for (var r = 0; r < ROWS; r++)
        {
            for (var c = 0; c < COLS; c++)
            {
                var on = true;

                if (m === 1) on = ((c + r) % 2 === 0) || r < 2;
                else if (m === 2) on = (c >= 4 - r && c <= 5 + r);
                else if (m === 3) on = (c % 3 !== 2);
                else if (m === 4) on = (Math.abs(c - 4.5) + Math.abs(r - 3) <= 5);
                else if (m === 5) on = (r % 2 === 0);
                else if (m === 6) on = (r === 0 || r === ROWS - 1 || c === 0 || c === COLS - 1 || r === 3);
                else if (m === 7) on = ((c + (r % 2) * 2) % 4 !== 3);

                out += on ? (r < arm ? "2" : "1") : "0";
            }
        }

        return out;
    }

    function baseSpeed(lv) { return Math.min(5.2, 2.8 + 0.28 * (lv - 1)); }

    function newGame(hi, lv, sc, li, phase)
    {
        var s = {
            ph: phase, pp: "ready",
            sc: sc, lv: lv, li: li, hi: hi,
            px: (FW - PADW) / 2, pv: 0,
            bx: 0, by: 0, vx: 0, vy: 0, sp: baseSpeed(lv),
            br: layout(lv),
            pts: [], tr: [], pu: [],
            cb: 0, fr: 0, we: 0, se: 0, fl: 0, dd: 0
        };

        stick(s);

        return s;
    }

    function stick(s)
    {
        s.bx = s.px + pw(s) / 2 - BALL / 2;
        s.by = PADY - BALL;
        s.vx = 0;
        s.vy = 0;
        s.tr = [];
    }

    function launch(s)
    {
        var ang = (Math.random() - 0.5) * 0.7;
        var v = spd(s);

        s.vx = v * Math.sin(ang);
        s.vy = -v * Math.cos(ang);
        s.ph = "play";
    }

    // ------------------------------------------------------------ fizik
    function brickAt(s, x, y)
    {
        var cw = BW + GAP, rh = BH + GAP;
        var c0 = Math.floor((x - BX0) / cw), c1 = Math.floor((x + BALL - 1 - BX0) / cw);
        var r0 = Math.floor((y - BY0) / rh), r1 = Math.floor((y + BALL - 1 - BY0) / rh);

        for (var r = r0; r <= r1; r++)
        {
            for (var c = c0; c <= c1; c++)
            {
                if (r < 0 || r >= ROWS || c < 0 || c >= COLS) continue;
                if (s.br.charAt(r * COLS + c) === "0") continue;

                var bx = BX0 + c * cw, by = BY0 + r * rh;

                if (x < bx + BW && x + BALL > bx && y < by + BH && y + BALL > by) return r * COLS + c;
            }
        }

        return -1;
    }

    function setBrick(s, i, ch)
    {
        s.br = s.br.substring(0, i) + ch + s.br.substring(i + 1);
    }

    function hitBrick(s, i, ev)
    {
        var r = Math.floor(i / COLS);
        var c = i % COLS;
        var x = BX0 + c * (BW + GAP) + BW / 2;
        var y = BY0 + r * (BH + GAP) + BH / 2;

        ev.bricks = true;
        ev.hud = true;
        s.cb++;

        if (s.br.charAt(i) === "2")
        {
            setBrick(s, i, "1");
            s.sc += 2;
            ev.armor = true;

            for (var a = 0; a < 3 && s.pts.length < 14; a++)
            {
                s.pts.push({ x: x + (Math.random() - 0.5) * BW * 0.8, y: y, vx: (Math.random() - 0.5) * 2.4, vy: -Math.random() * 1.6, life: 8, c: 0xb0bec5 });
            }

            return;
        }

        var mult = 1 + Math.floor(s.cb / 4);

        setBrick(s, i, "0");
        s.sc += ROWPTS[r] * mult;
        s.sp = Math.min(6.0, s.sp + 0.03);
        ev.brick = r;

        for (var k = 0; k < 4 && s.pts.length < 14; k++)
        {
            s.pts.push({
                x: x + (Math.random() - 0.5) * BW * 0.8,
                y: y,
                vx: (Math.random() - 0.5) * 3.2,
                vy: -Math.random() * 2.2 - 0.2,
                life: 10 + Math.floor(Math.random() * 6),
                c: ROWC[r]
            });
        }

        if (Math.random() < 0.14 && s.pu.length < 3)
        {
            var q = Math.random();

            s.pu.push({ x: x, y: y, t: q < 0.42 ? "G" : (q < 0.8 ? "Y" : "C") });
        }
    }

    function paddleBounce(s)
    {
        var w = pw(s);
        var rel = clamp(((s.bx + BALL / 2) - (s.px + w / 2)) / (w / 2), -1, 1);
        var ang = clamp(rel * 1.05 + s.pv * 0.04, -1.2, 1.2);
        var v = spd(s);

        s.vx = v * Math.sin(ang);
        s.vy = -v * Math.cos(ang);
        s.by = PADY - BALL;
        s.cb = 0;
    }

    function normalize(s)
    {
        var sp = spd(s);
        var m = Math.sqrt(s.vx * s.vx + s.vy * s.vy);

        if (m < 0.001) return;

        var minVy = sp * 0.3;
        var vy = clamp(s.vy, -sp, sp);

        if (Math.abs(vy) < minVy) vy = (vy < 0 ? -minVy : minVy);

        var vx = Math.sqrt(Math.max(0, sp * sp - vy * vy));

        s.vx = (s.vx < 0 ? -1 : 1) * vx;
        s.vy = vy;
    }

    function physics(s, ev)
    {
        var n = Math.max(1, Math.ceil(spd(s) / 2));
        var dx = s.vx / n, dy = s.vy / n;
        var w = pw(s);

        for (var k = 0; k < n; k++)
        {
            var nx = s.bx + dx;

            if (nx < 0) { nx = 0; s.vx = -s.vx; dx = -dx; ev.wall = true; }
            else if (nx + BALL > FW) { nx = FW - BALL; s.vx = -s.vx; dx = -dx; ev.wall = true; }

            var hit = brickAt(s, nx, s.by);

            if (hit >= 0) { hitBrick(s, hit, ev); s.vx = -s.vx; dx = -dx; }
            else s.bx = nx;

            var ny = s.by + dy;

            if (ny < 0) { ny = 0; s.vy = -s.vy; dy = -dy; ev.wall = true; }

            hit = brickAt(s, s.bx, ny);

            if (hit >= 0) { hitBrick(s, hit, ev); s.vy = -s.vy; dy = -dy; }
            else s.by = ny;

            if (s.vy > 0 && s.by + BALL >= PADY && s.by + BALL <= PADY + PADH + 3 &&
                s.bx + BALL > s.px && s.bx < s.px + w)
            {
                paddleBounce(s);
                dx = s.vx / n;
                dy = s.vy / n;
                ev.paddle = true;
            }

            if (s.by > FH) { ev.lost = true; return; }
        }
    }

    function applyPower(s, t, ev)
    {
        if (t === "G") s.we = 360;
        else if (t === "Y") s.se = 300;
        else if (t === "C") s.li = Math.min(5, s.li + 1);

        s.sc += 10;
        ev.power = true;
        ev.hud = true;
    }

    function advance(s, ev)
    {
        var px0 = s.px;
        var w = pw(s);

        s.fr++;

        s.px = clamp(s.px + s.pv, 0, FW - w);

        if (s.px <= 0 || s.px >= FW - w) s.pv = 0;

        s.pv *= FRICTION;

        if (Math.abs(s.pv) < 0.05) s.pv = 0;

        if (s.we > 0) { s.we--; if (s.we === 0) { ev.hud = true; s.px = clamp(s.px, 0, FW - PADW); } }
        if (s.se > 0) { s.se--; if (s.se === 0) ev.hud = true; }
        if (s.fl > 0) s.fl--;

        var keep = [];

        for (var i = 0; i < s.pts.length; i++)
        {
            var q = s.pts[i];

            q.x += q.vx;
            q.y += q.vy;
            q.vy += 0.12;
            q.life--;

            if (q.life > 0) keep.push(q);
        }

        s.pts = keep;

        var pk = [];

        for (var j = 0; j < s.pu.length; j++)
        {
            var u = s.pu[j];

            u.y += 1.3;

            if (u.y + 4 >= PADY && u.y <= PADY + PADH && u.x + 7 >= s.px && u.x - 7 <= s.px + pw(s))
            {
                applyPower(s, u.t, ev);
                continue;
            }

            if (u.y < FH) pk.push(u);
        }

        s.pu = pk;

        if (s.ph === "ready")
        {
            s.bx = s.px + pw(s) / 2 - BALL / 2;
            s.by = PADY - BALL;
        }
        else
        {
            s.tr.push([s.bx, s.by]);

            if (s.tr.length > 3) s.tr.shift();

            physics(s, ev);
            normalize(s);
        }

        var nowDirty = (s.ph === "play") || s.px !== px0 || s.pts.length > 0 || s.pu.length > 0 || s.fl > 0;

        ev.dirty = nowDirty || s.dd === 1;
        s.dd = nowDirty ? 1 : 0;
    }

    // ------------------------------------------------------------ cizim
    function drawBg(g)
    {
        drawFrame(g, PW, PH, null, [0xd84a3a, 0xe8843a, 0xe8c63a, 0x58b858, 0x4a78d8], 28);

        R(g, FX - 3, FY - 3, FW + 6, FH + 6, C(0xff, 0x546e7a));
        R(g, FX - 3, FY - 3, FW + 6, 2, C(0xff, 0xcfd8dc));
        GR(g, FX, FY, FW, FH, C(0xff, 0x05080f), C(0xff, 0x0c1424));

        for (var x = 0; x <= FW; x += 28) R(g, FX + x, FY, 1, FH, C(0x10, 0x80d8ff));
    }

    function drawBricks(g, s)
    {
        g.removeAll();

        for (var i = 0; i < ROWS * COLS; i++)
        {
            var ch = s.br.charAt(i);

            if (ch === "0") continue;

            var r = Math.floor(i / COLS), c = i % COLS;
            var x = FX + BX0 + c * (BW + GAP);
            var y = FY + BY0 + r * (BH + GAP);

            if (ch === "2")
            {
                R(g, x, y, BW, BH, C(0xff, 0xcfd8dc));
                R(g, x + 2, y + 2, BW - 4, BH - 4, C(0xff, ROWC[r]));
                R(g, x, y + BH - 1, BW, 1, C(0xff, 0x78909c));
            }
            else
            {
                GR(g, x, y, BW, BH, C(0xff, 0xffffff), C(0xff, ROWC[r]));
                R(g, x, y + BH - 1, BW, 1, C(0x70, 0x000000));
            }
        }
    }

    function drawDyn(g, s)
    {
        g.removeAll();

        if (s.fl > 0) R(g, FX, FY, FW, FH, C(Math.min(0x70, s.fl * 0x12), 0xff1744));

        for (var t = 0; t < s.tr.length; t++)
        {
            R(g, FX + Math.round(s.tr[t][0]), FY + Math.round(s.tr[t][1]), BALL, BALL, C(0x18 + t * 0x18, 0xffffff));
        }

        var w = pw(s);
        var px = FX + Math.round(s.px), py = FY + PADY;

        R(g, px - 1, py - 1, w + 2, PADH + 2, C(s.we > 0 ? 0x70 : 0x40, 0x40c4ff));
        GR(g, px, py, w, PADH, C(0xff, 0xe1f5fe), C(0xff, 0x0288d1));
        R(g, px + Math.floor(w / 2) - 1, py, 2, PADH, C(0xff, 0xffffff));

        var bx = FX + Math.round(s.bx), by = FY + Math.round(s.by);

        R(g, bx - 1, by - 1, BALL + 2, BALL + 2, C(0x60, 0xffffff));
        R(g, bx, by, BALL, BALL, C(0xff, 0xffffff));

        for (var i = 0; i < s.pts.length; i++)
        {
            var q = s.pts[i];

            R(g, FX + Math.round(q.x), FY + Math.round(q.y), 2, 2, C(Math.min(0xff, q.life * 22), q.c));
        }

        for (var j = 0; j < s.pu.length; j++)
        {
            var u = s.pu[j];
            var ux = FX + Math.round(u.x) - 7, uy = FY + Math.round(u.y) - 4;

            R(g, ux, uy, 14, 8, C(0xff, PU_COL[u.t]));
            R(g, ux, uy, 14, 1, C(0x80, 0xffffff));
            TX(g, u.t, ux + 7, uy + 1, 0xffffff, 0.5, 0);
        }
    }

    function drawHud(g, s)
    {
        g.removeAll();

        var hi = Math.max(s.hi, s.sc);

        TX(g, "SKOR " + pad(s.sc), 14, 10, 0xffe082);
        TX(g, "SEV\u0130YE " + s.lv + "  \u2022  REKOR " + pad(hi), PW / 2, 10, 0x80d8ff, 0.5, 0);

        var hearts = "";

        for (var h = 0; h < s.li; h++) hearts += "\u2665 ";

        TX(g, hearts, PW - 12, 10, 0xff5252, 1, 0);
        TX(g, "A D hareket \u2022 S dur \u2022 SPACE f\u0131rlat \u2022 P ara \u2022 M men\u00fc", 14, FY + FH + 9, 0x607d8b);

        var fx = "";

        if (s.we > 0) fx += "GEN\u0130\u015e " + Math.ceil(s.we / 20) + "s  ";
        if (s.se > 0) fx += "YAVA\u015e " + Math.ceil(s.se / 20) + "s  ";
        if (s.cb >= 4) fx += "KOMB\u0130 x" + (1 + Math.floor(s.cb / 4));

        if (fx !== "") TX(g, fx, PW - 12, FY + FH + 9, 0xffd740, 1, 0);
    }

    function drawOvl(g, s)
    {
        g.removeAll();

        var hi = Math.max(s.hi, s.sc);

        if (s.ph === "ready")
        {
            TX(g, "SPACE ile f\u0131rlat", FX + FW / 2, FY + FH - 52, 0xffffff, 0.5, 0);
            return;
        }

        var title = null, color = 0xffffff, lines = [];

        if (s.ph === "menu")
        {
            title = "B R E A K O U T"; color = 0xffd740;
            lines = ["ATAR\u0130 KLAS\u0130\u011e\u0130", "", "A D / \u2190 \u2192 hareket    S fren", "G geni\u015f \u2022 Y yava\u015f \u2022 C can", "", "SPACE ile ba\u015fla", "Rekor: " + pad(hi)];
        }
        else if (s.ph === "pause")
        {
            title = "DURAKLATILDI"; color = 0x80d8ff;
            lines = ["", "SPACE ile devam et"];
        }
        else if (s.ph === "over")
        {
            title = "OYUN B\u0130TT\u0130"; color = 0xff5252;
            lines = ["Skor: " + pad(s.sc), "Rekor: " + pad(hi), (s.sc >= hi && s.sc > 0) ? "Yeni rekor!" : "", "", "SPACE ile tekrar oyna"];
        }
        else if (s.ph === "win")
        {
            title = "SEV\u0130YE TAMAMLANDI"; color = 0x69f0ae;
            lines = ["Skor: " + pad(s.sc), "", "SPACE ile sonraki seviye"];
        }

        if (title === null) return;

        var w = 226;
        var h = 30 + lines.length * 12;
        var x = FX + Math.floor((FW - w) / 2);
        var y = FY + Math.floor((FH - h) / 2);

        drawBox(g, x, y, w, h, color, 0xee);
        TX(g, title, FX + FW / 2, y + 9, color, 0.5, 0);

        for (var i = 0; i < lines.length; i++) TX(g, lines[i], FX + FW / 2, y + 26 + i * 12, 0xcfd8dc, 0.5, 0);
    }

    function drawCrt(g)
    {
        for (var y = 0; y < FH; y += 4) R(g, FX, FY + y, FW, 1, C(0x1c, 0x000000));

        GR(g, FX, FY, FW, 18, C(0x55, 0x000000), C(0x00, 0x000000));
        GR(g, FX, FY + FH - 18, FW, 18, C(0x00, 0x000000), C(0x55, 0x000000));
        GR(g, FX, FY, 18, FH, C(0x55, 0x000000), C(0x00, 0x000000), true);
        GR(g, FX + FW - 18, FY, 18, FH, C(0x00, 0x000000), C(0x55, 0x000000), true);
    }

    function render(c, p, s)
    {
        var name = nm(p);
        var ui = mappet.createUI(c, "handler").background();

        ui.paused(false);

        drawBg(layer(ui, "bg", PW, PH));
        drawBricks(layer(ui, "bricks", PW, PH), s);
        drawDyn(layer(ui, "dyn", PW, PH), s);
        drawOvl(layer(ui, "ovl", PW, PH), s);
        drawHud(layer(ui, "hud", PW, PH), s);
        drawCrt(layer(ui, "crt", PW, PH));

        var root = ui.getCurrent();

        root.keybind(203, "left", "Sola");
        root.keybind(30, "left", "Sola");
        root.keybind(205, "right", "Saga");
        root.keybind(32, "right", "Saga");
        root.keybind(31, "stop", "Dur");
        root.keybind(208, "stop", "Dur");
        root.keybind(57, "space", "Firlat / devam");
        root.keybind(25, "pause", "Duraklat");
        root.keybind(19, "restart", "Yeniden");
        root.keybind(50, "menu", "Arcade menusu");

        save(name, s);
        p.openUI(ui);
    }

    function open(c, p)
    {
        var name = nm(p);
        var hi = hiGet(p, "br.hi");
        var s = load(name);

        if (!s || s.ph === "over" || s.ph === "win" || s.ph === "menu")
        {
            s = newGame(hi, 1, 0, 3, "menu");
        }
        else
        {
            if (s.ph === "play" || s.ph === "ready") s.pp = s.ph;

            s.ph = "pause";
            s.hi = Math.max(s.hi, hi);
        }

        render(c, p, s);
    }

    function input(c, p, ctx, key, last)
    {
        if (key.length === 0) return;
        if (!ctx.get("dyn")) return;

        var name = nm(p);
        var s = load(name);

        if (!s) return;

        if (key === "menu")
        {
            if (s.ph === "play" || s.ph === "ready") { s.pp = s.ph; s.ph = "pause"; }

            commitHi(p, s);
            save(name, s);
            openGame(c, p, "hub");

            return;
        }

        var phBefore = s.ph;
        var fresh = false;
        var moving = (s.ph === "ready" || s.ph === "play");

        if (key === "left" && moving) s.pv = Math.max(-MAXV, s.pv - IMPULSE);
        else if (key === "right" && moving) s.pv = Math.min(MAXV, s.pv + IMPULSE);
        else if (key === "stop" && moving) s.pv = 0;
        else if (key === "space")
        {
            if (s.ph === "menu") { s = newGame(s.hi, 1, 0, 3, "ready"); fresh = true; }
            else if (s.ph === "ready") launch(s);
            else if (s.ph === "pause") s.ph = s.pp;
            else if (s.ph === "over") { s = newGame(Math.max(s.hi, s.sc), 1, 0, 3, "ready"); fresh = true; }
            else if (s.ph === "win") { s = newGame(s.hi, s.lv + 1, s.sc, s.li, "ready"); fresh = true; }
        }
        else if (key === "pause")
        {
            if (moving) { s.pp = s.ph; s.ph = "pause"; }
            else if (s.ph === "pause") s.ph = s.pp;
        }
        else if (key === "restart" && s.ph !== "menu")
        {
            commitHi(p, s);
            s = newGame(s.hi, 1, 0, 3, "ready");
            fresh = true;
        }

        save(name, s);

        drawDyn(ctx.get("dyn"), s);

        if (fresh) drawBricks(ctx.get("bricks"), s);

        if (fresh || s.ph !== phBefore)
        {
            drawOvl(ctx.get("ovl"), s);
            drawHud(ctx.get("hud"), s);
        }

        if (s.ph === "ready" || s.ph === "play") Loop.ensure(c, p, "br", 1);
    }

    // true -> dongu devam eder
    function tick(c, p, ctx)
    {
        var name = nm(p);
        var s = load(name);

        if (!s) return false;

        var dyn = ctx ? ctx.get("dyn") : null;

        // ekran kapandiysa oyunu duraklat
        if (!ctx || ctx.isClosed() || !dyn)
        {
            if (s.ph === "play" || s.ph === "ready") { s.pp = s.ph; s.ph = "pause"; }

            commitHi(p, s);
            save(name, s);

            return false;
        }

        if (s.ph !== "ready" && s.ph !== "play") return false;

        var ev = {};

        advance(s, ev);

        if (ev.paddle) sfx(p, "minecraft:block.note.hat", 0.8, 1.0);

        if (ev.brick !== undefined) sfx(p, "minecraft:block.note.pling", 0.7, 0.7 + (ROWS - 1 - ev.brick) * 0.25);
        else if (ev.armor) sfx(p, "minecraft:block.anvil.hit", 0.35, 1.8);
        else if (ev.wall) sfx(p, "minecraft:block.note.basedrum", 0.5, 1.6);

        if (ev.power) sfx(p, "minecraft:entity.experience_orb.pickup", 0.8, 1.2);

        var ovl = false;

        if (ev.lost)
        {
            s.li--;
            s.cb = 0;
            s.pv = 0;
            s.sp = baseSpeed(s.lv);
            s.we = 0;
            s.se = 0;
            s.pu = [];
            s.fl = 8;
            ev.hud = true;
            ovl = true;

            if (s.li <= 0)
            {
                s.li = 0;
                s.ph = "over";
                commitHi(p, s);
                sfx(p, "minecraft:entity.villager.death", 1.0, 0.9);
            }
            else
            {
                s.ph = "ready";
                stick(s);
                sfx(p, "minecraft:entity.villager.no", 1.0, 0.8);
            }
        }
        else if (s.br.replace(/0/g, "").length === 0)
        {
            s.sc += 100 * s.li;
            s.ph = "win";
            ev.hud = true;
            ovl = true;
            commitHi(p, s);
            sfx(p, "minecraft:entity.player.levelup", 1.0, 1.0);
        }

        save(name, s);

        var changed = false;

        if (ev.dirty || ovl) { drawDyn(dyn, s); changed = true; }
        if (ev.hud) { drawHud(ctx.get("hud"), s); changed = true; }
        if (ovl) { drawOvl(ctx.get("ovl"), s); changed = true; }
        if (ev.bricks) { drawBricks(ctx.get("bricks"), s); changed = true; }

        if (changed) ctx.sendToPlayer();

        // fare/klavye hareketsizken top rampada bekliyorsa donguyu uyut (tusa basinca uyanir)
        if (s.ph === "ready" && !ev.dirty) return false;

        return s.ph === "ready" || s.ph === "play";
    }

    return { open: open, input: input, tick: tick, period: 1 };
})();

// =====================================================================
//  TETRIS
// =====================================================================
var Tetris = (function ()
{
    var PW = 300, PH = 272;
    var CS = 11;
    var NC = 10, NR = 22, HID = 2;
    var BX = 94, BY = 36;

    var LOOP = 2;
    var LOCK_LOOPS = 5;

    // 1=I 2=O 3=T 4=S 5=Z 6=J 7=L
    var COL = [0, 0x26c6da, 0xffd740, 0xab47bc, 0x66bb6a, 0xef5350, 0x5c6bc0, 0xffa726];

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

    function load(name) { return jget("tt.s." + name); }
    function save(name, s) { jset("tt.s." + name, s); }

    function commitHi(p, s)
    {
        hiCommit(p, "tt.hi", s.sc);
        s.hi = Math.max(s.hi, s.sc);
    }

    // ------------------------------------------------------------ parca sekilleri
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

    // ------------------------------------------------------------ oyun durumu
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

    function dropLoops(lv) { return Math.max(1, Math.round(10 * Math.pow(0.82, lv - 1))); }

    function cellAt(s, x, y) { return s.bd.charAt(y * NC + x); }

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

    function grounded(s) { return collide(s, s.pc.t, s.pc.r, s.pc.x, s.pc.y + 1); }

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

        if (p.t === 2) return false;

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

    function lockPiece(s, ev)
    {
        var p = s.pc;
        var cells = SHAPES[p.t][p.r];

        for (var i = 0; i < 4; i++)
        {
            var cx = p.x + cells[i][0], cy = p.y + cells[i][1];

            if (cy >= 0) setCell(s, cx, cy, String(p.t));
        }

        s.pc = null;
        ev.board = true;
        ev.side = true;
        ev.locked = true;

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

            if (!spawn(s)) ev.over = true;
        }
        else
        {
            var t = s.hd;
            var np = { t: t, r: 0, x: Math.floor((NC - SIZE[t]) / 2), y: 0 };

            s.hd = cur;
            s.pc = np;
            s.gc = 0;
            s.ld = 0;
            s.rs = 0;

            if (collide(s, t, 0, np.x, np.y)) { s.ph = "over"; ev.over = true; }
        }

        s.ch = false;
        ev.side = true;

        return true;
    }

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

    // ------------------------------------------------------------ cizim
    function cell(g, x, y, rgb, size, alpha)
    {
        var a = alpha === undefined ? 0xff : alpha;

        GR(g, x, y, size - 1, size - 1, C(a, mix(rgb, 0xffffff, 0.42)), C(a, mix(rgb, 0x000000, 0.18)));
    }

    function drawBg(g)
    {
        drawFrame(g, PW, PH, "T E T R \u0130 S", [0x26c6da, 0xffd740, 0xab47bc, 0x66bb6a, 0xef5350], 28);

        var bw = NC * CS, bh = (NR - HID) * CS;

        R(g, BX - 3, BY - 3, bw + 6, bh + 6, C(0xff, 0x546e7a));
        R(g, BX - 3, BY - 3, bw + 6, 2, C(0xff, 0xcfd8dc));
        GR(g, BX, BY, bw, bh, C(0xff, 0x05080f), C(0xff, 0x0b1322));

        for (var x = 1; x < NC; x++) R(g, BX + x * CS - 1, BY, 1, bh, C(0x12, 0x80d8ff));
        for (var y = 1; y < NR - HID; y++) R(g, BX, BY + y * CS - 1, bw, 1, C(0x12, 0x80d8ff));

        TX(g, "TUT", 47, 38, 0x80d8ff, 0.5, 0);
        R(g, 12, 50, 70, 54, C(0xff, 0x37474f));
        R(g, 13, 51, 68, 52, C(0xff, 0x0b1019));

        TX(g, "SIRADAK\u0130", 253, 38, 0x80d8ff, 0.5, 0);

        for (var n = 0; n < 3; n++)
        {
            R(g, 219, 50 + n * 46, 70, 42, C(0xff, 0x37474f));
            R(g, 220, 51 + n * 46, 68, 40, C(0xff, 0x0b1019));
        }
    }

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

    function drawDyn(g, s)
    {
        g.removeAll();

        if (s.ph === "clear")
        {
            var on = (s.ca % 2 === 0);

            for (var i = 0; i < s.cl.length; i++)
            {
                var ry = s.cl[i] - HID;

                if (ry >= 0) R(g, BX, BY + ry * CS, NC * CS, CS - 1, C(on ? 0xe0 : 0x70, 0xffffff));
            }

            return;
        }

        if (!s.pc || s.ph === "over") return;

        var p = s.pc;
        var cells = SHAPES[p.t][p.r];
        var gy = ghostY(s);
        var k, cx, cy;

        if (gy !== p.y)
        {
            for (k = 0; k < 4; k++)
            {
                cx = p.x + cells[k][0];
                cy = gy + cells[k][1] - HID;

                if (cy >= 0) R(g, BX + cx * CS, BY + cy * CS, CS - 1, CS - 1, C(0x40, COL[p.t]));
            }
        }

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

    function drawSide(g, s)
    {
        g.removeAll();

        preview(g, s.hd, 13, 51, 68, 52, 10, s.ch ? 0xff : 0x70);

        for (var n = 0; n < 3; n++) preview(g, s.nx[n] || 0, 220, 51 + n * 46, 68, 40, 8);
    }

    function drawHud(g, s)
    {
        g.removeAll();

        var hi = Math.max(s.hi, s.sc);

        TX(g, "SKOR", 12, 116, 0x80d8ff);
        TX(g, pad(s.sc, 7), 12, 127, 0xffe082);
        TX(g, "SEV\u0130YE", 12, 144, 0x80d8ff);
        TX(g, String(s.lv), 12, 155, 0xffffff);
        TX(g, "SATIR", 12, 172, 0x80d8ff);
        TX(g, String(s.ln), 12, 183, 0xffffff);

        if (s.cmb >= 2) TX(g, "KOMB\u0130 x" + s.cmb, 12, 200, 0xffd740);
        if (s.b2b) TX(g, "B2B", 12, 212, 0xff7043);

        TX(g, "REKOR", 219, 192, 0x80d8ff);
        TX(g, pad(hi, 7), 219, 203, 0xffe082);

        TX(g, "\u2190 \u2192 hareket \u2022 \u2191 d\u00f6nd\u00fcr \u2022 \u2193 yava\u015f \u2022 SPACE h\u0131zl\u0131 \u2022 C tut \u2022 P ara \u2022 M men\u00fc", PW / 2, PH - 13, 0x607d8b, 0.5, 0);
    }

    function drawOvl(g, s)
    {
        g.removeAll();

        var hi = Math.max(s.hi, s.sc);
        var title = null, color = 0xffffff, lines = [];

        if (s.ph === "menu")
        {
            title = "T E T R \u0130 S"; color = 0x26c6da;
            lines = ["\u2190 \u2192 hareket  \u2191 d\u00f6nd\u00fcr", "\u2193 yava\u015f  SPACE h\u0131zl\u0131 d\u00fc\u015f", "C par\u00e7a sakla", "", "SPACE ile ba\u015fla", "Rekor: " + pad(hi, 7)];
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
        var x = Math.floor((PW - w) / 2);
        var y = BY + Math.floor(((NR - HID) * CS - h) / 2);

        drawBox(g, x, y, w, h, color, 0xf2);
        TX(g, title, PW / 2, y + 9, color, 0.5, 0);

        for (var i = 0; i < lines.length; i++) TX(g, lines[i], PW / 2, y + 26 + i * 12, 0xcfd8dc, 0.5, 0);
    }

    // ------------------------------------------------------------ arayuz
    function render(c, p, s)
    {
        var name = nm(p);
        var ui = mappet.createUI(c, "handler").background();

        ui.paused(false);

        drawBg(layer(ui, "bg", PW, PH));
        drawBoard(layer(ui, "board", PW, PH), s);
        drawDyn(layer(ui, "dyn", PW, PH), s);
        drawSide(layer(ui, "side", PW, PH), s);
        drawHud(layer(ui, "hud", PW, PH), s);
        drawOvl(layer(ui, "ovl", PW, PH), s);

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

    function refresh(ctx, s, ev, ovl)
    {
        if (ev.board) drawBoard(ctx.get("board"), s);
        if (ev.side) drawSide(ctx.get("side"), s);
        if (ev.hud) drawHud(ctx.get("hud"), s);
        if (ovl) drawOvl(ctx.get("ovl"), s);

        drawDyn(ctx.get("dyn"), s);
    }

    function afterEvents(p, s, ev)
    {
        if (ev.locked && !ev.clear) sfx(p, "minecraft:block.note.hat", 0.6, 0.8);

        if (ev.clear) sfx(p, ev.lines === 4 ? "minecraft:entity.generic.explode" : "minecraft:block.note.pling", 0.7, 1.4);

        if (ev.lines) sfx(p, "minecraft:entity.experience_orb.pickup", 0.8, 0.8 + ev.lines * 0.2);

        if (ev.levelUp) sfx(p, "minecraft:entity.player.levelup", 0.9, 1.0);

        if (ev.over) sfx(p, "minecraft:entity.villager.death", 1.0, 0.9);
    }

    function open(c, p)
    {
        var name = nm(p);
        var hi = hiGet(p, "tt.hi");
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

    function input(c, p, ctx, key, last)
    {
        if (key.length === 0) return;
        if (!ctx.get("dyn")) return;

        var name = nm(p);
        var s = load(name);

        if (!s) return;

        if (key === "menu")
        {
            if (s.ph === "play" || s.ph === "clear") { s.pp = s.ph; s.ph = "pause"; }

            commitHi(p, s);
            save(name, s);
            openGame(c, p, "hub");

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

        if (s.ph === "play" || s.ph === "clear") Loop.ensure(c, p, "tt", LOOP);
    }

    function tick(c, p, ctx)
    {
        var name = nm(p);
        var s = load(name);

        if (!s) return false;

        var dyn = ctx ? ctx.get("dyn") : null;

        if (!ctx || ctx.isClosed() || !dyn)
        {
            if (s.ph === "play" || s.ph === "clear") { s.pp = s.ph; s.ph = "pause"; }

            commitHi(p, s);
            save(name, s);

            return false;
        }

        if (s.ph !== "play" && s.ph !== "clear") return false;

        var ev = {};
        var phBefore = s.ph;

        advance(s, ev);
        afterEvents(p, s, ev);

        if (s.ph === "over") commitHi(p, s);

        save(name, s);

        var phChanged = (s.ph !== phBefore) || ev.over;

        if (ev.moved || ev.flash || ev.clear || ev.board || ev.side || ev.hud || phChanged)
        {
            refresh(ctx, s, ev, phChanged);
            ctx.sendToPlayer();
        }

        return s.ph === "play" || s.ph === "clear";
    }

    return { open: open, input: input, tick: tick, period: LOOP };
})();

// =====================================================================
//  2048
// =====================================================================
var Game2048 = (function ()
{
    var PW = 226, PH = 300;
    var TS = 44, GP = 5;
    var BX = 12, BY = 70;
    var BS = TS * 4 + GP * 5;

    var TILE = [0xeee4da, 0xede0c8, 0xf2b179, 0xf59563, 0xf67c5f, 0xf65e3b, 0xedcf72, 0xedcc61, 0xedc850, 0xedc53f, 0xedc22e];
    var BIG = 0x3c3a32;

    var DIGITS = {
        "0": ["111", "101", "101", "101", "111"],
        "1": ["010", "110", "010", "010", "111"],
        "2": ["111", "001", "111", "100", "111"],
        "3": ["111", "001", "111", "001", "111"],
        "4": ["101", "101", "111", "001", "001"],
        "5": ["111", "100", "111", "001", "111"],
        "6": ["111", "100", "111", "101", "111"],
        "7": ["111", "001", "001", "001", "001"],
        "8": ["111", "101", "111", "101", "111"],
        "9": ["111", "101", "111", "001", "111"]
    };

    function load(name) { return jget("g48.s." + name); }
    function save(name, s) { jset("g48.s." + name, s); }

    function commitHi(p, s)
    {
        hiCommit(p, "g48.hi", s.sc);
        s.hi = Math.max(s.hi, s.sc);
    }

    function log2(v)
    {
        var n = 0;

        while (v > 1) { v = v >> 1; n++; }

        return n;
    }

    function tileColor(v)
    {
        var i = log2(v) - 1;

        return i < TILE.length ? TILE[i] : BIG;
    }

    function textColor(v) { return v <= 4 ? 0x776e65 : 0xffffff; }

    // ------------------------------------------------------------ oyun mantigi
    function newGame(hi, phase)
    {
        var s = {
            ph: phase, sc: 0, hi: hi, mv: 0,
            g: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            pg: null, ps: 0,
            nw: -1, mg: [],
            kg: false
        };

        if (phase !== "menu")
        {
            spawnTile(s);
            spawnTile(s);
        }

        return s;
    }

    function spawnTile(s)
    {
        var empty = [];

        for (var i = 0; i < 16; i++) if (s.g[i] === 0) empty.push(i);

        if (empty.length === 0) return -1;

        var idx = empty[Math.floor(Math.random() * empty.length)];

        s.g[idx] = Math.random() < 0.9 ? 2 : 4;
        s.nw = idx;

        return idx;
    }

    // dir: 0 sol, 1 yukari, 2 sag, 3 asagi
    function lineIndices(dir, n)
    {
        var idx = [];

        for (var k = 0; k < 4; k++)
        {
            if (dir === 0) idx.push(n * 4 + k);
            else if (dir === 2) idx.push(n * 4 + 3 - k);
            else if (dir === 1) idx.push(k * 4 + n);
            else idx.push((3 - k) * 4 + n);
        }

        return idx;
    }

    function move(s, dir)
    {
        var before = s.g.slice();
        var gained = 0;
        var merged = [];

        for (var n = 0; n < 4; n++)
        {
            var idx = lineIndices(dir, n);
            var vals = [];

            for (var k = 0; k < 4; k++) if (s.g[idx[k]] !== 0) vals.push(s.g[idx[k]]);

            var out = [];
            var mflags = [];

            for (var i = 0; i < vals.length; i++)
            {
                if (i + 1 < vals.length && vals[i] === vals[i + 1])
                {
                    out.push(vals[i] * 2);
                    mflags.push(true);
                    gained += vals[i] * 2;
                    i++;
                }
                else
                {
                    out.push(vals[i]);
                    mflags.push(false);
                }
            }

            for (var j = 0; j < 4; j++)
            {
                s.g[idx[j]] = j < out.length ? out[j] : 0;

                if (j < out.length && mflags[j]) merged.push(idx[j]);
            }
        }

        var moved = false;

        for (var q = 0; q < 16; q++) if (before[q] !== s.g[q]) { moved = true; break; }

        if (!moved) return false;

        s.pg = before;
        s.ps = s.sc;
        s.sc += gained;
        s.mv++;
        s.mg = merged;
        spawnTile(s);

        return true;
    }

    function canMove(s)
    {
        for (var i = 0; i < 16; i++)
        {
            if (s.g[i] === 0) return true;

            var x = i % 4, y = Math.floor(i / 4);

            if (x < 3 && s.g[i] === s.g[i + 1]) return true;
            if (y < 3 && s.g[i] === s.g[i + 4]) return true;
        }

        return false;
    }

    function maxTile(s)
    {
        var m = 0;

        for (var i = 0; i < 16; i++) if (s.g[i] > m) m = s.g[i];

        return m;
    }

    // ------------------------------------------------------------ cizim
    function drawNumber(g, v, cx, cy, color)
    {
        var str = String(v);
        var scale = str.length === 1 ? 4 : (str.length <= 3 ? 3 : (str.length === 4 ? 2 : 1));
        var total = str.length * 3 * scale + (str.length - 1) * scale;
        var x0 = Math.round(cx - total / 2);
        var y0 = Math.round(cy - 5 * scale / 2);

        for (var d = 0; d < str.length; d++)
        {
            var rows = DIGITS[str.charAt(d)];
            var dx = x0 + d * 4 * scale;

            for (var r = 0; r < 5; r++)
            {
                var row = rows[r];
                var c = 0;

                while (c < 3)
                {
                    if (row.charAt(c) === "1")
                    {
                        var run = 1;

                        while (c + run < 3 && row.charAt(c + run) === "1") run++;

                        R(g, dx + c * scale, y0 + r * scale, run * scale, scale, C(0xff, color));
                        c += run;
                    }
                    else c++;
                }
            }
        }
    }

    function slotX(i) { return BX + GP + (i % 4) * (TS + GP); }
    function slotY(i) { return BY + GP + Math.floor(i / 4) * (TS + GP); }

    function drawBg(g)
    {
        g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
        R(g, 0, 0, PW, PH, C(0xf8, 0x0b0e15));
        GR(g, 0, 0, PW, 60, C(0xff, 0x1d2433), C(0xf8, 0x0b0e15));

        var stripes = [0xedc22e, 0xf67c5f, 0xf59563, 0xf2b179, 0xede0c8];

        for (var i = 0; i < stripes.length; i++) R(g, 0, 62 + i, PW, 1, C(0xff, stripes[i]));

        R(g, BX + 70, 10, 62, 44, C(0xff, 0x2a3140));
        R(g, BX + 71, 11, 60, 42, C(0xff, 0x131824));
        R(g, BX + 139, 10, 62, 44, C(0xff, 0x2a3140));
        R(g, BX + 140, 11, 60, 42, C(0xff, 0x131824));

        R(g, BX - 2, BY - 2, BS + 4, BS + 4, C(0xff, 0x37474f));
        R(g, BX, BY, BS, BS, C(0xff, 0x1a2030));

        for (var s = 0; s < 16; s++) R(g, slotX(s), slotY(s), TS, TS, C(0xff, 0x262d3d));
    }

    function drawTiles(g, s)
    {
        g.removeAll();

        for (var i = 0; i < 16; i++)
        {
            var v = s.g[i];

            if (v === 0) continue;

            var x = slotX(i), y = slotY(i);
            var col = tileColor(v);

            if (v >= 128) R(g, x - 1, y - 1, TS + 2, TS + 2, C(v >= 1024 ? 0x80 : 0x50, col));

            GR(g, x, y, TS, TS, C(0xff, mix(col, 0xffffff, 0.22)), C(0xff, mix(col, 0x000000, 0.1)));
            R(g, x, y + TS - 2, TS, 2, C(0x40, 0x000000));

            drawNumber(g, v, x + TS / 2, y + TS / 2, textColor(v));
        }
    }

    function outline(g, i, rgb, a)
    {
        var x = slotX(i), y = slotY(i);

        R(g, x - 1, y - 1, TS + 2, 2, C(a, rgb));
        R(g, x - 1, y + TS - 1, TS + 2, 2, C(a, rgb));
        R(g, x - 1, y - 1, 2, TS + 2, C(a, rgb));
        R(g, x + TS - 1, y - 1, 2, TS + 2, C(a, rgb));
    }

    function drawFx(g, s)
    {
        g.removeAll();

        for (var m = 0; m < s.mg.length; m++) outline(g, s.mg[m], 0xffffff, 0xd0);

        if (s.nw >= 0) outline(g, s.nw, 0x80d8ff, 0xc0);
    }

    function drawHud(g, s)
    {
        g.removeAll();

        drawNumber(g, 2048, BX + 31, 32, 0xf2b179);

        var hi = Math.max(s.hi, s.sc);

        TX(g, "SKOR", BX + 101, 15, 0x80d8ff, 0.5, 0);
        TX(g, String(s.sc), BX + 101, 34, 0xffe082, 0.5, 0);

        TX(g, "REKOR", BX + 170, 15, 0x80d8ff, 0.5, 0);
        TX(g, String(hi), BX + 170, 34, 0xffe082, 0.5, 0);

        TX(g, "Hamle: " + s.mv + "   En b\u00fcy\u00fck: " + maxTile(s), BX, BY - 14, 0x78909c);

        TX(g, "\u2190 \u2191 \u2192 \u2193 / WASD \u2022 U geri al \u2022 R yeni \u2022 M men\u00fc", PW / 2, PH - 14, 0x607d8b, 0.5, 0);
    }

    function drawOvl(g, s)
    {
        g.removeAll();

        var hi = Math.max(s.hi, s.sc);
        var title = null, color = 0xffffff, lines = [];

        if (s.ph === "menu")
        {
            title = "2 0 4 8"; color = 0xedc22e;
            lines = ["Ayn\u0131 say\u0131lar\u0131 birle\u015ftir,", "2048 karosuna ula\u015f!", "", "ok tu\u015flar\u0131 / WASD", "", "SPACE ile ba\u015fla", "Rekor: " + hi];
        }
        else if (s.ph === "won")
        {
            title = "2048 YAPTIN!"; color = 0x69f0ae;
            lines = ["Skor: " + s.sc, "", "SPACE ile devam et", "R ile yeni oyun"];
        }
        else if (s.ph === "over")
        {
            title = "OYUN B\u0130TT\u0130"; color = 0xff5252;
            lines = ["Skor: " + s.sc, "Rekor: " + hi, (s.sc >= hi && s.sc > 0) ? "Yeni rekor!" : "", "", "SPACE ile tekrar oyna"];
        }

        if (title === null) return;

        var w = 170;
        var h = 30 + lines.length * 12;
        var x = Math.floor((PW - w) / 2);
        var y = BY + Math.floor((BS - h) / 2);

        drawBox(g, x, y, w, h, color, 0xf4);
        TX(g, title, PW / 2, y + 9, color, 0.5, 0);

        for (var i = 0; i < lines.length; i++) TX(g, lines[i], PW / 2, y + 26 + i * 12, 0xcfd8dc, 0.5, 0);
    }

    function render(c, p, s)
    {
        var name = nm(p);
        var ui = mappet.createUI(c, "handler").background();

        ui.paused(false);

        drawBg(layer(ui, "bg", PW, PH));
        drawTiles(layer(ui, "tiles", PW, PH), s);
        drawFx(layer(ui, "fx", PW, PH), s);
        drawHud(layer(ui, "hud", PW, PH), s);
        drawOvl(layer(ui, "ovl", PW, PH), s);

        var root = ui.getCurrent();

        root.keybind(203, "left", "Sola");
        root.keybind(30, "left", "Sola");
        root.keybind(205, "right", "Saga");
        root.keybind(32, "right", "Saga");
        root.keybind(200, "up", "Yukari");
        root.keybind(17, "up", "Yukari");
        root.keybind(208, "down", "Asagi");
        root.keybind(31, "down", "Asagi");
        root.keybind(22, "undo", "Geri al");
        root.keybind(19, "restart", "Yeni oyun");
        root.keybind(57, "space", "Basla / devam");
        root.keybind(50, "menu", "Arcade menusu");

        save(name, s);
        p.openUI(ui);
    }

    function open(c, p)
    {
        var name = nm(p);
        var hi = hiGet(p, "g48.hi");
        var s = load(name);

        if (!s || s.ph === "over") s = newGame(hi, "menu");
        else s.hi = Math.max(s.hi, hi);

        render(c, p, s);
    }

    function input(c, p, ctx, key, last)
    {
        if (key.length === 0) return;
        if (!ctx.get("tiles")) return;

        var name = nm(p);
        var s = load(name);

        if (!s) return;

        if (key === "menu")
        {
            commitHi(p, s);
            save(name, s);
            openGame(c, p, "hub");

            return;
        }

        var phBefore = s.ph;
        var changed = false;
        var dir = -1;

        if (key === "left") dir = 0;
        else if (key === "up") dir = 1;
        else if (key === "right") dir = 2;
        else if (key === "down") dir = 3;

        if (dir >= 0 && s.ph === "play")
        {
            s.nw = -1;
            s.mg = [];

            if (move(s, dir))
            {
                changed = true;

                if (s.mg.length > 0) sfx(p, "minecraft:block.note.pling", 0.6, 0.8 + Math.min(1.0, log2(maxTile(s)) * 0.1));
                else sfx(p, "minecraft:block.note.hat", 0.4, 1.3);

                if (!s.kg && maxTile(s) >= 2048)
                {
                    s.ph = "won";
                    sfx(p, "minecraft:entity.player.levelup", 1.0, 1.0);
                }
                else if (!canMove(s))
                {
                    s.ph = "over";
                    sfx(p, "minecraft:entity.villager.death", 1.0, 0.9);
                }

                commitHi(p, s);
            }
        }
        else if (key === "undo" && s.ph === "play" && s.pg)
        {
            s.g = s.pg;
            s.sc = s.ps;
            s.pg = null;
            s.mv = Math.max(0, s.mv - 1);
            s.nw = -1;
            s.mg = [];
            changed = true;
            sfx(p, "minecraft:block.note.bass", 0.6, 1.2);
        }
        else if (key === "restart" && s.ph !== "menu")
        {
            commitHi(p, s);
            s = newGame(s.hi, "play");
            changed = true;
        }
        else if (key === "space")
        {
            if (s.ph === "menu") { s = newGame(s.hi, "play"); changed = true; }
            else if (s.ph === "won") { s.kg = true; s.ph = "play"; }
            else if (s.ph === "over") { s = newGame(Math.max(s.hi, s.sc), "play"); changed = true; }
        }

        var wantFx = (changed || s.ph !== phBefore) && (s.nw >= 0 || s.mg.length > 0);

        if (wantFx) s.fxn = (s.fxn || 0) + 1;

        save(name, s);

        if (changed || s.ph !== phBefore)
        {
            drawTiles(ctx.get("tiles"), s);
            drawFx(ctx.get("fx"), s);
            drawHud(ctx.get("hud"), s);
            drawOvl(ctx.get("ovl"), s);

            if (wantFx)
            {
                c.setValue("arcName", name);
                c.setValue("arcFx", String(s.fxn));
                c.scheduleScript("fxTick", 7);
            }
        }
    }

    // yeni / birlesen karo vurgusunu kaldir (tek seferlik)
    function clearFx(c, p)
    {
        var ctx = p.getUIContext();

        if (!ctx || ctx.isClosed() || curGame(p) !== "g48") return;

        var fx = ctx.get("fx");

        if (!fx) return;

        var name = nm(p);
        var s = load(name);

        if (!s) return;

        // arada yeni hamle yapildiysa eski zamanlayici vurguyu silmesin
        if (String(s.fxn) !== String(c.getValue("arcFx"))) return;

        s.nw = -1;
        s.mg = [];
        save(name, s);

        drawFx(fx, s);
        ctx.sendToPlayer();
    }

    return { open: open, input: input, clearFx: clearFx, period: 0 };
})();

// =====================================================================
//  SATRANC  -  tam kurallar (rok, en passant, terfi, pat, mat, 3 tekrar,
//  50 hamle), bilgisayara karsi (3 zorluk) veya iki oyuncu.
//  Fare: sec / oyna / sag tik iptal.   Klavye: ok tuslari + ENTER.
// =====================================================================
var Chess = (function ()
{
    var PW = 440, PH = 300;
    var BX = 34, BY = 38, CS = 30;          // tahta konumu / kare boyutu
    var PX = 290, PWID = 142;               // yan panel

    var THEMES = [
        { l: 0xf0d9b5, d: 0xb58863 },       // ahsap
        { l: 0xeeeed2, d: 0x769656 },       // yesil
        { l: 0xdee3e6, d: 0x8ca2ad },       // mavi
        { l: 0x9aa3b8, d: 0x4d5470 }        // gece
    ];

    var LV = ["Kolay", "Orta", "Zor"];
    var CFG = [null, { d: 1, ms: 120, noise: 80 }, { d: 2, ms: 300, noise: 14 }, { d: 4, ms: 900, noise: 0 }];
    var CFG_HINT = { d: 3, ms: 500, noise: 0 };

    var VAL = [0, 100, 320, 330, 500, 900, 0];
    var MATE = 100000, INF = 1000000;
    var FILES = "abcdefgh";
    var LET = ["", "", "N", "B", "R", "Q", "K"];
    var UP = "PNBRQK", LOW = "pnbrqk";

    // ================================================================ MOTOR
    var KN = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    var KG = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
    var DG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    var OR = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    // tablolar: beyaz bakis acisi, indeks 0 = a8
    var PST = [null,
        [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5,
         0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0],
        [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30,
         -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
        [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10,
         -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20],
        [0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5,
         -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0],
        [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5,
         0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20],
        null
    ];

    var KMG = [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30,
               -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20];
    var KEG = [-50, -40, -30, -20, -20, -30, -40, -50, -30, -20, -10, 0, 0, -10, -20, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30,
               -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -30, 0, 0, 0, 0, -30, -30, -50, -30, -30, -30, -30, -30, -30, -50];

    function initBoard()
    {
        var b = [], i, back = [4, 2, 3, 5, 6, 3, 2, 4];

        for (i = 0; i < 64; i++) b[i] = 0;

        for (i = 0; i < 8; i++)
        {
            b[i] = -back[i];
            b[8 + i] = -1;
            b[48 + i] = 1;
            b[56 + i] = back[i];
        }

        return b;
    }

    function startPos() { return { b: initBoard(), t: 1, cr: 15, ep: -1, hm: 0, fm: 1 }; }

    function encB(b)
    {
        var s = "";

        for (var i = 0; i < 64; i++)
        {
            var v = b[i];

            s += v === 0 ? "." : (v > 0 ? UP.charAt(v - 1) : LOW.charAt(-v - 1));
        }

        return s;
    }

    function decB(str)
    {
        var b = [];

        for (var i = 0; i < 64; i++)
        {
            var ch = str.charAt(i);

            if (ch === ".") b.push(0);
            else
            {
                var u = UP.indexOf(ch);

                b.push(u >= 0 ? u + 1 : -(LOW.indexOf(ch) + 1));
            }
        }

        return b;
    }

    function kingSq(b, side)
    {
        var k = side * 6;

        for (var i = 0; i < 64; i++) if (b[i] === k) return i;

        return -1;
    }

    // sq karesi 'by' tarafindan (+1 beyaz, -1 siyah) tehdit ediliyor mu
    function attacked(b, sq, by)
    {
        var r = sq >> 3, c = sq & 7, k, nr, nc, v;
        var pr = r + by;

        if (pr >= 0 && pr < 8)
        {
            if (c > 0 && b[pr * 8 + c - 1] === by) return true;
            if (c < 7 && b[pr * 8 + c + 1] === by) return true;
        }

        var n = by * 2, kg = by * 6, bi = by * 3, qu = by * 5, ro = by * 4;

        for (k = 0; k < 8; k++)
        {
            nr = r + KN[k][0]; nc = c + KN[k][1];

            if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && b[nr * 8 + nc] === n) return true;
        }

        for (k = 0; k < 8; k++)
        {
            nr = r + KG[k][0]; nc = c + KG[k][1];

            if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && b[nr * 8 + nc] === kg) return true;
        }

        for (k = 0; k < 4; k++)
        {
            nr = r + DG[k][0]; nc = c + DG[k][1];

            while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8)
            {
                v = b[nr * 8 + nc];

                if (v !== 0) { if (v === bi || v === qu) return true; break; }

                nr += DG[k][0]; nc += DG[k][1];
            }

            nr = r + OR[k][0]; nc = c + OR[k][1];

            while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8)
            {
                v = b[nr * 8 + nc];

                if (v !== 0) { if (v === ro || v === qu) return true; break; }

                nr += OR[k][0]; nc += OR[k][1];
            }
        }

        return false;
    }

    function addPromos(out, from, to)
    {
        out.push(from | (to << 6) | (5 << 12));
        out.push(from | (to << 6) | (4 << 12));
        out.push(from | (to << 6) | (3 << 12));
        out.push(from | (to << 6) | (2 << 12));
    }

    // sahi kontrol etmeyen (pseudo) hamleler. caps=true -> sadece alis / terfi
    function pseudo(pos, caps)
    {
        var b = pos.b, side = pos.t, out = [];

        for (var i = 0; i < 64; i++)
        {
            var pc = b[i] * side;

            if (pc <= 0) continue;

            var r = i >> 3, c = i & 7, k, nr, nc, to, tg, dirs, d, len;

            if (pc === 1)
            {
                nr = r - side;

                if (nr < 0 || nr > 7) continue;

                var promoRow = (nr === 0 || nr === 7);

                to = nr * 8 + c;

                if (b[to] === 0)
                {
                    if (promoRow) addPromos(out, i, to);
                    else if (!caps)
                    {
                        out.push(i | (to << 6));

                        if (r === (side === 1 ? 6 : 1) && b[to - side * 8] === 0) out.push(i | ((to - side * 8) << 6));
                    }
                }

                for (d = -1; d <= 1; d += 2)
                {
                    nc = c + d;

                    if (nc < 0 || nc > 7) continue;

                    to = nr * 8 + nc;

                    if (b[to] * side < 0)
                    {
                        if (promoRow) addPromos(out, i, to);
                        else out.push(i | (to << 6));
                    }
                    else if (to === pos.ep && b[to] === 0) out.push(i | (to << 6));
                }
            }
            else if (pc === 2 || pc === 6)
            {
                var tbl = pc === 2 ? KN : KG;

                for (k = 0; k < 8; k++)
                {
                    nr = r + tbl[k][0]; nc = c + tbl[k][1];

                    if (nr < 0 || nr > 7 || nc < 0 || nc > 7) continue;

                    to = nr * 8 + nc;
                    tg = b[to];

                    if (tg * side <= 0 && (!caps || tg !== 0)) out.push(i | (to << 6));
                }

                if (pc === 6 && !caps)
                {
                    if (side === 1 && i === 60)
                    {
                        if ((pos.cr & 1) && b[61] === 0 && b[62] === 0 && b[63] === 4 && !attacked(b, 60, -1) && !attacked(b, 61, -1) && !attacked(b, 62, -1)) out.push(60 | (62 << 6));
                        if ((pos.cr & 2) && b[59] === 0 && b[58] === 0 && b[57] === 0 && b[56] === 4 && !attacked(b, 60, -1) && !attacked(b, 59, -1) && !attacked(b, 58, -1)) out.push(60 | (58 << 6));
                    }
                    else if (side === -1 && i === 4)
                    {
                        if ((pos.cr & 4) && b[5] === 0 && b[6] === 0 && b[7] === -4 && !attacked(b, 4, 1) && !attacked(b, 5, 1) && !attacked(b, 6, 1)) out.push(4 | (6 << 6));
                        if ((pos.cr & 8) && b[3] === 0 && b[2] === 0 && b[1] === 0 && b[0] === -4 && !attacked(b, 4, 1) && !attacked(b, 3, 1) && !attacked(b, 2, 1)) out.push(4 | (2 << 6));
                    }
                }
            }
            else
            {
                for (k = 0; k < 8; k++)
                {
                    // 3 fil: yalniz capraz, 4 kale: yalniz duz, 5 vezir: hepsi
                    var isDiag = (KG[k][0] !== 0 && KG[k][1] !== 0);

                    if (pc === 3 && !isDiag) continue;
                    if (pc === 4 && isDiag) continue;

                    nr = r + KG[k][0]; nc = c + KG[k][1];

                    while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8)
                    {
                        to = nr * 8 + nc;
                        tg = b[to];

                        if (tg === 0)
                        {
                            if (!caps) out.push(i | (to << 6));
                        }
                        else
                        {
                            if (tg * side < 0) out.push(i | (to << 6));

                            break;
                        }

                        nr += KG[k][0]; nc += KG[k][1];
                    }
                }
            }
        }

        return out;
    }

    function make(pos, m)
    {
        var from = m & 63, to = (m >> 6) & 63, promo = (m >> 12) & 7;
        var b = pos.b.slice();
        var pc = b[from], side = pos.t, ap = Math.abs(pc);
        var cap = b[to], ep = -1, cr = pos.cr, hm = pos.hm + 1;

        if (ap === 1 || cap !== 0) hm = 0;

        b[to] = pc;
        b[from] = 0;

        if (ap === 1)
        {
            if (to === pos.ep && cap === 0 && (from & 7) !== (to & 7)) b[to + side * 8] = 0;

            if (Math.abs((to >> 3) - (from >> 3)) === 2) ep = (from + to) >> 1;

            if (promo) b[to] = side * promo;
        }
        else if (ap === 6)
        {
            if (Math.abs((to & 7) - (from & 7)) === 2)
            {
                if (to > from) { b[to - 1] = b[to + 1]; b[to + 1] = 0; }
                else { b[to + 1] = b[to - 2]; b[to - 2] = 0; }
            }

            cr &= (side === 1 ? ~3 : ~12);
        }

        if (from === 63 || to === 63) cr &= ~1;
        if (from === 56 || to === 56) cr &= ~2;
        if (from === 7 || to === 7) cr &= ~4;
        if (from === 0 || to === 0) cr &= ~8;

        return { b: b, t: -side, cr: cr, ep: ep, hm: hm, fm: pos.fm + (side === -1 ? 1 : 0) };
    }

    function inCheck(pos) { return attacked(pos.b, kingSq(pos.b, pos.t), -pos.t); }

    function legal(pos)
    {
        var ps = pseudo(pos, false), out = [], side = pos.t, ks = kingSq(pos.b, side);

        for (var i = 0; i < ps.length; i++)
        {
            var m = ps[i];
            var np = make(pos, m);
            var kk = (Math.abs(pos.b[m & 63]) === 6) ? ((m >> 6) & 63) : ks;

            if (!attacked(np.b, kk, -side)) out.push(m);
        }

        return out;
    }

    function perft(pos, depth)
    {
        if (depth === 0) return 1;

        var ms = legal(pos), n = 0;

        for (var i = 0; i < ms.length; i++) n += perft(make(pos, ms[i]), depth - 1);

        return n;
    }

    function sqName(i) { return FILES.charAt(i & 7) + (8 - (i >> 3)); }

    function sanOf(pos, m, list, np)
    {
        var from = m & 63, to = (m >> 6) & 63, promo = (m >> 12) & 7, b = pos.b;
        var pc = Math.abs(b[from]), res = "", i;

        if (pc === 6 && Math.abs((to & 7) - (from & 7)) === 2) res = to > from ? "O-O" : "O-O-O";
        else
        {
            var cap = b[to] !== 0 || (pc === 1 && (from & 7) !== (to & 7));

            if (pc === 1)
            {
                if (cap) res += FILES.charAt(from & 7) + "x";

                res += sqName(to);

                if (promo) res += "=" + LET[promo];
            }
            else
            {
                res += LET[pc];

                var amb = false, sameFile = false, sameRank = false;

                for (i = 0; i < list.length; i++)
                {
                    var o = list[i];

                    if (o === m) continue;
                    if (((o >> 6) & 63) !== to || Math.abs(b[o & 63]) !== pc) continue;

                    amb = true;

                    if (((o & 63) & 7) === (from & 7)) sameFile = true;
                    if (((o & 63) >> 3) === (from >> 3)) sameRank = true;
                }

                if (amb)
                {
                    if (!sameFile) res += FILES.charAt(from & 7);
                    else if (!sameRank) res += String(8 - (from >> 3));
                    else res += sqName(from);
                }

                if (cap) res += "x";

                res += sqName(to);
            }
        }

        if (inCheck(np)) res += (legal(np).length === 0 ? "#" : "+");

        return res;
    }

    // ---------------------------------------------------------------- degerlendirme / arama
    function evaluate(pos)
    {
        var b = pos.b, score = 0, nonPawn = 0, bw = 0, bb = 0, i, v, a;

        for (i = 0; i < 64; i++)
        {
            v = b[i];

            if (v === 0) continue;

            a = v < 0 ? -v : v;

            if (a > 1 && a < 6) nonPawn += VAL[a];
        }

        var eg = nonPawn < 2600;

        for (i = 0; i < 64; i++)
        {
            v = b[i];

            if (v === 0) continue;

            a = v < 0 ? -v : v;

            var white = v > 0;
            var idx = white ? i : (i ^ 56);
            var tbl = a === 6 ? (eg ? KEG : KMG) : PST[a];
            var val = VAL[a] + tbl[idx];

            score += white ? val : -val;

            if (a === 3) { if (white) bw++; else bb++; }
        }

        if (bw >= 2) score += 30;
        if (bb >= 2) score -= 30;

        return pos.t === 1 ? score : -score;
    }

    function orderMoves(pos, moves)
    {
        var b = pos.b, sc = [], i, j;

        for (i = 0; i < moves.length; i++)
        {
            var m = moves[i], from = m & 63, to = (m >> 6) & 63, promo = (m >> 12) & 7;
            var cap = Math.abs(b[to]), s0 = 0;

            if (cap) s0 = 10 * VAL[cap] - VAL[Math.abs(b[from])] / 10 + 1000;
            else if (to === pos.ep && Math.abs(b[from]) === 1 && (from & 7) !== (to & 7)) s0 = 1000 + 900;

            if (promo) s0 += VAL[promo];

            sc[i] = s0;
        }

        for (i = 1; i < moves.length; i++)
        {
            var mv = moves[i], sv = sc[i];

            j = i - 1;

            while (j >= 0 && sc[j] < sv) { moves[j + 1] = moves[j]; sc[j + 1] = sc[j]; j--; }

            moves[j + 1] = mv;
            sc[j + 1] = sv;
        }
    }

    function quiesce(pos, alpha, beta, qd, S)
    {
        S.nodes++;

        if ((S.nodes & 255) === 0 && new Date().getTime() > S.deadline) S.stop = true;
        if (S.stop) return 0;

        var stand = evaluate(pos);

        if (stand >= beta) return stand;
        if (qd >= 6) return stand;
        if (stand > alpha) alpha = stand;

        var side = pos.t, ks = kingSq(pos.b, side);
        var moves = pseudo(pos, true);

        orderMoves(pos, moves);

        for (var i = 0; i < moves.length; i++)
        {
            var m = moves[i], np = make(pos, m);
            var kk = (Math.abs(pos.b[m & 63]) === 6) ? ((m >> 6) & 63) : ks;

            if (attacked(np.b, kk, -side)) continue;

            var sc = -quiesce(np, -beta, -alpha, qd + 1, S);

            if (S.stop) return 0;
            if (sc >= beta) return sc;
            if (sc > alpha) alpha = sc;
        }

        return alpha;
    }

    function negamax(pos, depth, alpha, beta, ply, S)
    {
        S.nodes++;

        if ((S.nodes & 255) === 0 && new Date().getTime() > S.deadline) S.stop = true;
        if (S.stop) return 0;
        if (pos.hm >= 100) return 0;

        var side = pos.t, ks = kingSq(pos.b, side);
        var chk = attacked(pos.b, ks, -side);

        if (chk && ply < 10) depth++;

        if (depth <= 0) return quiesce(pos, alpha, beta, 0, S);

        var moves = pseudo(pos, false);

        orderMoves(pos, moves);

        var best = -INF, any = false;

        for (var i = 0; i < moves.length; i++)
        {
            var m = moves[i], np = make(pos, m);
            var kk = (Math.abs(pos.b[m & 63]) === 6) ? ((m >> 6) & 63) : ks;

            if (attacked(np.b, kk, -side)) continue;

            any = true;

            var sc = -negamax(np, depth - 1, -beta, -alpha, ply + 1, S);

            if (S.stop) return 0;
            if (sc > best) best = sc;
            if (best > alpha) alpha = best;
            if (alpha >= beta) break;
        }

        if (!any) return chk ? -MATE + ply : 0;

        return best;
    }

    // en iyi hamleyi sec (-1: hamle yok)
    function pickMove(pos, cfg)
    {
        var moves = legal(pos), i, d;

        if (moves.length === 0) return -1;
        if (moves.length === 1) return moves[0];

        // acilis: beyazin ilk hamlesi
        if (pos.fm === 1 && pos.t === 1 && pos.cr === 15 && cfg.d >= 2)
        {
            var book = [52 | (36 << 6), 51 | (35 << 6), 62 | (45 << 6), 50 | (34 << 6)];
            var bm = book[Math.floor(Math.random() * book.length)];

            if (moves.indexOf(bm) >= 0) return bm;
        }

        var S = { nodes: 0, stop: false, deadline: new Date().getTime() + cfg.ms };
        var best = moves[0];

        orderMoves(pos, moves);

        for (d = 1; d <= cfg.d; d++)
        {
            var alpha = -INF, curBest = -1, curScore = -INF, list = [];

            for (i = 0; i < moves.length; i++)
            {
                var np = make(pos, moves[i]);
                var sc = -negamax(np, d - 1, -INF, cfg.noise > 0 ? INF : -alpha, 1, S);

                if (S.stop) break;

                if (cfg.noise > 0) sc += Math.floor((Math.random() - 0.5) * 2 * cfg.noise);

                list.push([moves[i], sc]);

                if (sc > curScore) { curScore = sc; curBest = moves[i]; }
                if (sc > alpha) alpha = sc;
            }

            if (S.stop && list.length < moves.length) break;

            best = curBest;

            list.sort(function (a, b) { return b[1] - a[1]; });

            moves = [];

            for (i = 0; i < list.length; i++) moves.push(list[i][0]);

            // ayni puandaki hamleler arasindan rastgele sec (cesitlilik)
            if (cfg.noise === 0)
            {
                var pool = [];

                for (i = 0; i < list.length; i++) if (list[i][1] >= curScore - 3) pool.push(list[i][0]);

                best = pool[Math.floor(Math.random() * pool.length)];
            }

            if (curScore > MATE - 100) break;
        }

        return best;
    }

    // ================================================================ OYUN DURUMU
    function posOf(s) { return { b: decB(s.b), t: s.t, cr: s.cr, ep: s.ep, hm: s.hm, fm: s.fm }; }

    function epUsable(pos)
    {
        if (pos.ep < 0) return false;

        var r = pos.ep >> 3, c = pos.ep & 7, pr = r + pos.t;

        if (pr < 0 || pr > 7) return false;

        return (c > 0 && pos.b[pr * 8 + c - 1] === pos.t) || (c < 7 && pos.b[pr * 8 + c + 1] === pos.t);
    }

    function keyOf(pos) { return encB(pos.b) + pos.t + pos.cr + (epUsable(pos) ? pos.ep : -1); }

    function newState(prev)
    {
        var s = {
            ph: "play", mnu: true, fresh: true, msel: 0,
            mode: 1, me: 1, pm: (prev && prev.pm) || 1, lv: (prev && prev.lv) || 2, th: (prev && prev.th) || 0,
            b: encB(initBoard()), t: 1, cr: 15, ep: -1, hm: 0, fm: 1,
            lm: null, sel: -1, cur: 52, mv: [], keys: [], und: [],
            flip: false, think: false, promo: null, hint: null,
            chk: false, res: "", win: 0, cm: false
        };

        s.keys.push(keyOf(posOf(s)));
        s.msel = s.pm - 1;

        return s;
    }

    function assign(s, n)
    {
        var k;

        for (k in s) if (s.hasOwnProperty(k)) delete s[k];
        for (k in n) if (n.hasOwnProperty(k)) s[k] = n[k];
    }

    function begin(s, mode, me)
    {
        var n = newState(s);

        n.mnu = false;
        n.fresh = false;
        n.mode = mode;
        n.me = me;
        n.pm = mode === 2 ? 3 : (me === 1 ? 1 : 2);
        n.flip = (mode === 1 && me === -1);
        n.cur = n.flip ? 11 : 52;

        assign(s, n);
    }

    function insufficient(b)
    {
        var minors = 0;

        for (var i = 0; i < 64; i++)
        {
            var a = Math.abs(b[i]);

            if (a === 1 || a === 4 || a === 5) return false;
            if (a === 2 || a === 3) minors++;
        }

        return minors <= 1;
    }

    function updateStatus(s)
    {
        var pos = posOf(s), leg = legal(pos), chk = inCheck(pos);
        var last = s.keys[s.keys.length - 1], rep = 0, i;

        s.chk = chk;
        s.ph = "play";
        s.res = "";
        s.win = 0;

        for (i = 0; i < s.keys.length; i++) if (s.keys[i] === last) rep++;

        if (leg.length === 0)
        {
            s.ph = "over";

            if (chk)
            {
                s.win = -s.t;
                s.res = (s.t === 1 ? "Siyah" : "Beyaz") + " kazand\u0131";
                s.res2 = "\u015eAH MAT";
            }
            else { s.res = "PAT"; s.res2 = "Berabere"; }
        }
        else if (s.hm >= 100) { s.ph = "over"; s.res = "Berabere"; s.res2 = "50 hamle kural\u0131"; }
        else if (insufficient(pos.b)) { s.ph = "over"; s.res = "Berabere"; s.res2 = "Yetersiz materyal"; }
        else if (rep >= 3) { s.ph = "over"; s.res = "Berabere"; s.res2 = "3 kez tekrar"; }
    }

    function legalFrom(s, sq)
    {
        var all = legal(posOf(s)), out = [];

        for (var i = 0; i < all.length; i++) if ((all[i] & 63) === sq) out.push(all[i]);

        return out;
    }

    // hamleyi uygular; { cap, chk, over, castle }
    function applyMove(s, m)
    {
        var ps = posOf(s), list = legal(ps), np = make(ps, m);
        var from = m & 63, to = (m >> 6) & 63;
        var cap = ps.b[to] !== 0 || (Math.abs(ps.b[from]) === 1 && (from & 7) !== (to & 7));
        var castle = Math.abs(ps.b[from]) === 6 && Math.abs((to & 7) - (from & 7)) === 2;
        var san = sanOf(ps, m, list, np);

        s.und.push({ b: s.b, t: s.t, cr: s.cr, ep: s.ep, hm: s.hm, fm: s.fm, lm: s.lm, nm: s.mv.length, nk: s.keys.length });

        s.b = encB(np.b);
        s.t = np.t;
        s.cr = np.cr;
        s.ep = np.ep;
        s.hm = np.hm;
        s.fm = np.fm;
        s.lm = [from, to];
        s.mv.push(san);
        s.keys.push(keyOf(np));
        s.sel = -1;
        s.hint = null;
        s.promo = null;

        updateStatus(s);

        return { cap: cap, chk: s.chk, over: s.ph === "over", castle: castle };
    }

    function humanTurn(s)
    {
        return s.ph === "play" && !s.mnu && !s.think && !s.promo && (s.mode === 2 || s.t === s.me);
    }

    function commitStats(p, s)
    {
        if (s.cm || s.ph !== "over") return;

        s.cm = true;

        if (s.mode !== 1) return;

        var st = p.getStates();

        if (s.win === s.me) st.add("ch.win", 1);
        else if (s.win === 0) st.add("ch.draw", 1);
        else st.add("ch.loss", 1);
    }

    function soundFor(p, s, r, byAi)
    {
        if (r.over)
        {
            if (s.win !== 0 && s.mode === 1 && s.win !== s.me) sfx(p, "minecraft:entity.villager.death", 1.0, 0.9);
            else sfx(p, "minecraft:entity.player.levelup", 1.0, 1.0);
        }
        else if (r.chk) sfx(p, "minecraft:block.note.pling", 0.8, 1.7);
        else if (r.cap) sfx(p, "minecraft:block.wood.break", 0.8, byAi ? 0.85 : 1.0);
        else sfx(p, "minecraft:block.wood.place", 0.9, byAi ? 0.85 : 1.1);
    }

    function aiToMove(s) { return s.mode === 1 && s.ph === "play" && !s.mnu && s.t !== s.me; }

    function doMove(p, s, m, evt)
    {
        var r = applyMove(s, m);

        commitStats(p, s);
        soundFor(p, s, r, false);

        if (aiToMove(s)) evt.ai = true;
    }

    function finishPromo(p, s, type, evt)
    {
        var pr = s.promo;

        if (!pr) return;

        var cands = legalFrom(s, pr.f);

        for (var i = 0; i < cands.length; i++)
        {
            if (((cands[i] >> 6) & 63) === pr.t && ((cands[i] >> 12) & 7) === type)
            {
                s.promo = null;
                doMove(p, s, cands[i], evt);

                return;
            }
        }
    }

    function cellAction(p, s, sq, evt)
    {
        s.cur = sq;

        if (!humanTurn(s)) return;

        var b = decB(s.b), pc = b[sq];

        if (s.sel >= 0)
        {
            var cands = legalFrom(s, s.sel), hit = [], i;

            for (i = 0; i < cands.length; i++) if (((cands[i] >> 6) & 63) === sq) hit.push(cands[i]);

            if (hit.length > 0)
            {
                if (hit.length > 1 || ((hit[0] >> 12) & 7) !== 0) { s.promo = { f: s.sel, t: sq }; return; }

                doMove(p, s, hit[0], evt);

                return;
            }
        }

        if (pc * s.t > 0) s.sel = (s.sel === sq) ? -1 : sq;
        else s.sel = -1;
    }

    function doUndo(s, evt)
    {
        if (s.think || s.und.length === 0) return;

        var pops = 1;

        if (s.mode === 1 && s.ph === "play" && s.t === s.me) pops = 2;

        pops = Math.min(pops, s.und.length);

        var u = null;

        while (pops-- > 0) u = s.und.pop();

        s.b = u.b; s.t = u.t; s.cr = u.cr; s.ep = u.ep; s.hm = u.hm; s.fm = u.fm; s.lm = u.lm;
        s.mv.length = u.nm;
        s.keys.length = u.nk;
        s.sel = -1; s.hint = null; s.promo = null; s.cm = false;

        updateStatus(s);

        if (aiToMove(s)) evt.ai = true;
    }

    function chooseMove(s)
    {
        return pickMove(posOf(s), CFG[s.lv]);
    }

    // ================================================================ CIZIM
    function scr(s, i)
    {
        var r = i >> 3, c = i & 7;

        if (s.flip) { r = 7 - r; c = 7 - c; }

        return [BX + c * CS, BY + r * CS];
    }

    function border(g, x, y, w, h, t, col)
    {
        R(g, x, y, w, t, col);
        R(g, x, y + h - t, w, t, col);
        R(g, x, y, t, h, col);
        R(g, x + w - t, y, t, h, col);
    }

    function corners(g, x, y, col)
    {
        R(g, x, y, 9, 3, col); R(g, x, y, 3, 9, col);
        R(g, x + CS - 9, y, 9, 3, col); R(g, x + CS - 3, y, 3, 9, col);
        R(g, x, y + CS - 3, 9, 3, col); R(g, x, y + CS - 9, 3, 9, col);
        R(g, x + CS - 9, y + CS - 3, 9, 3, col); R(g, x + CS - 3, y + CS - 9, 3, 9, col);
    }

    function dot(g, cx, cy, col)
    {
        R(g, cx - 2, cy - 5, 4, 10, col);
        R(g, cx - 3, cy - 4, 6, 8, col);
        R(g, cx - 4, cy - 3, 8, 6, col);
        R(g, cx - 5, cy - 2, 10, 4, col);
    }

    function drawBgPanel(g)
    {
        drawFrame(g, PW, PH, "S A T R A N \u00c7", [0xab47bc, 0xedc22e, 0x66bb6a, 0x26c6da, 0xff7043], 24);

        // tahta cercevesi (ahsap)
        var fx = BX - 7, fy = BY - 7, fs = CS * 8 + 14;

        R(g, fx - 1, fy - 1, fs + 2, fs + 2, C(0xff, 0x0c0805));
        GR(g, fx, fy, fs, fs, C(0xff, 0x6b4a2e), C(0xff, 0x3a2716));
        R(g, fx, fy, fs, 1, C(0xff, 0x9c7650));
        R(g, BX - 3, BY - 3, CS * 8 + 6, CS * 8 + 6, C(0xff, 0x1c130b));

        TX(g, "U geri al \u2022 F \u00e7evir \u2022 T tema \u2022 H ipucu \u2022 R yeni \u2022 Tab ayar \u2022 M men\u00fc", PW / 2, PH - 11, 0x607d8b, 0.5, 0);
    }

    function drawSquares(g, s)
    {
        g.removeAll();

        var th = THEMES[s.th], i;

        for (i = 0; i < 64; i++)
        {
            var p = scr(s, i);
            var dark = (((i >> 3) + (i & 7)) % 2) === 1;
            var col = dark ? th.d : th.l;

            GR(g, p[0], p[1], CS, CS, C(0xff, mix(col, 0xffffff, 0.07)), C(0xff, mix(col, 0x000000, 0.07)));

            var sr = s.flip ? 7 - (i >> 3) : (i >> 3);
            var sc = s.flip ? 7 - (i & 7) : (i & 7);
            var tc = C(0xff, dark ? mix(th.l, th.d, 0.15) : mix(th.d, 0x000000, 0.1));

            if (sr === 7) TX(g, FILES.charAt(i & 7), p[0] + CS - 8, p[1] + CS - 10, tc);
            if (sc === 0) TX(g, String(8 - (i >> 3)), p[0] + 2, p[1] + 2, tc);
        }
    }

    function tint(g, s, sq, col)
    {
        var p = scr(s, sq);

        R(g, p[0], p[1], CS, CS, col);
    }

    function drawHl(g, s)
    {
        g.removeAll();

        var i, p, b = decB(s.b);

        if (s.lm)
        {
            tint(g, s, s.lm[0], C(0x70, 0xf5d442));
            tint(g, s, s.lm[1], C(0x80, 0xf5d442));
        }

        if (s.hint)
        {
            tint(g, s, s.hint[0], C(0x90, 0x40c4ff));
            tint(g, s, s.hint[1], C(0xa0, 0x40c4ff));
        }

        if (s.chk)
        {
            var ks = kingSq(b, s.t);

            if (ks >= 0)
            {
                p = scr(s, ks);
                R(g, p[0], p[1], CS, CS, C(0x80, 0xff1744));
                R(g, p[0] + 4, p[1] + 4, CS - 8, CS - 8, C(0x70, 0xff5252));
                R(g, p[0] + 9, p[1] + 9, CS - 18, CS - 18, C(0x70, 0xff8a80));
            }
        }

        if (s.sel >= 0 && !s.mnu)
        {
            tint(g, s, s.sel, C(0xa0, 0x7cb342));

            var cands = legalFrom(s, s.sel), seen = {};

            for (i = 0; i < cands.length; i++)
            {
                var to = (cands[i] >> 6) & 63;

                if (seen[to]) continue;

                seen[to] = true;
                p = scr(s, to);

                var isCap = b[to] !== 0 || (Math.abs(b[s.sel]) === 1 && (s.sel & 7) !== (to & 7));

                if (isCap) corners(g, p[0], p[1], C(0xe0, 0xe53935));
                else dot(g, p[0] + CS / 2, p[1] + CS / 2, C(0x90, 0x1b5e20));
            }
        }
    }

    function drawSq(g, s, i)
    {
        g.removeAll();

        var pc = decB(s.b)[i];

        if (pc === 0) return;

        var p = scr(s, i);

        R(g, p[0] + 5, p[1] + 25, 20, 3, C(0x38, 0x000000));
        R(g, p[0] + 3, p[1] + 26, 24, 2, C(0x28, 0x000000));
        Sprites.draw(g, pc, p[0] + 1, p[1] + 1, 2);
    }

    function drawTop(g, s)
    {
        g.removeAll();

        if (s.mnu) return;

        if (s.sel >= 0)
        {
            var q = scr(s, s.sel);

            border(g, q[0], q[1], CS, CS, 2, C(0xff, 0xffd740));
        }

        if (s.cur >= 0 && humanTurn(s))
        {
            var p = scr(s, s.cur);

            border(g, p[0] + 1, p[1] + 1, CS - 2, CS - 2, 2, C(0xe0, 0x40c4ff));
        }
    }

    // --- yan panel
    function counts(b)
    {
        var w = [0, 0, 0, 0, 0, 0, 0], k = [0, 0, 0, 0, 0, 0, 0];

        for (var i = 0; i < 64; i++)
        {
            if (b[i] > 0) w[b[i]]++;
            else if (b[i] < 0) k[-b[i]]++;
        }

        return { w: w, b: k };
    }

    // 'side' tarafinin aldigi rakip taslar
    function capturedBy(b, side)
    {
        var init = [0, 8, 2, 2, 2, 1, 1], cn = counts(b), enemy = side === 1 ? cn.b : cn.w;
        var pts = 0, vals = [0, 1, 3, 3, 5, 9, 0];

        for (var t = 5; t >= 1; t--) pts += Math.max(0, init[t] - enemy[t]) * vals[t];

        // okunakli metin: Q R B N P
        var txt = [], names = [0, "P", "N", "B", "R", "Q"];

        for (var u = 5; u >= 1; u--)
        {
            var c = Math.max(0, init[u] - enemy[u]);

            if (c > 0) txt.push(c > 1 ? c + names[u] : names[u]);
        }

        return { text: txt.join(" "), pts: pts };
    }

    function sideName(s, side)
    {
        if (s.mode === 1) return side === s.me ? "Sen" : "Bilgisayar \u2022 " + LV[s.lv - 1];

        return side === 1 ? "Beyaz" : "Siyah";
    }

    function badge(g, x, y, side)
    {
        var edge = side === 1 ? 0x2b1d12 : 0x000000;
        var fill = side === 1 ? 0xf4ead2 : 0x3d3d4a;

        R(g, x + 2, y, 8, 12, C(0xff, edge));
        R(g, x, y + 2, 12, 8, C(0xff, edge));
        R(g, x + 2, y + 1, 8, 10, C(0xff, fill));
        R(g, x + 1, y + 2, 10, 8, C(0xff, fill));
        R(g, x + 3, y + 2, 3, 3, C(0x80, 0xffffff));
    }

    function drawCard(g, s, side, y, b)
    {
        var active = (s.ph === "play" && !s.mnu && s.t === side);

        R(g, PX - 1, y - 1, PWID + 2, 36, C(0xff, active ? 0xffd740 : 0x2a3442));
        GR(g, PX, y, PWID, 34, C(0xff, 0x131b27), C(0xff, 0x0b1019));

        badge(g, PX + 6, y + 5, side);
        TX(g, sideName(s, side), PX + 23, y + 6, active ? 0xffe082 : 0xffffff);

        var capd = capturedBy(b, side), other = capturedBy(b, -side);

        TX(g, capd.text === "" ? "-" : capd.text, PX + 6, y + 21, 0x90a4ae);

        if (capd.pts - other.pts > 0) TX(g, "+" + (capd.pts - other.pts), PX + PWID - 5, y + 21, 0x69f0ae, 1, 0);

        if (active) R(g, PX + PWID - 9, y + 6, 4, 4, C(0xff, 0x69f0ae));
    }

    function drawHud(g, s)
    {
        g.removeAll();

        var b = decB(s.b);
        var topSide = s.flip ? 1 : -1;

        drawCard(g, s, topSide, 38, b);
        drawCard(g, s, -topSide, 244, b);

        // durum kutusu
        var y = 78, col = 0x80d8ff, l1 = "", l2 = "";

        if (s.mnu) { l1 = "Yeni oyun"; l2 = "Bir mod se\u00e7"; col = 0xab47bc; }
        else if (s.ph === "over") { l1 = s.res; l2 = s.res2 || ""; col = 0xffd740; }
        else if (s.think) { l1 = "D\u00fc\u015f\u00fcn\u00fcyor..."; l2 = "Bilgisayar hamle yap\u0131yor"; col = 0xffa726; }
        else if (s.promo) { l1 = "Terfi"; l2 = "Ta\u015f\u0131n\u0131 se\u00e7"; col = 0x69f0ae; }
        else if (s.chk) { l1 = "\u015eAH!"; l2 = "S\u0131ra: " + (s.t === 1 ? "Beyaz" : "Siyah"); col = 0xff5252; }
        else { l1 = "S\u0131ra: " + (s.t === 1 ? "Beyaz" : "Siyah"); l2 = "Hamle " + s.fm; col = 0x80d8ff; }

        R(g, PX - 1, y - 1, PWID + 2, 36, C(0xff, 0x2a3442));
        R(g, PX, y, PWID, 34, C(0xff, 0x0d121b));
        R(g, PX, y, 3, 34, C(0xff, col));
        TX(g, l1, PX + 10, y + 6, col);
        TX(g, l2, PX + 10, y + 20, 0x90a4ae);

        // hamle listesi
        R(g, PX - 1, 117, PWID + 2, 122, C(0xff, 0x2a3442));
        R(g, PX, 118, PWID, 120, C(0xff, 0x0b1019));
        TX(g, "HAMLELER", PX + 6, 122, 0x607d8b);
        R(g, PX + 4, 133, PWID - 8, 1, C(0xff, 0x1d2838));

        var pairs = Math.ceil(s.mv.length / 2), rows = 10;
        var from = Math.max(0, pairs - rows), n, ry = 137;

        if (s.mv.length === 0) TX(g, "Hen\u00fcz hamle yok", PX + 6, ry, 0x455a64);

        for (n = from; n < pairs; n++)
        {
            var wi = n * 2, bi = n * 2 + 1;
            var lastIdx = s.mv.length - 1;

            TX(g, (n + 1) + ".", PX + 6, ry, 0x607d8b);
            TX(g, s.mv[wi], PX + 32, ry, wi === lastIdx ? 0xffd740 : 0xcfd8dc);

            if (bi < s.mv.length) TX(g, s.mv[bi], PX + 84, ry, bi === lastIdx ? 0xffd740 : 0xcfd8dc);

            ry += 10;
        }
    }

    // --- menu yerlesimi (tahta orijinine gore)
    function menuLayout(s)
    {
        var rows = [];

        if (!s.fresh) rows.push("cont");

        rows.push("m1", "m2", "m3", "lv");

        var h = 40 + rows.length * 24 + 30;

        return { rows: rows, h: h, y0: Math.floor((CS * 8 - h) / 2), x0: 16, w: 208 };
    }

    function menuRowY(L, k) { return L.y0 + 34 + k * 24; }

    function menuRowAt(s, x, y)
    {
        var L = menuLayout(s);

        for (var k = 0; k < L.rows.length; k++)
        {
            var ry = menuRowY(L, k);

            if (x >= L.x0 + 4 && x <= L.x0 + L.w - 4 && y >= ry && y <= ry + 20) return k;
        }

        return -1;
    }

    function promoAt(x, y)
    {
        if (y < 102 || y > 146) return -1;

        for (var k = 0; k < 4; k++)
        {
            var px = 22 + k * 52;

            if (x >= px && x <= px + 44) return [5, 4, 3, 2][k];
        }

        return -1;
    }

    function drawOvl(g, s)
    {
        g.removeAll();

        var x, y, k;

        if (s.mnu)
        {
            var L = menuLayout(s);
            var bx = BX + L.x0, by = BY + L.y0;
            var labels = { cont: "Devam et", m1: "Bilgisayar \u2022 Beyaz oyna", m2: "Bilgisayar \u2022 Siyah oyna", m3: "\u0130ki oyuncu" };
            var nums = { cont: "Tab", m1: "1", m2: "2", m3: "3", lv: "" };

            drawBox(g, bx, by, L.w, L.h, 0xab47bc, 0xf6);
            TX(g, "S A T R A N \u00c7", bx + L.w / 2, by + 10, 0xedc22e, 0.5, 0);
            TX(g, "Bir mod se\u00e7", bx + L.w / 2, by + 21, 0x78909c, 0.5, 0);

            for (k = 0; k < L.rows.length; k++)
            {
                var id = L.rows[k], ry = by + 34 + k * 24, sel = (s.msel === k);

                GR(g, bx + 6, ry, L.w - 12, 20, C(0xff, sel ? 0x3b2a52 : 0x16202e), C(0xff, sel ? 0x2a1d3c : 0x0e1520));
                border(g, bx + 6, ry, L.w - 12, 20, 1, C(0xff, sel ? 0xab47bc : 0x2a3442));

                if (id === "lv")
                {
                    TX(g, "Zorluk", bx + 14, ry + 6, 0x90a4ae);
                    TX(g, "<", bx + L.w - 70, ry + 6, 0xedc22e);
                    TX(g, LV[s.lv - 1], bx + L.w - 41, ry + 6, 0xffffff, 0.5, 0);
                    TX(g, ">", bx + L.w - 18, ry + 6, 0xedc22e, 1, 0);
                }
                else
                {
                    TX(g, nums[id], bx + 14, ry + 6, 0xedc22e);
                    TX(g, labels[id], bx + (id === "cont" ? 40 : 28), ry + 6, id === "cont" ? 0x69f0ae : 0xffffff);
                }
            }

            TX(g, "\u2191\u2193 se\u00e7 \u2022 ENTER onayla \u2022 \u2190\u2192 zorluk", bx + L.w / 2, by + L.h - 15, 0x607d8b, 0.5, 0);

            return;
        }

        if (s.promo)
        {
            var side = s.t;

            drawBox(g, BX + 12, BY + 84, 216, 74, 0x69f0ae, 0xf4);
            TX(g, "Terfi: ta\u015f\u0131 se\u00e7  (1 2 3 4)", BX + 120, BY + 92, 0x69f0ae, 0.5, 0);

            for (k = 0; k < 4; k++)
            {
                var kind = [5, 4, 3, 2][k];
                var px = BX + 22 + k * 52, py = BY + 104;

                GR(g, px, py, 44, 40, C(0xff, 0x2a3442), C(0xff, 0x131b27));
                border(g, px, py, 44, 40, 1, C(0xff, 0x607d8b));
                GR(g, px + 4, py + 3, 36, 34, C(0xff, mix(THEMES[s.th].l, 0xffffff, 0.1)), C(0xff, THEMES[s.th].d));
                Sprites.draw(g, side * kind, px + 8, py + 5, 2);
                TX(g, String(k + 1), px + 4, py + 3, 0x37474f);
            }

            return;
        }

        if (s.ph === "over")
        {
            y = BY + 88;

            drawBox(g, BX + 14, y, 212, 64, 0xffd740, 0xf0);
            TX(g, s.res2 || "", BX + 120, y + 9, 0xff5252, 0.5, 0);
            TX(g, s.res, BX + 120, y + 23, 0xffd740, 0.5, 0);
            TX(g, "R yeni oyun \u2022 U geri al \u2022 Tab ayar", BX + 120, y + 43, 0x90a4ae, 0.5, 0);

            return;
        }

        if (s.think)
        {
            R(g, BX + 40, BY + 6, 160, 16, C(0xe8, 0x04090a));
            border(g, BX + 40, BY + 6, 160, 16, 1, C(0xff, 0xffa726));
            TX(g, "Bilgisayar d\u00fc\u015f\u00fcn\u00fcyor...", BX + 120, BY + 11, 0xffa726, 0.5, 0);
        }
    }

    // ================================================================ ARAYUZ
    function render(c, p, s)
    {
        var name = nm(p);
        var ui = mappet.createUI(c, "handler").background();
        var i;

        ui.paused(false);

        drawBgPanel(layer(ui, "bg", PW, PH));
        drawSquares(layer(ui, "sq", PW, PH), s);
        drawHl(layer(ui, "hl", PW, PH), s);

        for (i = 0; i < 64; i++) drawSq(layer(ui, "p" + i, PW, PH), s, i);

        drawTop(layer(ui, "top", PW, PH), s);
        drawHud(layer(ui, "hud", PW, PH), s);
        drawOvl(layer(ui, "ovl", PW, PH), s);

        // fare alani (tahta)
        ui.click().id("board").rx(0.5, BX - PW / 2).ry(0.5, BY - PH / 2).wh(CS * 8, CS * 8);

        var root = ui.getCurrent();

        root.keybind(203, "left", "Sola");
        root.keybind(30, "left", "Sola");
        root.keybind(205, "right", "Saga");
        root.keybind(32, "right", "Saga");
        root.keybind(200, "up", "Yukari");
        root.keybind(17, "up", "Yukari");
        root.keybind(208, "down", "Asagi");
        root.keybind(31, "down", "Asagi");
        root.keybind(28, "ok", "Sec / oyna");
        root.keybind(57, "ok", "Sec / oyna");
        root.keybind(22, "undo", "Geri al");
        root.keybind(19, "restart", "Yeni oyun");
        root.keybind(33, "flip", "Tahtayi cevir");
        root.keybind(20, "theme", "Tema");
        root.keybind(35, "hint", "Ipucu");
        root.keybind(15, "opts", "Ayarlar");
        root.keybind(50, "menu", "Arcade menusu");
        root.keybind(2, "d1", "1");
        root.keybind(3, "d2", "2");
        root.keybind(4, "d3", "3");
        root.keybind(5, "d4", "4");
        root.keybind(16, "d1", "Vezir");
        root.keybind(48, "d3", "Fil");
        root.keybind(49, "d4", "At");

        save(name, s);
        p.openUI(ui);
    }

    function load(name) { return jget("ch.s." + name); }
    function save(name, s) { jset("ch.s." + name, s); }

    function scheduleAi(c, p)
    {
        c.setValue("arcName", nm(p));
        c.scheduleScript("chessAi", 10);
    }

    // sadece degisen karelerle arayuzu guncelle
    function sync(ctx, s, prevB)
    {
        for (var i = 0; i < 64; i++)
        {
            if (prevB.charAt(i) !== s.b.charAt(i))
            {
                var comp = ctx.get("p" + i);

                if (comp) drawSq(comp, s, i);
            }
        }

        drawHl(ctx.get("hl"), s);
        drawTop(ctx.get("top"), s);
        drawHud(ctx.get("hud"), s);
        drawOvl(ctx.get("ovl"), s);
    }

    function open(c, p)
    {
        var name = nm(p);
        var s = load(name);

        if (!s || !s.b) s = newState(null);
        else if (s.ph === "over" && !s.mnu) { s.mnu = true; s.fresh = true; s.msel = (s.pm || 1) - 1; }

        render(c, p, s);

        if (s.think && s.ph === "play") scheduleAi(c, p);
    }

    function menuActivate(p, s, row, x, evt)
    {
        var L = menuLayout(s), id = L.rows[row];

        if (id === "cont") { s.mnu = false; }
        else if (id === "lv")
        {
            var d = (x !== undefined && x < L.x0 + L.w / 2) ? -1 : 1;

            s.lv = clamp(s.lv + d, 1, 3);
        }
        else
        {
            if (id === "m1") begin(s, 1, 1);
            else if (id === "m2") begin(s, 1, -1);
            else begin(s, 2, 1);

            evt.full = true;

            if (aiToMove(s)) evt.ai = true;
        }
    }

    function onKey(p, s, key, evt)
    {
        var d;

        if (s.mnu)
        {
            var L = menuLayout(s);

            if (key === "d1" || key === "d2" || key === "d3")
            {
                var which = { d1: "m1", d2: "m2", d3: "m3" }[key];

                menuActivate(p, s, L.rows.indexOf(which), undefined, evt);
            }
            else if (key === "up") s.msel = (s.msel + L.rows.length - 1) % L.rows.length;
            else if (key === "down") s.msel = (s.msel + 1) % L.rows.length;
            else if (key === "left") s.lv = clamp(s.lv - 1, 1, 3);
            else if (key === "right") s.lv = clamp(s.lv + 1, 1, 3);
            else if (key === "ok") menuActivate(p, s, s.msel, 1, evt);
            else if ((key === "opts") && !s.fresh) s.mnu = false;

            return;
        }

        if (s.promo)
        {
            var map = { d1: 5, d2: 4, d3: 3, d4: 2, restart: 4 };

            if (map[key]) finishPromo(p, s, map[key], evt);

            return;
        }

        if (key === "left" || key === "right" || key === "up" || key === "down")
        {
            var dx = key === "left" ? -1 : (key === "right" ? 1 : 0);
            var dy = key === "up" ? -1 : (key === "down" ? 1 : 0);

            if (s.flip) { dx = -dx; dy = -dy; }

            s.cur = clamp((s.cur >> 3) + dy, 0, 7) * 8 + clamp((s.cur & 7) + dx, 0, 7);
        }
        else if (key === "ok") cellAction(p, s, s.cur, evt);
        else if (key === "undo") doUndo(s, evt);
        else if (key === "restart")
        {
            begin(s, s.mode, s.me);
            evt.full = true;

            if (aiToMove(s)) evt.ai = true;
        }
        else if (key === "flip") { s.flip = !s.flip; evt.full = true; }
        else if (key === "theme") { s.th = (s.th + 1) % THEMES.length; evt.full = true; }
        else if (key === "hint")
        {
            if (humanTurn(s))
            {
                var m = pickMove(posOf(s), CFG_HINT);

                if (m >= 0) s.hint = [m & 63, (m >> 6) & 63];
            }
        }
        else if (key === "opts")
        {
            s.mnu = true;
            s.sel = -1;
            s.msel = 0;
        }
    }

    function onClick(p, s, x, y, btn, evt)
    {
        if (s.mnu)
        {
            var row = menuRowAt(s, x, y);

            if (row >= 0) { s.msel = row; menuActivate(p, s, row, x, evt); }

            return;
        }

        if (s.promo)
        {
            if (btn === 1) { s.promo = null; s.sel = -1; return; }

            var t = promoAt(x, y);

            if (t > 0) finishPromo(p, s, t, evt);

            return;
        }

        if (btn === 1) { s.sel = -1; return; }

        var col = clamp(Math.floor(x / CS), 0, 7), r = clamp(Math.floor(y / CS), 0, 7);
        var sq = s.flip ? (7 - r) * 8 + (7 - col) : r * 8 + col;

        cellAction(p, s, sq, evt);
    }

    function input(c, p, ctx, key, last)
    {
        if (!ctx.get("hud")) return;

        var name = nm(p), s = load(name);

        if (!s) return;

        var prevB = s.b, evt = { full: false, ai: false };

        if (key.length > 0)
        {
            if (key === "menu") { save(name, s); openGame(c, p, "hub"); return; }

            onKey(p, s, key, evt);
        }
        else if (last === "board")
        {
            var x = 0, y = 0, btn = 0;

            try
            {
                var list = ctx.getData().getList("board");

                x = list.getFloat(0);
                y = list.getFloat(1);
                btn = Math.floor(list.getFloat(4));
            }
            catch (err) { return; }

            onClick(p, s, x, y, btn, evt);
        }
        else return;

        if (evt.ai) s.think = true;

        if (evt.full)
        {
            render(c, p, s);

            if (s.think) scheduleAi(c, p);

            return;
        }

        save(name, s);
        sync(ctx, s, prevB);

        if (evt.ai) scheduleAi(c, p);
    }

    function aiMove(c, p)
    {
        var name = nm(p), s = load(name);

        if (!s || !s.think || s.ph !== "play" || s.mnu) { if (s && s.think) { s.think = false; save(name, s); } return; }

        var prevB = s.b;
        var m = chooseMove(s);

        s.think = false;

        if (m >= 0)
        {
            var r = applyMove(s, m);

            commitStats(p, s);

            if (curGame(p) === "ch") soundFor(p, s, r, true);
        }

        save(name, s);

        var ctx = p.getUIContext();

        if (ctx && !ctx.isClosed() && curGame(p) === "ch" && ctx.get("hud"))
        {
            sync(ctx, s, prevB);
            ctx.sendToPlayer();
        }
    }

    return {
        open: open, input: input, aiMove: aiMove, period: 0,
        eng: { startPos: startPos, legal: legal, make: make, perft: perft, pickMove: pickMove, evaluate: evaluate, encB: encB, decB: decB, sanOf: sanOf, inCheck: inCheck }
    };
})();

// =====================================================================
//  OYUN KAYIT DEFTERI + GIRIS NOKTALARI
// =====================================================================
var G = { hub: Hub, br: Breakout, tt: Tetris, g48: Game2048, ch: Chess };

function curGame(p)
{
    var v = mappet.get("arc.cur." + nm(p));

    return (v === null || v === undefined) ? "hub" : String(v);
}

function openGame(c, p, id)
{
    if (!G[id]) id = "hub";

    mappet.set("arc.cur." + nm(p), id);
    G[id].open(c, p);
}

// Arcade menusu
function main(c)
{
    var p = c.getSubject();

    if (!p) return;

    openGame(c, p, "hub");
}

// Dogrudan oyun baslat (isteyen ayri tetikleyicilere baglayabilir)
function breakout(c) { var p = c.getSubject(); if (p) openGame(c, p, "br"); }
function tetris(c) { var p = c.getSubject(); if (p) openGame(c, p, "tt"); }
function oyun2048(c) { var p = c.getSubject(); if (p) openGame(c, p, "g48"); }
function satranc(c) { var p = c.getSubject(); if (p) openGame(c, p, "ch"); }

// Tum arayuz girdileri buraya gelir
function handler(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var g = G[curGame(p)];

    if (!g) return;

    try
    {
        g.input(c, p, ctx, String(ctx.getHotkey()), String(ctx.getLast()));
    }
    catch (err)
    {
        mappet.getLogger().error("ARCADE input hata: " + err);
    }
}

function resolvePlayer(c)
{
    var p = c.getSubject();

    if (!p)
    {
        var name = c.getValue("arcName");

        if (name) p = c.getServer().getPlayer(String(name));
    }

    return p;
}

// Zamanlayicili oyun dongusu (Breakout / Tetris)
function tick(c)
{
    var p = resolvePlayer(c);

    if (!p) return;

    var name = nm(p);
    var gid = String(c.getValue("arcGame"));
    var tok = String(c.getValue("arcTok"));
    var L = jget("arc.loop." + name);

    if (!L || String(L.tok) !== tok || L.g !== gid) return;

    var g = G[gid];
    var keep = false;

    if (g && g.tick && curGame(p) === gid)
    {
        try { keep = g.tick(c, p, p.getUIContext()) === true; }
        catch (err) { mappet.getLogger().error("ARCADE tick hata (" + gid + "): " + err); keep = false; }
    }

    L = jget("arc.loop." + name);

    if (!L || String(L.tok) !== tok) return;

    if (keep)
    {
        L.t = worldTime(p);
        jset("arc.loop." + name, L);
        c.scheduleScript("tick", g.period);
    }
    else
    {
        L.g = "";
        jset("arc.loop." + name, L);
    }
}

// 2048: yeni / birlesen karo vurgusunu kaldir
function fxTick(c)
{
    var p = resolvePlayer(c);

    if (p) Game2048.clearFx(c, p);
}

// Satranc: bilgisayar hamlesi
function chessAi(c)
{
    var p = resolvePlayer(c);

    if (!p) return;

    try { Chess.aiMove(c, p); }
    catch (err) { mappet.getLogger().error("SATRANC hata: " + err); }
}