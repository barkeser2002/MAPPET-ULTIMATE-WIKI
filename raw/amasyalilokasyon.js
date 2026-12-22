// =====================================================================
//  BOLGE KOPYALA / YAPISTIR - Mappet GUI Scripti
//
//  * Scripti calistir -> GUI acilir.
//  * Blok sayisini gir -> "Kopyala": bulundugun noktanin her yonune (X, Y, Z)
//    o kadar blokluk kup seklindeki bolge kopyalanir.
//    Ornek: 10 girersen 21 x 21 x 21 blokluk alan kopyalanir.
//  * "Yapistir": kopyalanan bolge, kopyalarkenki konumuna gore bulundugun
//    noktaya yapistirilir.
//  * Sandik, varil, huni, firin vb. konteynerlerin ICINDEKI ESYALAR da kopyalanir
//    (tile entity verisi tek tek taranip yapistirmada geri yuklenir).
//
//  Pano (kopya) dosyaya da kaydedilir, sunucu yeniden baslasa da kalir.
// =====================================================================

var MAX_RADIUS = 50;     // Girilebilecek en buyuk blok sayisi
var PLACE_AIR = true;    // true: yapistirirken hedefteki bloklarin ustune hava da yazilir (birebir kopya)
var BUDGET = 20000;      // Sandik taramasinda tick basina taranan blok (sunucuyu dondurmamak icin)
var DIR = "mappet_bolge"; // Pano dosyalarinin klasoru (oyun/sunucu klasorunde)

var S = "\u00a7";

var TXT = {
    title:   "B\u00f6lge Kopyala",
    ask:     "Blok say\u0131s\u0131 (merkezden her y\u00f6ne)",
    copy:    "Kopyala",
    paste:   "Yap\u0131\u015ft\u0131r",
    close:   "Kapat"
};

// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
function msg(p, text)
{
    p.send(S + "6[B\u00f6lge] " + S + "f" + text);
}

function safe(n) { return String(n).replace(/[^A-Za-z0-9_]/g, "_"); }

function metaKey(n)  { return "bk_meta_" + safe(n); }
function jobKey(n)   { return "bk_job_" + safe(n); }
function runKey(n)   { return "bk_run_" + safe(n); }
function schemName(n) { return "bolge_" + safe(n); }
function jsonPath(n) { return DIR + "/" + safe(n) + ".json"; }

function fileWrite(path, text)
{
    try
    {
        var Files = Java.type("java.nio.file.Files");
        var Paths = Java.type("java.nio.file.Paths");
        var Str = Java.type("java.lang.String");

        Files.createDirectories(Paths.get(DIR));
        Files.write(Paths.get(path), new Str(text).getBytes("UTF-8"));

        return true;
    }
    catch (e) { return false; }
}

function fileRead(path)
{
    try
    {
        var Files = Java.type("java.nio.file.Files");
        var Paths = Java.type("java.nio.file.Paths");
        var Str = Java.type("java.lang.String");
        var p = Paths.get(path);

        if (!Files.exists(p)) return null;

        return String(new Str(Files.readAllBytes(p), "UTF-8"));
    }
    catch (e) { return null; }
}

// Panoyu (meta + sandik verileri) hem hafizaya hem dosyaya yazar
function saveClip(name, meta)
{
    var json = JSON.stringify(meta);

    mappet.set(metaKey(name), json);
    fileWrite(jsonPath(name), json);
}

function loadClip(name)
{
    var raw = mappet.get(metaKey(name));

    if (raw == null) raw = fileRead(jsonPath(name));
    if (raw == null) return null;

    try { return JSON.parse(String(raw)); }
    catch (e) { return null; }
}

function clipText(name)
{
    var clip = loadClip(name);

    if (clip == null) return "Pano bo\u015f";
    if (!clip.done) return "Taran\u0131yor... (sand\u0131klar kopyalan\u0131yor)";

    return "Panoda: " + clip.w + " x " + clip.h + " x " + clip.d + " blok, " + clip.tiles.length + " konteyner/tile";
}

