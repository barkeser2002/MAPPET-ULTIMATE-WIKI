// =====================================================================
//  ATARI BREAKOUT v2  -  Mappet script oyunu
//  Script adi: atari_breakout   (sonuna .js yazma)
//
//  main(c) -> oyunu acar (trigger / item / komut blogu / tusa bagla)
//
//  Kontroller:  A D / ok tuslari = hareket (basdikca hizlanir)
//               S / asagi ok = fren    SPACE = firlat / devam
//               P = duraklat   R = bastan basla   M = Arcade menusu
//
//  v2 yenilikleri:
//   - KASMA GIDERILDI: ekran 5 katmana bolundu (arka plan / tuglalar /
//     oynayan nesneler / skor paneli / yazilar). Her tick sadece top ve
//     raket gonderilir; skor ve tuglalar sadece degisince guncellenir.
//   - Zirhli tuglalar (2 vurus), 8 farkli seviye deseni
//   - Guc kapsulleri: G = genis raket, Y = yavas top, C = ekstra can
//   - Can kaybinda kirmizi flas, daha guzel raket / top / parcacik
//
//  Turkce karakterler \u kodlariyla yazildi, dosya kodlamasi fark etmez.
// =====================================================================

var HUB = "arcade";                  // Arcade menu scriptinin adi

// ---------------------------------------------------------------- sabitler
var PW = 340, PH = 262;              // panel boyutu
var FW = 308, FH = 196;              // oyun alani
var FX = 16, FY = 40;                // oyun alaninin panel icindeki konumu

var COLS = 10, ROWS = 7;
var BW = 28, BH = 8, GAP = 2;        // tugla boyutu
var BX0 = 4, BY0 = 24;               // tugla bolgesi baslangici (alan icinde)

var PADW = 44, PADW_WIDE = 70, PADH = 5, PADY = FH - 18;
var BALL = 4;

var MAXV = 5.8, IMPULSE = 2.6, FRICTION = 0.9;

var ROWC = [0xff5252, 0xff9800, 0xffd740, 0x9ccc65, 0x26c6da, 0x5c6bc0, 0xab47bc];
var ROWPTS = [7, 6, 5, 4, 3, 2, 1];

var PU_COL = { G: 0x29b6f6, Y: 0x66bb6a, C: 0xef5350 };

// ---------------------------------------------------------------- yardimcilar
function C(alpha, rgb) { return (alpha << 24) | rgb; }

function pad(n) { return ("000000" + Math.floor(n)).slice(-6); }

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

function sfx(p, id, vol, pitch)
{
    var pos = p.getPosition();

    p.playSound(id, pos.x, pos.y, pos.z, vol, pitch);
}

function load(name)
{
    var raw = mappet.get("br.s." + name);

    if (raw === null || raw === undefined) return null;

    try { return JSON.parse(String(raw)); }
    catch (e) { return null; }
}

function save(name, s)
{
    mappet.set("br.s." + name, JSON.stringify(s));
}

function gnum(key)
{
    var v = mappet.get(key);

    return (v === null || v === undefined) ? 0 : Number(v);
}

function commitHi(p, s)
{
    var st = p.getStates();

    if (s.sc > st.getNumber("br.hi")) st.setNumber("br.hi", s.sc);

    s.hi = Math.max(s.hi, s.sc);
}

function pw(s) { return s.we > 0 ? PADW_WIDE : PADW; }

function spd(s) { return s.sp * (s.se > 0 ? 0.78 : 1); }

// ---------------------------------------------------------------- oyun durumu
// '0' = bos, '1' = normal tugla, '2' = zirhli tugla (2 vurus)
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

function baseSpeed(lv)
{
    return Math.min(5.2, 2.8 + 0.28 * (lv - 1));
}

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

