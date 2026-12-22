// =====================================================================
//  NOVA CLIENT  -  Mappet script menusu (server-side)
//  Dosya adi: nova_client.js
//  main(c)  -> menuyu acar
//  boot(c)  -> (opsiyonel) "player: on login" trigger'ina bagla,
//              giriste acik ozellikleri tekrar uygular
// =====================================================================

var TOGGLES = ["fly", "speed", "nofall", "nightvision", "magnet",
               "aura", "glow", "glowmobs", "radar"];

var ARROWS = ["\u2191", "\u2197", "\u2192", "\u2198", "\u2193", "\u2199", "\u2190", "\u2196"];

// ---------------------------------------------------------------- yardimcilar
function C(alpha, rgb) { return (alpha << 24) | rgb; }

function num(st, k, d)
{
    var key = "hx." + k;
    return st.has(key) ? st.getNumber(key) : d;
}

function on(st, k) { return num(st, k, 0) > 0; }

function gnum(key)
{
    var v = mappet.get(key);
    return (v === null || v === undefined) ? 0 : Number(v);
}

// "every" tick'te bir true doner (oyuncu basina ayri zamanlayici)
function due(name, key, now, every)
{
    var k = "hx.t." + key + "." + name;
    var last = gnum(k);

    if (now - last >= every || now < last)
    {
        mappet.set(k, now);
        return true;
    }

    return false;
}

function anyOn(st)
{
    for (var i = 0; i < TOGGLES.length; i++)
    {
        if (on(st, TOGGLES[i])) return true;
    }

    return false;
}

// ---------------------------------------------------------------- giris noktalari
function main(c)
{
    var p = c.getPlayer();

    if (!p) return;

    openMenu(c, p);
}

function boot(c)
{
    var p = c.getPlayer();

    if (!p) return;

    for (var i = 0; i < TOGGLES.length; i++)
    {
        if (on(p.getStates(), TOGGLES[i])) applyChange(c, p, TOGGLES[i]);
    }
}

// ---------------------------------------------------------------- GUI
function openMenu(c, p)
{
    var st = p.getStates();
    var PW = 410, PH = 240;
    var ui = mappet.createUI(c, "handler").background();

    // --- arka plan paneli (graphics = ilkel canvas)
    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);

    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 10);
    g.rect(0, 0, PW, PH, C(0xf2, 0x101018));
    g.gradient(0, 0, PW, 28, C(0xff, 0x3b1f8f), C(0xf2, 0x101018));
    g.rect(0, 28, PW, 1, C(0xff, 0x7c4dff));
    g.rect(0, 0, 3, PH, C(0xff, 0x7c4dff));
    g.rect(PW / 2, 38, 1, 156, C(0x30, 0xffffff));
    g.text("NOVA CLIENT", 14, 10, 0xffffff);
    g.text("v1.0  \u2022  ESC = kapat", PW - 112, 10, 0x9e9e9e);

    // --- icerik (iki sutun)
    var outer = ui.column(4, 8);

    outer.getCurrent().scroll().rx(0.5).ry(0.5, 14).wh(PW - 24, PH - 44).anchor(0.5);

    var cols = outer.row(12);

    cols.getCurrent().h(158);

    var left = cols.column(3);
    var right = cols.column(3);

    // ===== SOL: HAREKET + YARDIMCI
    left.label("HAREKET").h(11).color(0x9575ff);
    left.toggle("Fly (Ucus)", on(st, "fly")).id("fly").h(14).tooltip("Cift space ile uc");
    slider(left, "Ucus hizi", "flyspeed", num(st, "flyspeed", 2), 1, 10);
    left.toggle("Speed (Hiz)", on(st, "speed")).id("speed").h(14);
    slider(left, "Yuruyus hizi", "walkspeed", num(st, "walkspeed", 1.5), 1, 5);
    left.toggle("NoFall (Dusme hasari yok)", on(st, "nofall")).id("nofall").h(14);
    left.label("YARDIMCI").h(11).color(0x9575ff);
    left.toggle("Gece gorusu", on(st, "nightvision")).id("nightvision").h(14);
    left.toggle("Item miknatisi", on(st, "magnet")).id("magnet").h(14).tooltip("6 blok icindeki itemleri sana ceker");

    // ===== SAG: SAVAS + GORSEL
    right.label("SAVAS").h(11).color(0xff5252);
    right.toggle("AutoClicker (nisan al-vur)", on(st, "aura")).id("aura").h(14)
         .tooltip("Baktigin canliya otomatik vurur");
    slider(right, "CPS", "cps", num(st, "cps", 8), 1, 20);
    slider(right, "Menzil (blok)", "reach", num(st, "reach", 4), 2, 6);
    right.label("GORSEL").h(11).color(0x40c4ff);
    right.toggle("Wallhack (Glow)", on(st, "glow")).id("glow").h(14)
         .tooltip("Duvar arkasi oyuncular parlar (herkes gorur)");
    right.toggle("Wallhack: mob'lar da", on(st, "glowmobs")).id("glowmobs").h(14);
    right.toggle("Radar (action bar)", on(st, "radar")).id("radar").h(14)
         .tooltip("Yakindaki oyuncular: isim, mesafe, yon");
    slider(right, "Tarama menzili", "range", num(st, "range", 32), 8, 48);

    // ===== ALT: butonlar
    var bar = outer.row(8);

    bar.getCurrent().h(20);
    bar.button("Hepsini ac").id("all_on").h(20).background(0x2e7d32);
    bar.button("Hepsini kapat").id("all_off").h(20).background(0xc62828);
    bar.button("Kapat").id("close").h(20).background(0x37474f);

    p.openUI(ui);
}

