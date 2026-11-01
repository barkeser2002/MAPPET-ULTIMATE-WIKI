// =====================================================================
//  KOSMA SILUETI / KLON IZI  +  ITEM MENUSU   (Mappet 1.12.2 - Nashorn)
// ---------------------------------------------------------------------
//  ITEM KULLANIMI (Gojo item'i gibi):
//    • SAG TIK          -> siluet AC / KAPA (toggle)
//    • EGIL + SAG TIK   -> ayar menusu (Mappet UI)
//
//  ESSENTIALS /speed ILE CALISIR:
//    Varsayilan tetik = SPRINT BAYRAGI (hiz sayisi degil). Boylece /speed 1
//    de olsan /speed 10 da olsan DUZ YURURKEN siluet cikmaz, kostugunda cikar.
//    Yogunluk ise oyuncunun kendi TAVAN hizina gore otomatik kalibre olur:
//    hizli kostukca iz siklasir, yavaslayinca seyrelir. /speed degerini
//    degistirince kendini ~10 sn icinde yeni tavana gore ayarlar.
//
//    Referans (vanilla, blok/tick):  egilme 0.07 • YURUME 0.216 • sprint 0.28
//    Eski surumdeki 0.13 esigi bu yuzden yururken de tetikleniyordu.
//
//  KILIK SECIMI:
//    Menudeki 3D onizlemeye TIKLA -> Blockbuster morph secici acilir.
//    Sectigin morph siluet olarak kullanilir (kendi morphundan bagimsiz).
//    "Kendi kiligim" butonu secimi birakir, tekrar senin morphuna doner.
//
//  SAYDAMLIK:
//    Blockbuster 1.12.2 model morph NBT'sinde (Pose -> P/R/S/F) gercek alfa
//    alani YOK. Bu yuzden saydamlik iki katmanli uygulanir:
//      1) NBT denemesi : morph kopyasina Color(ARGB)+Opacity yazilir. Senin
//                        Blockbuster surumun destekliyorsa gercek saydamlik.
//      2) Seyreltme    : desteklemiyorsa bile her siluet, saydamlik oranina
//                        gore bazi karelerde cizilmez -> gozle solgun/hayalet
//                        bir iz. %100'de seyreltme kapalidir (net kopya).
//
//  MAPPET GUI KURULUMU:
//    1) saves/<DUNYA>/mappet/scripts/klon_siluet.js olarak kaydet.
//    2) Custom Item -> "On Right Click" -> bu script, entry function = "main".
//    3) Komut:  /mp script exec @s klon_siluet.js
//               /mp script exec @s klon_siluet.js menu    (sadece menu)
//               /mp script exec @s klon_siluet.js kapat   (zorla kapat)
// =====================================================================

// --------------------- SABIT (menude olmayan) AYARLAR ----------------
var MOVE_EPS     = 0.06;   // bunun altinda "duruyor" sayilir (sprint bayragi takili kalsa bile)
var TP_GUARD     = 3.0;    // bundan hizli sicrama = teleport, o tick atlanir
var PEAK_BASE    = 0.40;   // kalibrasyon tabani (vanilla sprint ustu)
var PEAK_DECAY   = 0.995;  // olculen tavan hizin sonme orani (yavas dususu)
var GHOST_MIN    = 1;      // en yavasta bir karede kac siluet
var LIFE_MIN     = 4;      // en yavasta siluet omru (tick)
var STEP_SLOW    = 2;      // yavasken kac tick'te bir siluet birakilsin
var Y_OFFSET     = 0.0;    // siluet yukseklik kaydirmasi
var USE_PITCH    = false;  // true -> siluet kafa acisiyla egilir (kotu durur)
var MORPH_SYNC   = 10;     // kac tick'te bir morph tazelensin
var PARTICLE_N   = 2;
var TOGGLE_SOUND = true;

// ------------------------ MENUDEN AYARLANANLAR -----------------------
// CFG_VER degistirilirse tum ayarlar varsayilana doner.
var CFG_VER = 2;

