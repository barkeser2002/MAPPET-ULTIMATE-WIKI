// =====================================================================
//  S İ M B İ Y O T  v2  -  Mappet script          (script adı: symbiote)
//
//  main(c)   : simbiyotun kontrol paneli (tetikleyiciye bunu bağla)
//  panel(c)  : panel butonları
//  tick(c)   : aura / kontrol / yetenek döngüsü (kendi kendini zamanlar)
//
//  Modlar:
//   BAĞ      -> konak kendi karakterini kullanır, aura + güçlenme
//   KONTROL  -> simbiyot spectator'da uçar, konak onu takip eder
//  Yetenekler:
//   KARANLIK DALGA -> yakındaki oyuncuları iter
//   ÖFKE           -> geçici güç artışı, kızıl aura
//   FISILDA        -> konağa özel mesaj (sadece o duyar)
// =====================================================================

// ------------------------- AYARLAR -----------------------------------
var QUALITY = 2;               // 1 = hafif (düşük TPS/çok oyuncu), 2 = normal, 3 = ağır görsel
var RANGE = 8;                 // bağ kurma menzili (blok)
var LEASH = 14;                // kontrol modunda simbiyot en fazla bu kadar uzaklaşabilir
var TICK = 1;                  // döngü aralığı (tick)
var INTRO = 60;                // sızma animasyonu (tick)
var NORMAL_MODE = "survival";  // bırakınca simbiyotun döneceği oyun modu
var WAVE_RANGE = 6;            // karanlık dalga menzili
var CD_WAVE = 200;             // dalga bekleme süresi (tick, 200 = 10 sn)
var RAGE_TIME = 300;           // öfke süresi (tick, 300 = 15 sn)
var CD_RAGE = 1200;            // öfke bekleme süresi (tick, 1200 = 60 sn)
var WHISPERS_ON = true;        // konak arada rastgele fısıltı duysun mu
var WHISPERS = [
    "Hissediyor musun? Güçlüsün...",
    "Bizimle gel...",
    "Artık yalnız değilsin.",
    "Onlar zayıf. Biz değiliz.",
    "Sessiz ol... dinle...",
    "Kanında akıyorum."
];

// renkler (0..1 RGB)
var C_BASE = [0.32, 0.0, 0.55];   // mor
var C_DARK = [0.05, 0.0, 0.10];   // siyaha yakın
var C_HOT  = [0.80, 0.02, 0.10];  // kızıl (kontrol / öfke)
var C_EYE  = [0.90, 0.65, 1.00];  // gözler

// ------------------------- DURUM -------------------------------------
var bonds = {};   // simbiyotAdı -> { host, mode, t, rage, cdWave, cdRage }
var looping = false;

// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
function toArr(l)
{
    var a = [];
    if (l === null || l === undefined) return a;
    if (l.length !== undefined) { for (var i = 0; i < l.length; i++) a.push(l[i]); }
    else { for (var j = 0; j < l.size(); j++) a.push(l.get(j)); }
    return a;
}

function find(c, name)
{
    var list = toArr(c.getServer().getEntities("@a[name=" + name + "]"));
    return list.length > 0 ? list[0] : null;
}

function rel(v) { return "~" + v.toFixed(2); }

// normal parçacık (e'nin konumuna göre)
function fx(e, name, dx, dy, dz, vx, vy, vz, speed, count)
{
    e.executeCommand("particle " + name + " " + rel(dx) + " " + rel(dy) + " " + rel(dz)
        + " " + vx + " " + vy + " " + vz + " " + speed + " " + count);
}

// renkli parçacık (RGB)
function cfx(e, dx, dy, dz, col)
{
    e.executeCommand("particle mobSpell " + rel(dx) + " " + rel(dy) + " " + rel(dz)
        + " " + col[0] + " " + col[1] + " " + col[2] + " 1 0");
}

function snd(e, sound, vol, pitch, radius)
{
    e.executeCommand("playsound minecraft:" + sound + " hostile @a[r=" + radius + "] ~ ~ ~ " + vol + " " + pitch);
}

function sndSelf(e, sound, vol, pitch)
{
    e.executeCommand("playsound minecraft:" + sound + " ambient @s ~ ~ ~ " + vol + " " + pitch);
}

function title(e, text, sub, color)
{
    e.executeCommand("title @s times 10 50 15");
    e.executeCommand('title @s subtitle {"text":"' + sub + '","color":"gray","italic":true}');
    e.executeCommand('title @s title {"text":"' + text + '","color":"' + color + '","bold":true}');
}