function slider(builder, label, id, value, min, max)
{
    var row = builder.row(4);

    row.getCurrent().h(16);
    row.label(label).h(16).color(0xb0bec5);
    row.trackpad(value).id(id).limit(min, max, false).increment(0.5).h(16);
}

// ---------------------------------------------------------------- UI handler
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var last = ctx.getLast();
    var data = ctx.getData();
    var st = p.getStates();
    var i, id;

    if (last === "close")
    {
        p.closeUI();

        return;
    }

    if (last === "all_on" || last === "all_off")
    {
        var value = (last === "all_on");

        for (i = 0; i < TOGGLES.length; i++)
        {
            id = TOGGLES[i];
            st.setNumber("hx." + id, value ? 1 : 0);
            ctx.get(id).state(value);
            applyChange(c, p, id);
        }

        return;
    }

    for (i = 0; i < TOGGLES.length; i++)
    {
        if (last === TOGGLES[i])
        {
            st.setNumber("hx." + last, data.getBoolean(last) ? 1 : 0);
            applyChange(c, p, last);

            return;
        }
    }

    if (last === "flyspeed" || last === "walkspeed" || last === "cps" || last === "reach" || last === "range")
    {
        st.setNumber("hx." + last, data.getDouble(last));
        applyChange(c, p, last);
    }
}

// ---------------------------------------------------------------- ozellik acma/kapama
function applyChange(c, p, id)
{
    var st = p.getStates();

    if (id === "fly" || id === "flyspeed")
    {
        if (on(st, "fly"))
        {
            p.setFlyingEnabled(true);
            p.setFlySpeed(0.05 * num(st, "flyspeed", 2));
        }
        else if (id === "fly")
        {
            p.resetFlySpeed();
            p.setFallDistance(0);

            // creative / spectator'da ucus zaten dogal, onlari bozma
            if (p.getGameMode() != 1 && p.getGameMode() != 3) p.setFlyingEnabled(false);
        }
    }
    else if (id === "speed" || id === "walkspeed")
    {
        if (on(st, "speed")) p.setWalkSpeed(0.1 * num(st, "walkspeed", 1.5));
        else if (id === "speed") p.resetWalkSpeed();
    }
    else if (id === "nightvision" && !on(st, "nightvision"))
    {
        p.removePotion(mappet.getPotion("night_vision"));
    }
    else if ((id === "glow" || id === "glowmobs") && (!on(st, "glow") || id === "glowmobs"))
    {
        clearGlow(p);
    }

    ensureLoop(c, p);
}

function clearGlow(p)
{
    var pot = mappet.getPotion("glowing");
    var pos = p.getPosition();
    var list = p.getWorld().getEntities(pos.x, pos.y, pos.z, 50);

    for (var i = 0; i < list.size(); i++)
    {
        var e = list.get(i);

        if (e.isLivingBase()) e.removePotion(pot);
    }
}

// ---------------------------------------------------------------- ana dongu
function ensureLoop(c, p)
{
    var name = p.getName();
    var now = p.getWorld().getTotalTime();

    if (!anyOn(p.getStates())) return;

    // dongu 4 tick'ten uzun suredir calismiyorsa yeniden baslat
    if (now - gnum("hx.beat." + name) > 4)
    {
        c.setValue("hxName", name);
        mappet.set("hx.beat." + name, now);
        c.scheduleScript("tick", 1);
    }
}