var OPTS = [
    { id:"ghost", st:"sil_ghost", def:3,    min:1,    max:10,  step:1,    dec:0,
      name:"§bYogunluk",  suf:" siluet",
      tip:"§b§lYogunluk\n§7Tavan hizinda bir karede kac siluet birakilsin.\n§8Yavasladikca otomatik 1'e duser." },

    { id:"life",  st:"sil_life",  def:11,   min:3,    max:40,  step:1,    dec:0,
      name:"§aIz omru",   suf:" tick",
      tip:"§a§lIz omru\n§7Siluet kac tick ekranda kalsin (20 tick = 1 sn).\n§8Uzun deger = arkanda uzun kuyruk." },

    { id:"alpha", st:"sil_alpha", def:100,  min:10,   max:100, step:5,    dec:0,
      name:"§dSaydamlik", suf:" %",
      tip:"§d§lSaydamlik\n§7100 = tam gorunur net kopya.\n§7Dusuk = solgun hayalet iz.\n§8Blockbuster alfayi desteklemiyorsa\n§8seyreltme ile ayni his verilir." },

    { id:"min",   st:"sil_min",   def:0.45, min:0.05, max:2.00, step:0.05, dec:2,
      name:"§eHiz esigi", suf:" b/tick",
      tip:"§e§lHiz esigi\n§7SADECE 'Hiz' ve 'Sprint+Hiz' tetiginde kullanilir.\n§8vanilla: yurume 0.22 • sprint 0.28\n§8/speed ile bu degerler katlanir —\n§8'Hiz goster' ile olcup ayarla." },

    { id:"range", st:"sil_range", def:64,   min:16,   max:128, step:8,    dec:0,
      name:"§7Gorus",     suf:" blok",
      tip:"§7§lGorus mesafesi\n§7Kac blok uzaktaki oyuncular siluetleri gorsun." }
];

var FLAGS = [
    { id:"face",  st:"sil_face",  name:"Yone bak",
      tip:"§f§lYone bak\n§7ACIK: siluet gittigin yone bakar.\n§7KAPALI: siluet senin bakisini kopyalar." },

    { id:"debug", st:"sil_debug", name:"Hiz goster",
      tip:"§f§lHiz goster\n§7Action bar'da anlik hiz / tavan / siluet sayisi.\n§8Essentials /speed ile esik ayarlarken kullan." }
];

// Tetik modlari
var MODES = [
    { n:"§aSprint",        d:"Sadece sprint (CTRL) sirasinda. /speed degerinden bagimsiz — yururken ASLA cikmaz." },
    { n:"§eHiz",           d:"Sadece 'Hiz esigi' ustunde. Elytra / ucus / at icin." },
    { n:"§bSprint + Hiz",  d:"Hem sprint basili hem esik asilmis olmali (en sikisi)." }
];

// 1.12.2 partikul isimleri (yanlis isim sessizce calismaz!)
var PARTS = [
    { p:"",           n:"§8Yok" },
    { p:"cloud",      n:"§fBulut" },
    { p:"largesmoke", n:"§8Duman" },
    { p:"portal",     n:"§5Portal" },
    { p:"witchMagic", n:"§dBuyu" },
    { p:"endRod",     n:"§bEnd Rod" },
    { p:"flame",      n:"§6Alev" }
];

var PRESETS = {
    hafif:   { ghost:1, life:6,  alpha:55,  min:0.60, part:0, mode:0 },
    normal:  { ghost:3, life:11, alpha:100, min:0.45, part:0, mode:0 },
    yogun:   { ghost:5, life:18, alpha:85,  min:0.40, part:1, mode:0 },
    delilik: { ghost:8, life:30, alpha:70,  min:0.30, part:1, mode:0 }
};

var ST_ON    = "sil_aktif";
var ST_RUN   = "sil_run";
var ST_ALIVE = "sil_alive";   // dongu kalp atisi (reload sonrasi kilitlenmesin)
var ST_PART  = "sil_part";
var ST_MODE  = "sil_mode";
var ST_KILIK = "sil_kilik";   // secili siluet morph'u (NBT string), "" = kendi morphun

// =====================================================================
//  ENTRY
// =====================================================================
function main(c)
{
    var p = getPlayer(c);
    if (!p) return;

    ensureCfg(p.getStates());

    if (isSneaking(p)) openMenu(c);   // EGIL + SAG TIK -> menu
    else               toggle(c, p);  // DUZ SAG TIK    -> ac/kapa
}