function actionbar(e, selector, json)
{
    e.executeCommand("title " + selector + " actionbar " + json);
}

function clean(txt)
{
    return String(txt).replace(/\\/g, "").replace(/"/g, "'");
}

function secs(ticks) { return Math.ceil(ticks / 20); }

// dışa doğru genişleyen halka
function burst(e, speed, n, col)
{
    for (var i = 0; i < n; i++)
    {
        var a = i / n * 6.2832;
        fx(e, "largesmoke", 0, 0.2, 0, Math.cos(a), 0.05, Math.sin(a), speed * 0.3, 0);
        fx(e, "witchMagic", 0, 0.6, 0, Math.cos(a), 0.1, Math.sin(a), speed * 0.25, 0);
    }
}

function solid(w, x, y, z)
{
    var X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
    return w.getBlock(X, Y, Z).hasCollision(w, X, Y, Z);
}

function free(w, x, y, z)
{
    return !solid(w, x, y, z) && !solid(w, x, y + 1, z);
}

function dist2(a, b)
{
    return (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) + (a.z - b.z) * (a.z - b.z);
}

// ---------------------------------------------------------------------
//  PANEL
// ---------------------------------------------------------------------
function btn(ui, label, id, rx, ry, w, ax, color)
{
    var b = ui.button(label).id(id);

    b.rxy(rx, ry).wh(w, 18).anchor(ax, 0.5);
    b.background(color);
}

function main(c)
{
    var s = c.getSubject();

    if (!s.isPlayer()) return;

    var ui = mappet.createUI(c, "panel").background();

    var head = ui.label("[l[5S İ M B İ Y O T[r").id("head");
    head.rxy(0.5, 0.20).wh(230, 20).anchor(0.5);
    head.labelAnchor(0.5);

    var inf = ui.label(info(s)).id("info");
    inf.rxy(0.5, 0.26).wh(230, 20).anchor(0.5);
    inf.labelAnchor(0.5);

    btn(ui, "Bağ Kur", "bond", 0.495, 0.33, 112, 1, 0x4a1a7a);
    btn(ui, "Ayrıl", "leave", 0.505, 0.33, 112, 0, 0x5a1a1a);
    btn(ui, "Kontrol Al / Bırak", "control", 0.495, 0.40, 112, 1, 0x6a1040);
    btn(ui, "Öfke", "rage", 0.505, 0.40, 112, 0, 0x8a1010);
    btn(ui, "Karanlık Dalga", "wave", 0.495, 0.47, 112, 1, 0x2a2a6b);
    btn(ui, "Durumu Yenile", "refresh", 0.505, 0.47, 112, 0, 0x333333);

    var tb = ui.textbox().id("whisper").tooltip("Konağa fısılda...");
    tb.rxy(0.5, 0.55).wh(230, 18).anchor(0.5);
    tb.maxLength(120);

    btn(ui, "Fısılda", "say", 0.5, 0.62, 230, 0.5, 0x3b1d6b);

    var st = ui.label("[7Hazır.").id("status");
    st.rxy(0.5, 0.70).wh(260, 20).anchor(0.5);
    st.labelAnchor(0.5);

    s.openUI(ui);
}

function info(s)
{
    var b = bonds[s.getName()];

    if (!b) return "[7Bağ yok.";

    var t = "[5Konak: [f" + b.host + " [7| " + (b.mode === 1 ? "[4KONTROL" : "[5BAĞ");

    if (b.rage > 0) t += " [c[lÖFKE";
    if (b.cdWave > 0) t += " [7| Dalga " + secs(b.cdWave) + "s";
    if (b.cdRage > 0 && b.rage <= 0) t += " [7| Öfke " + secs(b.cdRage) + "s";

    return t;
}

function panel(c)
{
    var s = c.getSubject();
    var ctx = s.getUIContext();
    var last = ctx.getLast();
    var msg = "";

    if (last === "bond") msg = infect(c, s);
    else if (last === "leave") msg = release(c, s);
    else if (last === "control") msg = toggleControl(c, s);
    else if (last === "rage") msg = toggleRage(c, s);
    else if (last === "wave") msg = darkWave(c, s);
    else if (last === "say") msg = whisper(c, s, ctx.getData().getString("whisper"));
    else if (last === "refresh") msg = "[7Yenilendi.";

    ctx.get("info").label(info(s));
    if (msg !== "") ctx.get("status").label(msg);
}

// ---------------------------------------------------------------------
//  BAĞ KUR / AYRIL
// ---------------------------------------------------------------------
function infect(c, s)
{
    var name = s.getName();

    if (bonds[name]) return "[cZaten bir konağın var.";

    var sp = s.getPosition();
    var best = null;
    var bestD = RANGE * RANGE;
    var list = toArr(c.getServer().getEntities("@a[name=!" + name + "]"));

    for (var i = 0; i < list.length; i++)
    {
        var e = list[i];

        if (e.getDimension() !== s.getDimension()) continue;

        var d = dist2(e.getPosition(), sp);

        if (d < bestD) { bestD = d; best = e; }
    }

    if (best === null) return "[cYakında (" + RANGE + " blok) oyuncu yok.";

    for (var k in bonds)
    {
        if (bonds[k].host === best.getName()) return "[cO oyuncu zaten enfekte.";
    }

    bonds[name] = { host: best.getName(), mode: 0, t: 0, rage: 0, cdWave: 0, cdRage: 0 };

    if (!looping)
    {
        looping = true;
        c.scheduleScript("tick", TICK);
    }

    return "[5" + best.getName() + "[r içine sızıyorsun...";
}

function release(c, s)
{
    var name = s.getName();
    var b = bonds[name];

    if (!b) return "[cBağlı bir konağın yok.";

    var host = find(c, b.host);

    if (b.mode === 1) c.executeCommand("gamemode " + NORMAL_MODE + " " + name);

    if (host !== null)
    {
        var hp = host.getPosition();

        cleanHost(host);
        burst(host, 1.2, 24);
        snd(host, "entity.ghast.scream", 0.4, 0.5, 20);
        title(host, "BAĞ KOPTU", "Soğukluk çekiliyor...", "gray");
        s.setPosition(hp.x + 1.5, hp.y, hp.z);
    }

    delete bonds[name];

    return "[7Konaktan ayrıldın.";
}

function cleanHost(host)
{
    host.unlockRotation();
    host.executeCommand("effect @s speed 0");
    host.executeCommand("effect @s strength 0");
    host.executeCommand("effect @s resistance 0");
    host.executeCommand("effect @s jump_boost 0");
}

// ---------------------------------------------------------------------
//  KONTROL / ÖFKE / DALGA / FISILTI
// ---------------------------------------------------------------------
function ready(b)
{
    if (!b) return "[cÖnce bir konağa bağlan.";
    if (b.t <= INTRO) return "[7Bağ henüz kurulmadı...";
    return "";
}

function toggleControl(c, s)
{
    var name = s.getName();
    var b = bonds[name];
    var err = ready(b);

    if (err !== "") return err;

    var host = find(c, b.host);

    if (host === null) return "[cKonak bulunamadı.";

    if (b.mode === 0)
    {
        b.mode = 1;
        c.executeCommand("gamemode spectator " + name);
        title(host, "KONTROL SENDE DEĞİL", "Bedenin artık sana ait değil...", "dark_red");
        snd(host, "entity.enderdragon.growl", 0.6, 0.6, 24);
        burst(host, 1.4, 24);

        return "[4Konağı yönlendiriyorsun. Uç, o seni takip eder.";
    }

    b.mode = 0;
    host.unlockRotation();

    var hp = host.getPosition();

    c.executeCommand("gamemode " + NORMAL_MODE + " " + name);
    s.setPosition(hp.x, hp.y, hp.z);
    title(host, "KONTROL GERİ GELDİ", "Ama o hâlâ içinde...", "dark_purple");
    burst(host, 0.8, 16);

    return "[5Kontrolü bıraktın. Bağ sürüyor.";
}

function toggleRage(c, s)
{
    var b = bonds[s.getName()];
    var err = ready(b);

    if (err !== "") return err;
    if (b.rage > 0) return "[cÖfke zaten aktif.";
    if (b.cdRage > 0) return "[cÖfke hazır değil: " + secs(b.cdRage) + " sn";

    var host = find(c, b.host);

    if (host === null) return "[cKonak bulunamadı.";

    b.rage = RAGE_TIME;
    b.cdRage = CD_RAGE + RAGE_TIME;

    title(host, "Ö F K E", "Kan kaynıyor...", "dark_red");
    snd(host, "entity.enderdragon.growl", 0.7, 0.5, 28);
    burst(host, 1.8, 32);

    return "[4Öfke başladı (" + secs(RAGE_TIME) + " sn).";
}

function darkWave(c, s)
{
    var b = bonds[s.getName()];
    var err = ready(b);

    if (err !== "") return err;
    if (b.cdWave > 0) return "[cDalga hazır değil: " + secs(b.cdWave) + " sn";

    var host = find(c, b.host);

    if (host === null) return "[cKonak bulunamadı.";

    b.cdWave = CD_WAVE;

    snd(host, "entity.generic.explode", 0.5, 0.5, 28);
    burst(host, 2.4, 40);

    // yer halkası
    for (var i = 0; i < 24; i++)
    {
        var a = i / 24 * 6.2832;
        fx(host, "largesmoke", Math.cos(a), 0.1, Math.sin(a), Math.cos(a), 0.0, Math.sin(a), 0.5, 0);
    }

    var hp = host.getPosition();
    var list = toArr(c.getServer().getEntities("@a"));
    var hit = 0;

    for (var j = 0; j < list.length; j++)
    {
        var t = list[j];
        var n = t.getName();

        if (n === b.host || n === s.getName()) continue;
        if (t.getDimension() !== host.getDimension()) continue;

        var tp = t.getPosition();
        var dx = tp.x - hp.x, dz = tp.z - hp.z;
        var d = Math.sqrt(dx * dx + dz * dz);

        if (d > WAVE_RANGE) continue;
        if (d < 0.1) { dx = 1; dz = 0; d = 1; }

        t.addMotion(dx / d * 1.1, 0.45, dz / d * 1.1);
        c.executeCommand("effect " + n + " slowness 2 1 true");
        c.executeCommand("effect " + n + " nausea 4 0 true");
        t.executeCommand('title @s actionbar {"text":"Karanlık bir güç seni itti!","color":"dark_purple","bold":true}');
        hit++;
    }

    return "[5Karanlık Dalga! (" + hit + " kişi etkilendi)";
}

function whisper(c, s, text)
{
    var b = bonds[s.getName()];

    if (!b) return "[cÖnce bir konağa bağlan.";
    if (text === null || text === undefined || text === "") return "[cBir şeyler yaz.";

    var host = find(c, b.host);

    if (host === null) return "[cKonak bulunamadı.";

    var msg = clean(text);

    c.executeCommand('tellraw ' + b.host + ' [{"text":"Simbiyot » ","color":"dark_purple","bold":true},'
        + '{"text":"' + msg + '","color":"light_purple","italic":true}]');
    sndSelf(host, "entity.elder_guardian.ambient", 0.4, 0.5);
    cfx(host, 0, 1.8, 0, C_EYE);

    return "[5Fısıldadın.";
}

// ---------------------------------------------------------------------
//  ANA DÖNGÜ
// ---------------------------------------------------------------------
function tick(c)
{
    var keys = Object.keys(bonds);

    for (var i = 0; i < keys.length; i++) step(c, keys[i], bonds[keys[i]]);

    if (Object.keys(bonds).length > 0) c.scheduleScript("tick", TICK);
    else looping = false;
}

function step(c, sName, b)
{
    var sym = find(c, sName);
    var host = find(c, b.host);

    // biri oyundan çıktıysa bağı temizle
    if (sym === null || host === null)
    {
        if (host !== null) cleanHost(host);
        if (sym !== null && b.mode === 1) c.executeCommand("gamemode " + NORMAL_MODE + " " + sName);

        delete bonds[sName];
        return;
    }

    b.t++;

    if (b.cdWave > 0) b.cdWave--;
    if (b.cdRage > 0) b.cdRage--;

    if (b.rage > 0)
    {
        b.rage--;

        if (b.rage === 0)
        {
            title(host, "ÖFKE SÖNDÜ", "Nabzın yavaşlıyor...", "gray");
            burst(host, 0.6, 14);
        }
    }

    if (b.t <= INTRO)
    {
        intro(sym, host, b.t);
        return;
    }

    var n = b.t - INTRO;
    var rage = b.rage > 0;
    var hot = rage || b.mode === 1;

    if (n % 2 === 0) aura(host, n, hot);
    if (b.mode === 1) drive(sym, host, n);
    if (n % 20 === 0) buffs(host, b.mode, rage);
    if (n % 40 === 10) awareness(host, sName, hot);
    if (n % 24 === 0 || n % 24 === 5) sndSelf(host, "block.note.basedrum", hot ? 0.9 : 0.5, 0.6);

    if (WHISPERS_ON && b.mode === 0 && n % 300 === 150)
    {
        var w = WHISPERS[Math.floor(Math.random() * WHISPERS.length)];

        actionbar(host, "@s", '{"text":"' + w + '","color":"dark_purple","italic":true}');
    }
}

// ---------------------------------------------------------------------
//  SIZMA ANİMASYONU
// ---------------------------------------------------------------------
function intro(sym, host, t)
{
    if (t === 1)
    {
        title(host, "BİR ŞEY İÇİNE SIZIYOR", "Soğuk... çok soğuk...", "dark_purple");
        snd(host, "entity.elder_guardian.curse", 0.6, 0.5, 20);
        host.executeCommand("effect @s slowness 3 3 true");
        host.executeCommand("effect @s blindness 2 0 true");
        host.executeCommand("effect @s nausea 4 0 true");
    }

    if (t % 2 !== 0) return;

    var prog = t / INTRO;
    var sp = sym.getPosition();
    var hp = host.getPosition();
    var dx = sp.x - hp.x, dy = sp.y - hp.y, dz = sp.z - hp.z;

    // simbiyot dumana dönüşüp konağa akıyor
    for (var q = 0; q < 3; q++)
    {
        fx(sym, "largesmoke", (Math.random() - 0.5) * 0.8, Math.random() * 1.8, (Math.random() - 0.5) * 0.8, 0, 0.03, 0, 0.02, 1);
    }

    for (var k = 0; k < 6; k++)
    {
        var f = ((t * 0.035) + k / 6) % 1;
        var wob = Math.sin(t * 0.4 + k * 1.7) * 0.25;

        cfx(host, dx * (1 - f) + wob, dy * (1 - f) + 1.0 + Math.abs(wob), dz * (1 - f) - wob, C_DARK);
    }

    // konağın etrafında toplanan spiral
    var r = 3.2 * (1 - prog) + 0.3;

    for (var arm = 0; arm < 3; arm++)
    {
        var a = t * 0.28 + arm * 2.094;
        var h = 0.2 + prog * 1.4;

        fx(host, "largesmoke", Math.cos(a) * r, h, Math.sin(a) * r, 0, 0, 0, 0, 1);
        cfx(host, Math.cos(a + 0.5) * r, h + 0.3, Math.sin(a + 0.5) * r, C_BASE);
    }

    if (t === INTRO)
    {
        title(host, "SİMBİYOT", "Artık ikiniz birsiniz.", "dark_purple");
        snd(host, "entity.wither.spawn", 0.35, 0.6, 24);
        burst(host, 1.0, 28);
        burst(sym, 0.7, 14);
    }
}

// ---------------------------------------------------------------------
//  AURA
// ---------------------------------------------------------------------
function aura(host, n, hot)
{
    var col = hot ? C_HOT : C_BASE;
    var pulse = 1.5 + Math.sin(n * 0.08) * 0.2;

    // 1) yerde dönen rün halkası
    var pts = 4 + QUALITY * 3;

    for (var i = 0; i < pts; i++)
    {
        var a = n * (hot ? 0.07 : 0.04) + i * (6.2832 / pts);

        cfx(host, Math.cos(a) * pulse, 0.08, Math.sin(a) * pulse, col);
    }

    // 2) yükselen sarmal
    var arms = hot ? 4 : 3;

    for (var m = 0; m < arms; m++)
    {
        var ang = n * (hot ? 0.25 : 0.15) + m * (6.2832 / arms);
        var h = ((n * 0.03) + m * 0.5) % 2.0;
        var r = 0.75 + Math.sin(n * 0.1 + m) * 0.12;

        fx(host, "witchMagic", Math.cos(ang) * r, h, Math.sin(ang) * r, 0, 0, 0, 0, 1);
    }

    // 3) omuzlardan kıvrılan siyah dokunaçlar
    tendrils(host, n, hot);

    // 4) duman telleri
    fx(host, "largesmoke", (Math.random() - 0.5) * 0.8, 0.2 + Math.random() * 1.6, (Math.random() - 0.5) * 0.8, 0, 0.02, 0, 0.01, 1);

    // 5) parlayan gözler
    eyes(host, hot);

    // 6) sıcak modda ek efektler
    if (hot)
    {
        fx(host, "dragonbreath", (Math.random() - 0.5) * 0.6, 0.1 + Math.random() * 1.8, (Math.random() - 0.5) * 0.6, 0, 0.04, 0, 0.02, 1);
        fx(host, "magicCrit", (Math.random() - 0.5) * 0.4, 1.7, (Math.random() - 0.5) * 0.4, 0, 0, 0, 0.1, 2);
    }

    // 7) periyodik nabız
    if (n % 20 === 0) burst(host, hot ? 0.6 : 0.35, 10);
}

function tendrils(host, n, hot)
{
    var count = 1 + QUALITY + (hot ? 2 : 0);
    var segs = 3 + QUALITY;

    for (var i = 0; i < count; i++)
    {
        var base = i * 6.2832 / count + n * 0.03;

        for (var k = 1; k <= segs; k++)
        {
            var s = k / segs;
            var ang = base + Math.sin(n * 0.11 + i) * 0.9 * s;
            var rr = 0.35 + s * (1.0 + 0.25 * Math.sin(n * 0.17 + i * 2));
            var yy = 1.25 + s * 0.9 * Math.sin(n * 0.13 + i) + s * 0.35;

            cfx(host, Math.cos(ang) * rr, yy, Math.sin(ang) * rr, k === segs ? (hot ? C_HOT : C_BASE) : C_DARK);
        }
    }
}

function eyes(host, hot)
{
    var yaw = host.getYaw() * 0.017453;
    var fxv = -Math.sin(yaw), fzv = Math.cos(yaw);
    var rx = Math.cos(yaw), rz = Math.sin(yaw);
    var y = host.isSneaking() ? 1.27 : 1.62;
    var col = hot ? C_HOT : C_EYE;

    for (var side = -1; side <= 1; side += 2)
    {
        cfx(host, fxv * 0.28 + rx * 0.14 * side, y, fzv * 0.28 + rz * 0.14 * side, col);
    }
}

// ---------------------------------------------------------------------
//  GÜÇLER
// ---------------------------------------------------------------------
function buffs(host, mode, rage)
{
    var lv = rage ? 2 : (mode === 1 ? 1 : 0);

    host.executeCommand("effect @s speed 3 " + lv + " true");
    host.executeCommand("effect @s strength 3 " + lv + " true");

    if (mode === 1 || rage)
    {
        host.executeCommand("effect @s resistance 3 1 true");
        host.executeCommand("effect @s jump_boost 3 1 true");
    }
}

// ---------------------------------------------------------------------
//  YAKINDAKİLER HİSSEDER
// ---------------------------------------------------------------------
function awareness(host, sName, hot)
{
    var sel = "@a[r=" + (hot ? 16 : 10) + ",name=!" + host.getName() + ",name=!" + sName + "]";
    var text = hot
        ? '{"text":"Gözleri kızıl parlıyor... o artık kendisi değil!","color":"dark_red","bold":true}'
        : '{"text":"Havada ağır, karanlık bir his var...","color":"dark_purple","italic":true}';

    actionbar(host, sel, text);
    host.executeCommand("playsound minecraft:entity.wither.ambient hostile " + sel + " ~ ~ ~ 0.25 0.5");
}

// ---------------------------------------------------------------------
//  KONTROL MODU: simbiyot spectator'da uçar, konak onu takip eder
// ---------------------------------------------------------------------
function drive(sym, host, n)
{
    var sp = sym.getPosition();
    var hp = host.getPosition();
    var dx = sp.x - hp.x;
    var dy = sp.y - hp.y;
    var dz = sp.z - hp.z;
    var d = Math.sqrt(dx * dx + dz * dz);

    // tasma
    if (d > LEASH || Math.abs(dy) > LEASH)
    {
        sym.setPosition(hp.x, hp.y + 1.5, hp.z);
        return;
    }

    // bakış yönü simbiyotun
    var r = sym.getRotations();
    host.lockRotation(r.y, r.x, r.z);

    // bağ ipi
    if (n % 2 === 0)
    {
        for (var f = 0.15; f < 1.0; f += 0.17)
        {
            cfx(host, dx * f, dy * f + 1.0 + Math.sin(n * 0.3 + f * 6) * 0.15, dz * f, C_HOT);
        }
    }

    if (d > 0.6)
    {
        var stp = Math.min(d - 0.4, 0.28);
        var nx = hp.x + dx / d * stp;
        var nz = hp.z + dz / d * stp;
        var w = host.getWorld();
        var y = hp.y;

        if (!free(w, nx, y, nz))
        {
            if (dy > 0.5 && free(w, nx, y + 1, nz)) y += 1;   // basamak çık
            else return;                                       // duvar
        }

        host.setPosition(nx, y, nz);
    }
}