// ---------------------------------------------------------------------
//  GUI
// ---------------------------------------------------------------------
function main(c)
{
    var p = c.getSubject();
    if (!p.isPlayer()) return;

    var ui = mappet.createUI(c, "handler").background();

    var title = ui.label("[l" + TXT.title + "[r");
    title.rxy(0.5, 0.5).ry(0.5, -70).wh(240, 20).anchor(0.5);
    title.labelAnchor(0.5);

    var ask = ui.label(TXT.ask);
    ask.rxy(0.5, 0.5).ry(0.5, -45).wh(240, 14).anchor(0.5);
    ask.labelAnchor(0.5);

    var box = ui.textbox("10", 3).id("sayi").tooltip("1 - " + MAX_RADIUS);
    box.rxy(0.5, 0.5).ry(0.5, -22).wh(200, 20).anchor(0.5);

    var copy = ui.button(TXT.copy).id("kopyala");
    copy.rxy(0.5, 0.5).ry(0.5, 4).wh(200, 20).anchor(0.5);

    var paste = ui.button(TXT.paste).id("yapistir");
    paste.rxy(0.5, 0.5).ry(0.5, 28).wh(200, 20).anchor(0.5);

    var status = ui.label(clipText(p.getName())).id("durum");
    status.rxy(0.5, 0.5).ry(0.5, 56).wh(300, 14).anchor(0.5);
    status.labelAnchor(0.5);

    var close = ui.button(TXT.close).id("kapat");
    close.rxy(0.5, 0.5).ry(0.5, 80).wh(200, 20).anchor(0.5);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var last = ctx.getLast();

    if (last === "kapat")
    {
        p.closeUI();
        return;
    }

    if (last === "kopyala")
    {
        var r = parseInt("" + ctx.getData().getString("sayi"), 10);

        if (isNaN(r) || r < 1)
        {
            msg(p, S + "c1 ile " + MAX_RADIUS + " aras\u0131nda bir say\u0131 gir.");
            return;
        }
        if (r > MAX_RADIUS)
        {
            r = MAX_RADIUS;
            msg(p, S + "eMaksimum " + MAX_RADIUS + " olabilir, " + MAX_RADIUS + " kullan\u0131l\u0131yor.");
        }

        kopyalaBaslat(c, p, r);
    }
    else if (last === "yapistir")
    {
        yapistir(c, p);
    }

    try { ctx.get("durum").label(clipText(p.getName())); } catch (e) { }
}

// ---------------------------------------------------------------------
//  KOPYALA
// ---------------------------------------------------------------------
function kopyalaBaslat(c, p, r)
{
    var name = p.getName();
    var pos = p.getPosition();
    var px = Math.floor(pos.x);
    var py = Math.floor(pos.y);
    var pz = Math.floor(pos.z);

    var x1 = px - r, x2 = px + r;
    var z1 = pz - r, z2 = pz + r;
    var y1 = Math.max(0, py - r);
    var y2 = Math.min(255, py + r);

    var world = p.getWorld();

    // 1) Bloklari Mappet'in schematic sistemiyle kopyala (hizli) ve dosyaya kaydet
    try
    {
        var schem = world.createSchematic();
        schem.loadFromWorld(x1, y1, z1, x2, y2, z2).saveToFile(schemName(name));
    }
    catch (e)
    {
        msg(p, S + "cBloklar kopyalanamad\u0131: " + e);
        return;
    }

    // 2) Sandik/varil vb. icin tarama isi olustur (tick tick taranir)
    var meta = {
        r: r,
        w: x2 - x1 + 1,
        h: y2 - y1 + 1,
        d: z2 - z1 + 1,
        dy: py - y1,      // kopyalarkenki konumun bolgenin tabanina uzakligi
        tiles: [],
        done: false
    };
    saveClip(name, meta);

    var job = { x1: x1, y1: y1, z1: z1, x2: x2, y2: y2, z2: z2, cx: x1, cy: y1, cz: z1, tiles: [] };
    mappet.set(jobKey(name), JSON.stringify(job));

    msg(p, S + "eBloklar kopyaland\u0131 (" + meta.w + "x" + meta.h + "x" + meta.d + "). Sand\u0131klar taran\u0131yor...");

    // Zaten calisan bir tarama dongusu yoksa baslat
    if (!mappet.get(runKey(name)))
    {
        mappet.set(runKey(name), true);
        c.scheduleScript("tarama", 1);
    }
}