function menu(c)  { var p = getPlayer(c); if (p) { ensureCfg(p.getStates()); openMenu(c); } }
function kapat(c) { var p = getPlayer(c); if (p) stop(p, p.getStates()); }

// =====================================================================
//  AC / KAPA
// =====================================================================
function toggle(c, p)
{
    var st = p.getStates();

    if (st.getNumber(ST_ON) === 1 && isLoopAlive(st)) { stop(p, st); return false; }

    var runId = st.getNumber(ST_RUN) + 1;

    st.setNumber(ST_ON, 1);
    st.setNumber(ST_RUN, runId);
    st.setNumber(ST_ALIVE, nowMs());

    p.send("§d[Siluet] §faktif §7— tetik: " + MODES[modeIdx(st)].n + "§7. §8(egil+sag tik = ayarlar)");
    sound(p, "minecraft:entity.endermen.teleport", 0.6, 1.45);

    startLoop(c, p, runId);
    return true;
}

function stop(p, st)
{
    st.setNumber(ST_ON, 0);
    st.setNumber(ST_RUN, st.getNumber(ST_RUN) + 1);   // calisan eski dongu kendini oldurur
    st.setNumber(ST_ALIVE, 0);

    p.send("§8[Siluet] §7kapandi.");
    sound(p, "minecraft:block.fire.extinguish", 0.5, 1.2);
}

// =====================================================================
//  MENU
// =====================================================================
function openMenu(c)
{
    var p = getPlayer(c);
    if (!p) return;

    var st = p.getStates();
    var on = st.getNumber(ST_ON) === 1 && isLoopAlive(st);

    var ui = mappet.createUI(c, "menuHandler").background();

    var W = 250, left = -(W / 2);

    // --- Baslik ---
    ui.label("§d§l⟦ KOSMA SILUETI ⟧")
        .rx(0.5).y(12).w(W).anchorX(0.5).labelAnchor(0.5, 0.5).color(0xff88ee);
    ui.label("§7Hizlandikca iz yogunlasir §8• §7klon = kendi kiligin")
        .rx(0.5).y(28).w(W).anchorX(0.5).labelAnchor(0.5, 0.5).color(0x99aabb);

    // --- Ana AC/KAPA ---
    ui.button(toggleLabel(on)).id("toggle")
        .rx(0.5).y(46).wh(W, 28).anchorX(0.5)
        .background(on ? 0x115522 : 0x3a1414)
        .tooltip("§f§lSiluet izi\n§7Ac / kapa. §8(item'a duz sag tik ile ayni)");

    // --- Hazir ayarlar ---
    ui.label("§8HAZIR AYARLAR")
        .rx(0.5, left).y(82).wh(W, 12).anchorX(0).labelAnchor(0, 0.5).color(0x667788);

    var names = ["hafif", "normal", "yogun", "delilik"];
    var lbls  = ["§7Hafif", "§fNormal", "§eYogun", "§cDelilik"];
    var pw = (W - 3 * 4) / 4;

    for (var i = 0; i < names.length; i++)
    {
        ui.button(lbls[i]).id("pre_" + names[i])
            .rx(0.5, left + i * (pw + 4)).y(96).wh(pw, 22).anchorX(0)
            .background(0x222a3a)
            .tooltip("§f§l" + lbls[i] + "\n" + presetTip(names[i]));
    }

    // --- Sayisal ayarlar (- deger +) ---
    var rowY = 128;
    for (var o = 0; o < OPTS.length; o++)
    {
        var opt = OPTS[o];

        ui.button("§c§l-").id("dec_" + opt.id)
            .rx(0.5, left).y(rowY).wh(24, 22).anchorX(0)
            .background(0x2a1414).tooltip(opt.tip);

        ui.label(optLabel(st, opt)).id("v_" + opt.id)
            .rx(0.5, left + 28).y(rowY).wh(W - 56, 22).anchorX(0)
            .labelAnchor(0, 0.5).color(0xffffff);

        ui.button("§a§l+").id("inc_" + opt.id)
            .rx(0.5, left + W - 24).y(rowY).wh(24, 22).anchorX(0)
            .background(0x142a14).tooltip(opt.tip);

        rowY += 24;
    }

    // --- Tetik modu ---
    rowY += 4;
    ui.button(modeLabel(st)).id("mode")
        .rx(0.5, left).y(rowY).wh(W, 22).anchorX(0).background(0x1a2a1a)
        .tooltip(modeTip(st));

    // --- Ac/kapa secenekleri ---
    rowY += 26;
    var fw = (W - 6) / 2;
    for (var f = 0; f < FLAGS.length; f++)
    {
        var fl  = FLAGS[f];
        var fon = st.getNumber(fl.st) === 1;

        ui.button(flagLabel(fl, fon)).id("flag_" + fl.id)
            .rx(0.5, left + f * (fw + 6)).y(rowY).wh(fw, 22).anchorX(0)
            .background(fon ? 0x1f6e3a : 0x24242a)
            .tooltip(fl.tip);
    }

    // --- Partikul ---
    rowY += 26;
    ui.button(partLabel(st)).id("part")
        .rx(0.5, left).y(rowY).wh(W, 22).anchorX(0).background(0x1a1a2a)
        .tooltip("§f§lPartikul\n§7Siluetlerin uzerine ek partikul serper.\n§8Tikladikca sirayla degisir.");

    // --- Alt ipucu ---
    ui.label("§8Sag tik: ac/kapa   •   Egil+Sag tik: bu menu")
        .rx(0.5).y(rowY + 32).w(W).anchorX(0.5).labelAnchor(0.5, 0.5).color(0x556677);

    // --- Kilik secici (sagda) — tiklayinca Blockbuster morph picker acilir ---
    try
    {
        var m = ghostMorphOf(p, st);
        if (m)
        {
            var mc = ui.morph(m, true).id("pick").rx(0.5, left + W + 14).y(96).wh(90, 150);
            try { mc.rotation(-4, 0); } catch (e2) {}
            try { mc.distance(38); }   catch (e3) {}
            try { mc.tooltip("§f§lSiluet kiligi\n§7Tikla -> morph secici acilir.\n§8Secmezsen kendi morphun kullanilir."); } catch (e4) {}
        }
    }
    catch (e) {}

    ui.label(kilikLabel(st)).id("kilik")
        .rx(0.5, left + W + 14).y(250).wh(90, 12).anchorX(0).labelAnchor(0, 0.5).color(0xffffff);

    ui.button("§7Kendi kiligim").id("sifirla")
        .rx(0.5, left + W + 14).y(266).wh(90, 20).anchorX(0).background(0x24242a)
        .tooltip("§f§lKendi kiligim\n§7Secili morphu birakir, tekrar senin\n§7o anki morphunu kullanir.");

    ui.icon("close").id("close").rx(1, -30).y(8).wh(20, 20);

    p.openUI(ui);
}