// ---------------------------------------------------------------- fizik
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

    // zirhli tugla: once zirh kirilir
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

    // guc kapsulu dusur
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
        // yatay hareket
        var nx = s.bx + dx;

        if (nx < 0) { nx = 0; s.vx = -s.vx; dx = -dx; ev.wall = true; }
        else if (nx + BALL > FW) { nx = FW - BALL; s.vx = -s.vx; dx = -dx; ev.wall = true; }

        var hit = brickAt(s, nx, s.by);

        if (hit >= 0) { hitBrick(s, hit, ev); s.vx = -s.vx; dx = -dx; }
        else s.bx = nx;

        // dikey hareket
        var ny = s.by + dy;

        if (ny < 0) { ny = 0; s.vy = -s.vy; dy = -dy; ev.wall = true; }

        hit = brickAt(s, s.bx, ny);

        if (hit >= 0) { hitBrick(s, hit, ev); s.vy = -s.vy; dy = -dy; }
        else s.by = ny;

        // raket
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

    // raket
    s.px = clamp(s.px + s.pv, 0, FW - w);

    if (s.px <= 0 || s.px >= FW - w) s.pv = 0;

    s.pv *= FRICTION;

    if (Math.abs(s.pv) < 0.05) s.pv = 0;

    // guc suresi
    if (s.we > 0) { s.we--; if (s.we === 0) { ev.hud = true; s.px = clamp(s.px, 0, FW - PADW); } }
    if (s.se > 0) { s.se--; if (s.se === 0) ev.hud = true; }
    if (s.fl > 0) s.fl--;

    // parcaciklar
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

    // guc kapsulleri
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
        // top izi
        s.tr.push([s.bx, s.by]);

        if (s.tr.length > 3) s.tr.shift();

        physics(s, ev);
        normalize(s);
    }

    var nowDirty = (s.ph === "play") || s.px !== px0 || s.pts.length > 0 || s.pu.length > 0 || s.fl > 0;

    ev.dirty = nowDirty || s.dd === 1;
    s.dd = nowDirty ? 1 : 0;
}

// ---------------------------------------------------------------- cizim
// Katman 1 (statik): arka plan
function drawBg(g)
{
    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf8, 0x090d12));
    g.gradient(0, 0, PW, 28, C(0xff, 0x1d2b36), C(0xf8, 0x090d12));

    // Atari seritleri
    var stripes = [0xd84a3a, 0xe8843a, 0xe8c63a, 0x58b858, 0x4a78d8];

    for (var i = 0; i < stripes.length; i++) g.rect(0, 28 + i, PW, 1, C(0xff, stripes[i]));

    // oyun alani cercevesi
    g.rect(FX - 3, FY - 3, FW + 6, FH + 6, C(0xff, 0x546e7a));
    g.rect(FX - 3, FY - 3, FW + 6, 2, C(0xff, 0xcfd8dc));
    g.gradient(FX, FY, FW, FH, C(0xff, 0x05080f), C(0xff, 0x0c1424));

    // ince izgara
    for (var x = 0; x <= FW; x += 28) g.rect(FX + x, FY, 1, FH, C(0x10, 0x80d8ff));
}

// Katman 2: tuglalar (sadece tugla kirilinca guncellenir)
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
            g.rect(x, y, BW, BH, C(0xff, 0xcfd8dc));
            g.rect(x + 2, y + 2, BW - 4, BH - 4, C(0xff, ROWC[r]));
            g.rect(x, y + BH - 1, BW, 1, C(0xff, 0x78909c));
        }
        else
        {
            g.gradient(x, y, BW, BH, C(0xff, 0xffffff), C(0xff, ROWC[r]));
            g.rect(x, y + BH - 1, BW, 1, C(0x70, 0x000000));
        }
    }
}