// Tile entity (sandik, varil, huni, firin...) taramasi - her tick BUDGET kadar blok
function tarama(c)
{
    var p = c.getSubject();
    var name = "";

    try
    {
        name = p.getName();

        var raw = mappet.get(jobKey(name));

        if (raw == null)
        {
            mappet.set(runKey(name), false);
            return;
        }

        var job = JSON.parse(String(raw));
        var world = p.getWorld();
        var left = BUDGET;

        while (left > 0 && job.cy <= job.y2)
        {
            if (world.hasTileEntity(job.cx, job.cy, job.cz))
            {
                var te = world.getTileEntity(job.cx, job.cy, job.cz);

                if (te != null)
                {
                    job.tiles.push({
                        x: job.cx - job.x1,
                        y: job.cy - job.y1,
                        z: job.cz - job.z1,
                        d: String(te.getData().stringify())
                    });
                }
            }

            left--;
            job.cx++;

            if (job.cx > job.x2)
            {
                job.cx = job.x1;
                job.cz++;

                if (job.cz > job.z2)
                {
                    job.cz = job.z1;
                    job.cy++;
                }
            }
        }

        if (job.cy > job.y2)
        {
            // Bitti
            var meta = loadClip(name);

            if (meta != null)
            {
                meta.tiles = job.tiles;
                meta.done = true;
                saveClip(name, meta);
            }

            mappet.set(jobKey(name), "");
            mappet.set(runKey(name), false);
            msg(p, S + "aKopyalama tamamland\u0131! " + job.tiles.length + " konteyner/tile kaydedildi.");
            return;
        }

        mappet.set(jobKey(name), JSON.stringify(job));
        c.scheduleScript("tarama", 1);
    }
    catch (e)
    {
        try { mappet.set(runKey(name), false); } catch (e2) { }
        try { p.send(S + "c[B\u00f6lge] Tarama hatas\u0131: " + e); } catch (e3) { }
    }
}

// ---------------------------------------------------------------------
//  YAPISTIR
// ---------------------------------------------------------------------
function yapistir(c, p)
{
    var name = p.getName();
    var clip = loadClip(name);

    if (clip == null)
    {
        msg(p, S + "cPano bo\u015f! \u00d6nce bir b\u00f6lge kopyala.");
        return;
    }
    if (!clip.done)
    {
        msg(p, S + "eSand\u0131k taramas\u0131 h\u00e2l\u00e2 s\u00fcr\u00fcyor, birka\u00e7 saniye bekle.");
        return;
    }

    var pos = p.getPosition();
    var px = Math.floor(pos.x);
    var py = Math.floor(pos.y);
    var pz = Math.floor(pos.z);

    // Kopyalarkenki konum, bolgede ayni yere denk gelecek sekilde yapistir
    var bx = px - clip.r;
    var by = py - clip.dy;
    var bz = pz - clip.r;

    var world = p.getWorld();

    try
    {
        var schem = world.createSchematic();
        schem.loadFromFile(schemName(name)).place(bx, by, bz, true, PLACE_AIR);
    }
    catch (e)
    {
        msg(p, S + "cBloklar yap\u0131\u015ft\u0131r\u0131lamad\u0131: " + e);
        return;
    }

    // Konteyner icerikleri
    var ok = 0;

    for (var i = 0; i < clip.tiles.length; i++)
    {
        var t = clip.tiles[i];
        var tx = bx + t.x;
        var ty = by + t.y;
        var tz = bz + t.z;

        try
        {
            var data = mappet.createCompound(t.d);

            // Tile verisi icindeki koordinatlari yeni konuma cevir
            data.setInt("x", tx);
            data.setInt("y", ty);
            data.setInt("z", tz);

            if (world.hasTileEntity(tx, ty, tz))
            {
                world.getTileEntity(tx, ty, tz).setData(data);
            }
            else
            {
                world.setTileEntity(tx, ty, tz, world.getBlock(tx, ty, tz), data);
            }
            ok++;
        }
        catch (e2) { }
    }

    msg(p, S + "aYap\u0131\u015ft\u0131r\u0131ld\u0131! " + S + "f" + clip.w + "x" + clip.h + "x" + clip.d + " blok, "
        + ok + "/" + clip.tiles.length + " konteyner i\u00e7eri\u011fiyle.");
}