function menuHandler(c)
{
    var p = getPlayer(c);
    if (!p) return;

    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = ctx.getLast();
    if (!last) return;

    var st = p.getStates();
    ensureCfg(st);

    if (last === "close") { p.closeUI(); return; }

    // --- Morph secici: secilen morph NBT olarak UI data'sina duser ---
    if (last === "pick")
    {
        var tag = null;
        try { tag = ctx.getData().getCompound("pick"); } catch (e0) {}

        if (tag && !tag.isEmpty())
        {
            try { st.setString(ST_KILIK, tag.stringify()); } catch (e1) {}

            var kl = ctx.get("kilik");
            if (kl) kl.label(kilikLabel(st));
            push(ctx);
            click(p, 2.0);
            p.send("§d[Siluet] §7siluet kiligi guncellendi.");
        }
        return;
    }

    // --- Kendi kiligina don ---
    if (last === "sifirla")
    {
        try { st.setString(ST_KILIK, ""); } catch (e2) {}

        var mp = ctx.get("pick");
        if (mp) { var own = visualMorph(p); if (own) { try { mp.morph(own); } catch (e3) {} } }

        var kl2 = ctx.get("kilik");
        if (kl2) kl2.label(kilikLabel(st));
        push(ctx);
        click(p, 1.3);
        return;
    }

    // --- Ana toggle ---
    if (last === "toggle")
    {
        var on  = toggle(c, p);
        var btn = ctx.get("toggle");
        if (btn) { btn.label(toggleLabel(on)); btn.background(on ? 0x115522 : 0x3a1414); }
        push(ctx);
        return;
    }

    // --- Hazir ayar ---
    if (last.indexOf("pre_") === 0)
    {
        var pr = PRESETS[last.substring(4)];
        if (pr)
        {
            setOpt(st, "ghost", pr.ghost);
            setOpt(st, "life",  pr.life);
            setOpt(st, "alpha", pr.alpha);
            setOpt(st, "min",   pr.min);
            st.setNumber(ST_PART, pr.part);
            st.setNumber(ST_MODE, pr.mode);
            refreshAll(ctx, st);
            click(p, 1.9);
        }
        return;
    }

    // --- Sayisal - / + ---
    if (last.indexOf("dec_") === 0 || last.indexOf("inc_") === 0)
    {
        var dir = last.indexOf("inc_") === 0 ? 1 : -1;
        var opt = findOpt(last.substring(4));
        if (opt)
        {
            setOpt(st, opt.id, getOpt(st, opt) + dir * opt.step);

            var lbl = ctx.get("v_" + opt.id);
            if (lbl) lbl.label(optLabel(st, opt));
            push(ctx);
            click(p, dir > 0 ? 1.8 : 1.2);
        }
        return;
    }

    // --- Tetik modu ---
    if (last === "mode")
    {
        st.setNumber(ST_MODE, (modeIdx(st) + 1) % MODES.length);

        var mb = ctx.get("mode");
        if (mb) { mb.label(modeLabel(st)); mb.tooltip(modeTip(st)); }
        push(ctx);
        click(p, 1.6);
        return;
    }

    // --- Ac/kapa secenekleri ---
    if (last.indexOf("flag_") === 0)
    {
        var fl = findFlag(last.substring(5));
        if (fl)
        {
            var nv = st.getNumber(fl.st) === 1 ? 0 : 1;
            st.setNumber(fl.st, nv);

            var fb = ctx.get(last);
            if (fb) { fb.label(flagLabel(fl, nv === 1)); fb.background(nv === 1 ? 0x1f6e3a : 0x24242a); }
            push(ctx);
            click(p, nv === 1 ? 1.8 : 1.1);
        }
        return;
    }

    // --- Partikul dongusu ---
    if (last === "part")
    {
        st.setNumber(ST_PART, (clampIdx(st.getNumber(ST_PART), PARTS.length) + 1) % PARTS.length);

        var pb = ctx.get("part");
        if (pb) pb.label(partLabel(st));
        push(ctx);
        click(p, 1.5);
        return;
    }
}