// Katman 3: oynayan nesneler (her tick) - kucuk tutuldu
function drawDyn(g, s)
{
    g.removeAll();

    if (s.fl > 0) g.rect(FX, FY, FW, FH, C(Math.min(0x70, s.fl * 0x12), 0xff1744));

    // top izi
    for (var t = 0; t < s.tr.length; t++)
    {
        g.rect(FX + Math.round(s.tr[t][0]), FY + Math.round(s.tr[t][1]), BALL, BALL, C(0x18 + t * 0x18, 0xffffff));
    }

    // raket
    var w = pw(s);
    var px = FX + Math.round(s.px), py = FY + PADY;

    g.rect(px - 1, py - 1, w + 2, PADH + 2, C(s.we > 0 ? 0x70 : 0x40, 0x40c4ff));
    g.gradient(px, py, w, PADH, C(0xff, 0xe1f5fe), C(0xff, 0x0288d1));
    g.rect(px + Math.floor(w / 2) - 1, py, 2, PADH, C(0xff, 0xffffff));

    // top
    var bx = FX + Math.round(s.bx), by = FY + Math.round(s.by);

    g.rect(bx - 1, by - 1, BALL + 2, BALL + 2, C(0x60, 0xffffff));
    g.rect(bx, by, BALL, BALL, C(0xff, 0xffffff));

    // parcaciklar
    for (var i = 0; i < s.pts.length; i++)
    {
        var q = s.pts[i];

        g.rect(FX + Math.round(q.x), FY + Math.round(q.y), 2, 2, C(Math.min(0xff, q.life * 22), q.c));
    }

    // guc kapsulleri
    for (var j = 0; j < s.pu.length; j++)
    {
        var u = s.pu[j];
        var ux = FX + Math.round(u.x) - 7, uy = FY + Math.round(u.y) - 4;

        g.rect(ux, uy, 14, 8, C(0xff, PU_COL[u.t]));
        g.rect(ux, uy, 14, 1, C(0x80, 0xffffff));
        g.text(u.t, ux + 7, uy + 1, 0xffffff, 0.5, 0);
    }
}

// Katman 4: skor paneli (sadece degisince guncellenir)
function drawHud(g, s)
{
    g.removeAll();

    var hi = Math.max(s.hi, s.sc);

    g.text("SKOR " + pad(s.sc), 14, 10, 0xffe082);
    g.text("SEV\u0130YE " + s.lv + "  \u2022  REKOR " + pad(hi), PW / 2, 10, 0x80d8ff, 0.5, 0);

    var hearts = "";

    for (var h = 0; h < s.li; h++) hearts += "\u2665 ";

    g.text(hearts, PW - 12, 10, 0xff5252, 1, 0);
    g.text("A D hareket \u2022 S dur \u2022 SPACE f\u0131rlat \u2022 P ara \u2022 M men\u00fc", 14, FY + FH + 9, 0x607d8b);

    var fx = "";

    if (s.we > 0) fx += "GEN\u0130\u015e " + Math.ceil(s.we / 20) + "s  ";
    if (s.se > 0) fx += "YAVA\u015e " + Math.ceil(s.se / 20) + "s  ";
    if (s.cb >= 4) fx += "KOMB\u0130 x" + (1 + Math.floor(s.cb / 4));

    if (fx !== "") g.text(fx, PW - 12, FY + FH + 9, 0xffd740, 1, 0);
}