function tick(c)
{
    var name = c.getValue("hxName");
    var p = c.getServer().getPlayer(name);

    if (!p) return;

    var st = p.getStates();

    if (!anyOn(st)) return;

    try
    {
        var now = p.getWorld().getTotalTime();
        var pos = p.getPosition();

        mappet.set("hx.beat." + name, now);

        // her 40 tick: ucus/hiz ayarini koru (olum, boyut degisimi vs.)
        if (due(name, "maintain", now, 40))
        {
            if (on(st, "fly"))
            {
                p.setFlyingEnabled(true);
                p.setFlySpeed(0.05 * num(st, "flyspeed", 2));
            }

            if (on(st, "speed")) p.setWalkSpeed(0.1 * num(st, "walkspeed", 1.5));
        }

        // NoFall
        if (on(st, "nofall")) p.setFallDistance(0);

        // Gece gorusu (yanip sonmesin diye 400 tick'lik efekt, 100'de bir yenile)
        if (on(st, "nightvision") && due(name, "nv", now, 100))
        {
            p.applyPotion(mappet.getPotion("night_vision"), 400, 0, false);
        }

        // Item miknatisi
        if (on(st, "magnet") && due(name, "magnet", now, 4))
        {
            var items = p.getWorld().getEntities(pos.x, pos.y, pos.z, 6);

            for (var i = 0; i < items.size(); i++)
            {
                var it = items.get(i);

                if (it.isItem())
                {
                    it.setPickupDelay(0);
                    it.setPosition(pos.x, pos.y, pos.z);
                }
            }
        }

        // AutoClicker: baktigin canliya CPS hizinda vurur
        if (on(st, "aura"))
        {
            var interval = Math.max(1, Math.round(20 / num(st, "cps", 8)));

            if (due(name, "aura", now, interval))
            {
                var ray = p.rayTrace(num(st, "reach", 4));

                if (ray.isEntity())
                {
                    var target = ray.getEntity();

                    if (target.isLivingBase())
                    {
                        target.damageWithItemsAs(p);
                        p.swingArm();
                    }
                }
            }
        }

        // Wallhack (Glowing efekti)
        if (on(st, "glow") && due(name, "glow", now, 20))
        {
            var pot = mappet.getPotion("glowing");
            var near = p.getWorld().getEntities(pos.x, pos.y, pos.z, num(st, "range", 32));
            var mobs = on(st, "glowmobs");

            for (var j = 0; j < near.size(); j++)
            {
                var e = near.get(j);

                if (e.isSame(p) || !e.isLivingBase()) continue;

                if (e.isPlayer() || mobs) e.applyPotion(pot, 60, 0, false);
            }
        }

        // Radar (sadece sana gorunur)
        if (on(st, "radar") && due(name, "radar", now, 5))
        {
            p.sendActionBar(radarText(p, pos, num(st, "range", 32)));
        }
    }
    catch (err)
    {
        mappet.getLogger().error("NOVA CLIENT hata: " + err);

        return;
    }

    c.scheduleScript("tick", 1);
}

// ---------------------------------------------------------------- radar
function radarText(p, pos, range)
{
    var AQ = mappet.style("aqua", "bold");
    var GR = mappet.style("gray");
    var WH = mappet.style("white");
    var list = p.getWorld().getEntities(pos.x, pos.y, pos.z, range);
    var found = [];

    for (var i = 0; i < list.size(); i++)
    {
        var e = list.get(i);

        if (!e.isPlayer() || e.isSame(p)) continue;

        var ep = e.getPosition();
        var dx = ep.x - pos.x, dy = ep.y - pos.y, dz = ep.z - pos.z;

        found.push({
            name: String(e.getName()),
            dist: Math.sqrt(dx * dx + dy * dy + dz * dz),
            arrow: arrow(p, dx, dz),
            dy: dy
        });
    }

    if (found.length === 0)
    {
        return AQ + "RADAR " + GR + "| " + mappet.style("dark_gray") + range + " blok icinde oyuncu yok";
    }

    found.sort(function (a, b) { return a.dist - b.dist; });

    var parts = [];

    for (var k = 0; k < found.length && k < 4; k++)
    {
        var f = found[k];
        var col = f.dist < 10 ? mappet.style("red") : (f.dist < 25 ? mappet.style("yellow") : mappet.style("green"));
        var h = f.dy > 1.5 ? " \u25B2" : (f.dy < -1.5 ? " \u25BC" : "");

        parts.push(WH + f.name + " " + col + Math.round(f.dist) + "m " + mappet.style("aqua") + f.arrow + h);
    }

    return AQ + "RADAR " + GR + "| " + parts.join(GR + "   \u2022   ");
}

// hedefin, oyuncunun baktigi yone gore okunu verir
function arrow(p, dx, dz)
{
    var target = Math.atan2(-dx, dz) * 180 / Math.PI;
    var rel = target - p.getYaw();

    rel = ((rel % 360) + 540) % 360 - 180;

    var idx = Math.round(rel / 45);

    idx = ((idx % 8) + 8) % 8;

    return ARROWS[idx];
}