// ------------------------- MENU YARDIMCILARI -------------------------
function toggleLabel(on)
{
    return on ? "§a§l[ACIK]  §f§lSILUET IZI  §8(kapatmak icin tikla)"
              : "§c§l[KAPALI] §f§lSILUET IZI  §8(acmak icin tikla)";
}

function flagLabel(fl, on) { return (on ? "§a✔ " : "§8✘ ") + "§f" + fl.name; }

function partLabel(st)     { return "§7Partikul: " + PARTS[clampIdx(st.getNumber(ST_PART), PARTS.length)].n; }

function modeLabel(st)     { return "§7Tetik: " + MODES[modeIdx(st)].n; }

function modeTip(st)       { return "§f§lTetik modu §8(tikladikca degisir)\n§7" + MODES[modeIdx(st)].d; }

function modeIdx(st)       { return clampIdx(st.getNumber(ST_MODE), MODES.length); }

function optLabel(st, opt)
{
    return opt.name + " §8" + dots(opt.name) + " §f" + fmt(getOpt(st, opt), opt.dec) + "§7" + opt.suf;
}

function dots(name)
{
    var n = 16 - name.replace(/§./g, "").length;
    var s = "";
    for (var i = 0; i < n; i++) s += ".";
    return s;
}

function presetTip(name)
{
    var pr = PRESETS[name];
    return "§7Yogunluk §f" + pr.ghost + "§7, omur §f" + pr.life + "§7t, saydamlik §f" + pr.alpha + "%";
}