// Katman 5: yazilar / ekranlar (sadece faz degisince guncellenir)
function drawOvl(g, s)
{
    g.removeAll();

    var hi = Math.max(s.hi, s.sc);

    if (s.ph === "ready")
    {
        g.text("SPACE ile f\u0131rlat", FX + FW / 2, FY + FH - 52, 0xffffff, 0.5, 0);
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

    g.rect(x - 1, y - 1, w + 2, h + 2, C(0x80, color));
    g.rect(x, y, w, h, C(0xee, 0x04090a));
    g.rect(x, y, w, 2, C(0xff, color));
    g.rect(x, y + h - 2, w, 2, C(0xff, color));
    g.text(title, FX + FW / 2, y + 9, color, 0.5, 0);

    for (var i = 0; i < lines.length; i++)
    {
        g.text(lines[i], FX + FW / 2, y + 26 + i * 12, 0xcfd8dc, 0.5, 0);
    }
}

// Katman 6 (statik): CRT scanline + vinyet
function drawCrt(g)
{
    for (var y = 0; y < FH; y += 4) g.rect(FX, FY + y, FW, 1, C(0x1c, 0x000000));

    g.gradient(FX, FY, FW, 18, C(0x55, 0x000000), C(0x00, 0x000000));
    g.gradient(FX, FY + FH - 18, FW, 18, C(0x00, 0x000000), C(0x55, 0x000000));
    g.gradient(FX, FY, 18, FH, C(0x55, 0x000000), C(0x00, 0x000000), true);
    g.gradient(FX + FW - 18, FY, 18, FH, C(0x00, 0x000000), C(0x55, 0x000000), true);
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

    var bricks = layer(ui, "bricks");
    var dyn = layer(ui, "dyn");
    var ovl = layer(ui, "ovl");
    var hud = layer(ui, "hud");

    drawBricks(bricks, s);
    drawDyn(dyn, s);
    drawOvl(ovl, s);
    drawHud(hud, s);
    drawCrt(layer(ui, "crt"));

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

// ---------------------------------------------------------------- giris noktasi
function main(c)
{
    var p = c.getSubject();

    if (!p) return;

    var name = String(p.getName());
    var hi = Math.floor(p.getStates().getNumber("br.hi"));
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
        if (s.ph === "play" || s.ph === "ready") { s.pp = s.ph; s.ph = "pause"; }

        commitHi(p, s);
        save(name, s);
        p.executeScript(HUB);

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

    // sadece degisen katmanlari guncelle
    drawDyn(ctx.get("dyn"), s);

    if (fresh) drawBricks(ctx.get("bricks"), s);

    if (fresh || s.ph !== phBefore)
    {
        drawOvl(ctx.get("ovl"), s);
        drawHud(ctx.get("hud"), s);
    }

    ensureLoop(c, p, s);
}

// ---------------------------------------------------------------- oyun dongusu
function ensureLoop(c, p, s)
{
    if (s.ph !== "ready" && s.ph !== "play") return;

    var name = String(p.getName());
    var now = p.getWorld().getTotalTime();

    // dongu 4 tick'ten uzun suredir calismiyorsa yeniden baslat
    if (now - gnum("br.beat." + name) > 4)
    {
        c.setValue("brName", name);
        mappet.set("br.beat." + name, now);
        c.scheduleScript("tick", 1);
    }
}

function tick(c)
{
    var p = c.getSubject();

    if (!p)
    {
        var nm = c.getValue("brName");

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
        if (s.ph === "play" || s.ph === "ready")
        {
            s.pp = s.ph;
            s.ph = "pause";
        }

        commitHi(p, s);
        save(name, s);

        return;
    }

    if (s.ph !== "ready" && s.ph !== "play") return;

    try
    {
        var ev = {};

        mappet.set("br.beat." + name, p.getWorld().getTotalTime());
        advance(s, ev);

        // sesler
        if (ev.paddle) sfx(p, "minecraft:block.note.hat", 0.8, 1.0);

        if (ev.brick !== undefined) sfx(p, "minecraft:block.note.pling", 0.7, 0.7 + (ROWS - 1 - ev.brick) * 0.25);
        else if (ev.armor) sfx(p, "minecraft:block.anvil.hit", 0.35, 1.8);
        else if (ev.wall) sfx(p, "minecraft:block.note.basedrum", 0.5, 1.6);

        if (ev.power) sfx(p, "minecraft:entity.experience_orb.pickup", 0.8, 1.2);

        var ovl = false;

        // can kaybi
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
            // seviye bitti: kalan can basina bonus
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
    }
    catch (err)
    {
        mappet.getLogger().error("ATARI BREAKOUT hata: " + err);

        return;
    }

    if (s.ph === "ready" || s.ph === "play") c.scheduleScript("tick", 1);
}