function refreshAll(ctx, st)
{
    for (var i = 0; i < OPTS.length; i++)
    {
        var lbl = ctx.get("v_" + OPTS[i].id);
        if (lbl) lbl.label(optLabel(st, OPTS[i]));
    }

    var pb = ctx.get("part");
    if (pb) pb.label(partLabel(st));

    var mb = ctx.get("mode");
    if (mb) { mb.label(modeLabel(st)); mb.tooltip(modeTip(st)); }

    push(ctx);
}

function push(ctx)      { try { ctx.sendToPlayer(); } catch (e) {} }

function click(p, pitch) { try { p.playStaticSound("minecraft:block.note.hat", 0.7, pitch); } catch (e) {} }

function sound(p, id, vol, pitch)
{
    if (!TOGGLE_SOUND) return;

    try
    {
        var pos = p.getPosition();
        p.getWorld().playSound(id, pos.x, pos.y + 1, pos.z, vol, pitch);
    }
    catch (e) {}
}

// ---------------------------- AYAR DEPOSU ----------------------------
function ensureCfg(st)
{
    if (st.getNumber("sil_ver") === CFG_VER) return;

    for (var i = 0; i < OPTS.length; i++)  st.setNumber(OPTS[i].st, OPTS[i].def);
    for (var f = 0; f < FLAGS.length; f++) st.setNumber(FLAGS[f].st, 0);

    st.setNumber(ST_PART, 0);
    st.setNumber(ST_MODE, 0);
    st.setNumber("sil_ver", CFG_VER);

    try { st.setString(ST_KILIK, ""); } catch (e) {}
}

function findOpt(id)  { for (var i = 0; i < OPTS.length; i++)  if (OPTS[i].id === id)  return OPTS[i];  return null; }

function findFlag(id) { for (var i = 0; i < FLAGS.length; i++) if (FLAGS[i].id === id) return FLAGS[i]; return null; }

function getOpt(st, opt)
{
    var v = st.getNumber(opt.st);
    if (v < opt.min) v = opt.min;
    if (v > opt.max) v = opt.max;

    return round2(v);
}

function setOpt(st, id, value)
{
    var opt = findOpt(id);
    if (!opt) return;

    var v = round2(value);
    if (v < opt.min) v = opt.min;
    if (v > opt.max) v = opt.max;

    st.setNumber(opt.st, v);
}

function round2(v) { return Math.round(v * 100) / 100; }

function fmt(v, dec) { return dec > 0 ? Number(v).toFixed(dec) : String(Math.round(v)); }

function clampIdx(i, len)
{
    i = Math.round(i);
    if (i < 0 || i >= len) i = 0;
    return i;
}

// =====================================================================
//  DONGU  (ayarlari her tick states'ten okur -> menude degisince aninda uygular)
// =====================================================================
function startLoop(c, p, runId)
{
    var name  = String(p.getName());
    var pos   = p.getPosition();
    var prevX = pos.x, prevY = pos.y, prevZ = pos.z;
    var tick  = 0;

    var morph = null;         // ham siluet morph'u (kendi morphun veya menuden secilen)
    var ghost = null;         // saydamlik uygulanmis kopya (displayMorph'a giden)
    var ghostKey = -1;        // ghost hangi saydamlik icin uretildi
    var kilikKey = null;      // en son uygulanan kilik NBT'si
    var peak = PEAK_BASE;     // olculen tavan hiz (Essentials /speed'e gore kendini ayarlar)

    function loop(ctx)
    {
        var pl = resolvePlayer(ctx, name);
        if (!pl) return;                                  // oyuncu cikti -> dongu biter

        var st = pl.getStates();
        if (st.getNumber(ST_ON) !== 1)      return;       // kapatildi
        if (st.getNumber(ST_RUN) !== runId) return;       // yeni dongu basladi, bu eski

        tick++;
        if (tick % 5 === 0) st.setNumber(ST_ALIVE, nowMs());

        // --- morph tazeleme (menuden secilen kilik veya kendi morphun) ---
        if (morph === null || tick % MORPH_SYNC === 0)
        {
            var custom = customNbt(st);
            var fresh  = null;

            if (custom !== "")
            {
                // secili kilik: sadece degistiginde yeniden kur
                if (custom !== kilikKey) { try { fresh = mappet.createMorph(custom); } catch (eM) {} }
            }
            else
            {
                fresh = visualMorph(pl);
            }

            kilikKey = custom;

            if (!fresh && morph === null) fresh = visualMorph(pl);   // kilik parse edilemediyse
            if (fresh) { morph = fresh; ghostKey = -1; }
        }

        // --- canli ayarlar ---
        var ghostMax = getOpt(st, findOpt("ghost"));
        var lifeMax  = getOpt(st, findOpt("life"));
        var alphaPct = getOpt(st, findOpt("alpha"));
        var minSpeed = getOpt(st, findOpt("min"));
        var range    = getOpt(st, findOpt("range"));
        var faceMove = st.getNumber("sil_face")  === 1;
        var debug    = st.getNumber("sil_debug") === 1;
        var mode     = modeIdx(st);
        var part     = PARTS[clampIdx(st.getNumber(ST_PART), PARTS.length)].p;
        var alpha    = alphaPct / 100;

        // saydamlik degistiyse siluet morph'unu yeniden uret
        if (morph && ghostKey !== alphaPct)
        {
            ghost = applyAlpha(morph, alpha);
            ghostKey = alphaPct;
        }

        // --- hiz: pozisyon farki (getMotion sprint/ucusta guvenilmez) ---
        var cp = pl.getPosition();
        var dx = cp.x - prevX;
        var dy = cp.y - prevY;
        var dz = cp.z - prevZ;
        var speed = Math.sqrt(dx * dx + dz * dz);         // yatay hiz

        var teleport = speed >= TP_GUARD;

        // --- tavan hiz kalibrasyonu (Essentials /speed farkini otomatik yakalar) ---
        if (!teleport)
        {
            if (speed > peak) peak = speed;
            else              peak = peak * PEAK_DECAY + speed * (1 - PEAK_DECAY);
        }

        var hi = Math.max(peak, MOVE_EPS + 0.08);

        // --- tetik ---
        var moving  = speed >= MOVE_EPS;
        var fast    = speed >= minSpeed;
        var sprintB = sprinting(pl);
        var trig    = mode === 0 ? sprintB : (mode === 1 ? fast : (sprintB && fast));
        var draw    = !teleport && moving && trig && ghost;

        var count = 0;

        if (draw)
        {
            // 0 = MOVE_EPS, 1 = olculen tavan hiz
            var t = (speed - MOVE_EPS) / (hi - MOVE_EPS);
            if (t < 0) t = 0; else if (t > 1) t = 1;

            var step = STEP_SLOW - Math.round(t * (STEP_SLOW - 1));
            if (step < 1) step = 1;

            if (tick % step === 0)
            {
                count = Math.round(GHOST_MIN + (ghostMax - GHOST_MIN) * t);
                if (count < 1) count = 1;

                var lifeLo = Math.min(LIFE_MIN, lifeMax);
                var life   = Math.round(lifeLo + (lifeMax - lifeLo) * t);
                var yaw    = faceMove ? (Math.atan2(-dx, dz) * 180 / Math.PI) : pl.getYaw();
                var pit    = USE_PITCH ? pl.getPitch() : 0;
                var w      = ctx.getWorld();

                // Siluetleri onceki konum ile simdiki konum arasina yay:
                // i = 0 en geride (en once sonecek), i = count-1 en yakin.
                for (var i = 0; i < count; i++)
                {
                    // Saydamlik 2. katman: bazi kareleri atla -> solgun/hayalet iz
                    if (alpha < 1 && Math.random() > alpha) continue;

                    var f  = count === 1 ? 0 : (i / count);
                    var gx = prevX + dx * f;
                    var gy = prevY + dy * f + Y_OFFSET;
                    var gz = prevZ + dz * f;

                    var lf = Math.round(life * (i + 1) / count);
                    if (lf < 2) lf = 2;

                    w.displayMorph(ghost, lf, gx, gy, gz, yaw, pit, range, null);

                    if (part !== "") fx(w, part, gx, gy + 1.0, gz, PARTICLE_N, 0.14, 0.30, 0.14, 0.01);
                }
            }
        }

        // --- ayar modu: action bar'da olcum ---
        if (debug && tick % 4 === 0)
        {
            try
            {
                pl.sendActionBar(
                    "§7hiz §f" + speed.toFixed(2) +
                    " §8| §7tavan §f" + hi.toFixed(2) +
                    " §8| §7esik §f" + minSpeed.toFixed(2) +
                    " §8| §7sprint " + (sprintB ? "§a✔" : "§8✘") +
                    " §8| §7siluet §f" + count);
            }
            catch (e) {}
        }

        prevX = cp.x; prevY = cp.y; prevZ = cp.z;
        ctx.scheduleScript(1, loop);
    }

    c.scheduleScript(1, loop);
}

// =====================================================================
//  ORTAK YARDIMCILAR
// =====================================================================

// Siluet icin kullanilacak morph: menude secilmis kilik varsa o, yoksa oyuncunun kendi morphu
function ghostMorphOf(p, st)
{
    var custom = customNbt(st);

    if (custom !== "")
    {
        try { var m = mappet.createMorph(custom); if (m) return m; } catch (e) {}
    }

    return visualMorph(p);
}

function customNbt(st)
{
    try { var s = st.getString(ST_KILIK); return s ? String(s) : ""; }
    catch (e) { return ""; }
}

function kilikLabel(st)
{
    return customNbt(st) === "" ? "§7Kilik: §fKendin" : "§7Kilik: §dSecili";
}

// Oyuncunun gorsel morph'u: once gercek morph, sonra kendi skini, sonra duz fred
function visualMorph(p)
{
    try
    {
        var m = p.getMorph();
        if (m) return copyMorph(m);
    }
    catch (e1) {}

    try { return mappet.createMorph('{Name:"blockbuster.fred",Skin:"' + p.getSkin() + '",Settings:{Hands:1b}}'); }
    catch (e2) {}

    try { return mappet.createMorph('{Name:"blockbuster.fred",Settings:{Hands:1b}}'); }
    catch (e3) {}

    return null;
}

function copyMorph(morph)
{
    if (!morph) return null;

    try { return mappet.createMorph(mappet.toNBT(morph)); }
    catch (e1) {}

    return morph;
}

// Saydamlik denemesi: Blockbuster surumu destekliyorsa gercek alfa,
// desteklemiyorsa NBT yok sayilir (dongudeki seyreltme yine calisir).
function applyAlpha(morph, alpha)
{
    if (!morph || alpha >= 0.999) return morph;

    try
    {
        var nbt = mappet.toNBT(morph);
        var a   = Math.round(alpha * 255);
        if (a < 0) a = 0; else if (a > 255) a = 255;

        try { nbt.setInt("Color", (a << 24) | 0xFFFFFF); } catch (e1) {}
        try { nbt.setFloat("Opacity", alpha); }            catch (e2) {}

        var out = mappet.createMorph(nbt);
        if (out) return out;
    }
    catch (e) {}

    return morph;
}

function sprinting(p)
{
    try { return p.isSprinting(); }
    catch (e) { return false; }
}

function isSneaking(p)
{
    try { return p.isSneaking(); }
    catch (e) { return false; }
}

function fx(world, name, x, y, z, count, dx, dy, dz, speed)
{
    try
    {
        var type = mappet.getParticleType(name);
        if (type) world.spawnParticles(type, true, x, y, z, count, dx, dy, dz, speed);
    }
    catch (e) {}
}

// Dongu gercekten yasiyor mu? (server reload / crash sonrasi ST_ON 1 kalabilir)
function isLoopAlive(st)
{
    var last = st.getNumber(ST_ALIVE);
    if (!last) return false;

    return (nowMs() - last) < 3000;
}

function getPlayer(c)
{
    try { var s = c.getSubject(); if (s && s.isPlayer()) return s; } catch (e1) {}
    try { var p = c.getPlayer();  if (p) return p; }                catch (e2) {}

    return null;
}

function resolvePlayer(ctx, name)
{
    try { var s = ctx.getSubject(); if (s && String(s.getName()) === name) return s; } catch (e1) {}
    try { var p = ctx.getPlayer();  if (p && String(p.getName()) === name) return p; } catch (e2) {}
    try { return ctx.getServer().getPlayer(name); }                                    catch (e3) {}

    return null;
}

function nowMs()
{
    return Date.now();
}
