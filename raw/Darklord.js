// DarkBlood.js
// Chat: !BloodBound_eye, !CrimsonShade_eye, !BloodBearer_eye
// Scripted item right click: opens Dark Blood telepathy menu.

var TAG = "\u00a78[\u00a74\u00a7lDarkBlood\u00a78]\u00a7r ";
var STATE_KEY = "darkblood_eye_registry_v1";
var SELECTED_TARGET_KEY = "darkblood_selected_target_v1";
var UI_MODE_KEY = "darkblood_ui_mode_v1";
var TEXTBOX_LIMIT = 240;
var GENERAL_TARGET_ID = "general";

var TOZ_ACTIVE_PREFIX = "darkblood_toz_active_v1_";
var TOZ_RUN_PREFIX = "darkblood_toz_run_v1_";
var TOZ_LOOP_TICKS = 1;
var TOZ_PACKET_REFRESH = 12;
var TOZ_ORB_RADIUS = 0.45;
var TOZ_ORB_POINTS = 24;
var TOZ_ORB_DISTANCE = 1.02;
var TOZ_ORB_SPEED = 0.31;
var TOZ_TRAIL_POINTS = 7;
var TOZ_TRAIL_DISTANCE = 0.34;
var TOZ_VANISH_COMMAND = "/vanish {player} {state}";

var BLOOD_POOL_PREFIX = "darkblood_pool_v1_";
var BLOOD_POOL_RUN_PREFIX = "darkblood_pool_run_v1_";
var BLOOD_POOL_LIFE_MS = 60000;
var BLOOD_POOL_LOOP_TICKS = 1;
var BLOOD_POOL_RADIUS = 3.1;
var BLOOD_POOL_POINTS = 42;
var BLOOD_SPREAD_MODE_KEY = "darkblood_spread_mode_v1";
var BLOOD_SPREAD_BLOCK_KEY = "darkblood_spread_block_v1";
var BLOOD_SPREAD_RADIUS_KEY = "darkblood_spread_radius_v1";
var BLOOD_SPREAD_DURATION_KEY = "darkblood_spread_duration_v1";
var BLOOD_SPREAD_BATCH = 42;
var BLOOD_RESTORE_BATCH = 48;
var BLOOD_SPREAD_DEFAULT_BLOCK = "minecraft:coal_block";
var BLOOD_SPREAD_SCAN_MULT = 90;
var BLOOD_SPREAD_FRONTIER_LIMIT = 520;
var BLOOD_SPREAD_VISITED_LIMIT = 9000;

var BLOOD_MARK_KEY = "darkblood_mark_v1";
var BLOOD_MARK_RANGE = 28;

var DOMAIN_STATE_KEY = "darkblood_5zeb_domain_v1";
var DOMAIN_RUN_KEY = "darkblood_5zeb_domain_run_v1";
var DOMAIN_OWNER = "5zeb";
var DOMAIN_BLOCK = "minecraft:concrete";
var DOMAIN_BLOCK_META = 0;
var DOMAIN_RADIUS = 18;
var DOMAIN_HEIGHT = 15;
var DOMAIN_BUILD_BATCH = 900;
var DOMAIN_RESTORE_BATCH = 1000;
var DOMAIN_PROTECT_BATCH = 1200;
var DOMAIN_LOOP_TICKS = 1;

var ARMOR_ACTIVE_PREFIX = "darkblood_armor_active_v1_";
var ARMOR_RUN_PREFIX = "darkblood_armor_run_v1_";
var ARMOR_LOOP_TICKS = 2;
var ARMOR_RING_POINTS = 28;

var MENU_W = 360;
var MENU_H = 210;
var MESSAGE_W = 410;
var MESSAGE_H = 210;
var SPREAD_W = 430;
var SPREAD_H = 252;

var C_BG = 0xEE12040A;
var C_HEAD = 0xFF2A050B;
var C_LINE = 0xFFAA1724;
var C_BUTTON = 0xFF16060A;
var C_BUTTON_INNER = 0xFF241017;
var C_BUTTON_BORDER = 0xFF8F1824;
var C_BUTTON_DARK = 0xFF111111;
var C_TEXT = 0xFFE8DDE0;
var C_MUTED = 0xFF8F858A;
var C_RED = 0xFFFF2438;
var C_PURPLE = 0xFFD35BFF;

var ADMIN = "Si0n";

var MEMBERS = [
    { id: "bloodbound", rp: "BloodBound", player: "Si0n", command: "bloodbound_eye", color: "\u00a74" },
    { id: "crimsonshade", rp: "CrimsonShade", player: "5zeb", command: "crimsonshade_eye", color: "\u00a7c" },
    { id: "bloodbearer", rp: "BloodBearer", player: "Vesperyn", command: "bloodbearer_eye", color: "\u00a75" }
];

function defaultState()
{
    return {
        version: 1,
        eyes: {
            bloodbound: null,
            crimsonshade: null,
            bloodbearer: null
        },
        updatedAt: 0
    };
}

function loadState(c)
{
    var raw = "";

    try { raw = String(mappet.get(STATE_KEY) || ""); } catch (e1) {}

    if (raw.length === 0)
    {
        try
        {
            var states = c.getServer().getStates();
            raw = String(states.getString(STATE_KEY) || "");
        }
        catch (e2) {}
    }

    if (raw.length > 0)
    {
        try
        {
            var state = JSON.parse(raw);
            return normalizeState(state);
        }
        catch (e3) {}
    }

    return defaultState();
}

function saveState(c, state)
{
    state.updatedAt = nowMs();
    var text = JSON.stringify(normalizeState(state));

    try { mappet.set(STATE_KEY, text); } catch (e1) {}

    try
    {
        c.getServer().getStates().setString(STATE_KEY, text);
    }
    catch (e2) {}
}

function normalizeState(state)
{
    var out = defaultState();
    if (!state) return out;

    try { out.version = Number(state.version) || 1; } catch (e1) {}
    try { out.updatedAt = Number(state.updatedAt) || 0; } catch (e2) {}

    for (var i = 0; i < MEMBERS.length; i++)
    {
        var id = MEMBERS[i].id;
        try
        {
            if (state.eyes && state.eyes[id]) out.eyes[id] = state.eyes[id];
        }
        catch (e3) {}
    }

    return out;
}

function getPlayer(c)
{
    var p = null;
    try
    {
        p = c.getPlayer();
        if (p && p.getName) return p;
    }
    catch (e1) {}

    try
    {
        p = c.getSubject();
        if (p && p.getName) return p;
    }
    catch (e2) {}

    var keys = ["player", "subject", "entity", "owner"];
    for (var i = 0; i < keys.length; i++)
    {
        try
        {
            p = c.getValue(keys[i]);
            if (p && p.getName) return p;
        }
        catch (e3) {}
    }

    return null;
}

function main(c)
{
    var p = getPlayer(c);
    if (!p) return;

    var msg = getMessage(c);
    if (trim(msg).length > 0)
    {
        var key = commandKey(msg);
        var head = commandHead(msg);
        if (handleBloodPowerCommand(c, p, head, msg))
        {
            return;
        }

        if (key === "telepati")
        {
            safeCancel(c);
            openTelepathyMenu(c, p);
            return;
        }

        if (key === "toz")
        {
            safeCancel(c);
            handleTozCommand(c, p);
            return;
        }

        var role = roleFromEyeCommand(key);
        var adminAction = handleAdminCommand(c, p, key);

        if (adminAction) return;
        if (!role) return;

        safeCancel(c);
        saveEyeCommand(c, p, role);
        return;
    }

    handleEyeRightClick(c, p);
}

function handler(c)
{
    var p = getPlayer(c);
    if (!p || !isMemberPlayer(p.getName())) return;

    var ctx = null;
    try { ctx = p.getUIContext(); } catch (e1) {}
    if (!ctx || ctx.isClosed()) return;

    var last = "";
    try { last = String(ctx.getLast() || ""); } catch (e2) {}

    if (last === "click")
    {
        var data = null;
        try { data = ctx.getData(); } catch (e3) {}

        var point = readClickPoint(data);
        if (!point) return;

        var mode = "";
        try { mode = String(p.getStates().getString(UI_MODE_KEY) || ""); } catch (e4) {}

        if (mode === "message")
        {
            handleMessageClick(c, p, ctx, point, data);
        }
        else if (mode === "blood_spread")
        {
            handleBloodSpreadMenuClick(c, p, ctx, point, data);
        }
        else
        {
            handleMenuClick(c, p, point);
        }

        return;
    }

    if (startsWith(last, "target_"))
    {
        var roleId = last.substring("target_".length);
        var targetRole = roleId === GENERAL_TARGET_ID ? generalTarget() : roleById(roleId);
        if (!targetRole) return;

        p.getStates().setString(SELECTED_TARGET_KEY, targetRole.id);
        openMessageMenu(c, p, targetRole);
        return;
    }

    if (last === "send")
    {
        var selected = "";
        try { selected = String(p.getStates().getString(SELECTED_TARGET_KEY) || ""); } catch (e5) {}

        var target = selected === GENERAL_TARGET_ID ? generalTarget() : roleById(selected);
        if (!target)
        {
            p.send(TAG + "\u00a7cHedef secimi kayboldu.");
            openTelepathyMenu(c, p);
            return;
        }

        var data = null;
        try { data = ctx.getData(); } catch (e6) {}
        var text = trim(getDataString(data, "telepathy_text", ""));

        if (text.length === 0)
        {
            p.send(TAG + "\u00a7eBos telepati gonderilmedi.");
            return;
        }

        sendTelepathy(c, p, target, text);
        p.closeUI();
    }
}

function handleMenuClick(c, p, point)
{
    if (inside(point, 330, 5, 18, 18) || inside(point, 120, 184, 120, 20))
    {
        p.closeUI();
        return;
    }

    if (inside(point, 30, 72, 300, 24))
    {
        p.getStates().setString(SELECTED_TARGET_KEY, GENERAL_TARGET_ID);
        openMessageMenu(c, p, generalTarget());
        return;
    }

    var self = roleByPlayer(p.getName());
    if (!self) return;

    var y = 106;
    for (var i = 0; i < MEMBERS.length; i++)
    {
        var role = MEMBERS[i];
        if (role.id === self.id) continue;
        if (!findPlayer(c, role.player)) continue;

        if (inside(point, 30, y, 300, 24))
        {
            p.getStates().setString(SELECTED_TARGET_KEY, role.id);
            openMessageMenu(c, p, role);
            return;
        }

        y += 34;
    }
}

function handleMessageClick(c, p, ctx, point, data)
{
    if (inside(point, 380, 5, 18, 18) || inside(point, 274, 112, 116, 24))
    {
        p.closeUI();
        return;
    }

    if (inside(point, 146, 112, 116, 24))
    {
        openTelepathyMenu(c, p);
        return;
    }

    if (!inside(point, 18, 112, 116, 24)) return;

    var selected = "";
    try { selected = String(p.getStates().getString(SELECTED_TARGET_KEY) || ""); } catch (e1) {}

    var target = selected === GENERAL_TARGET_ID ? generalTarget() : roleById(selected);
    if (!target)
    {
        p.send(TAG + "\u00a7cHedef secimi kayboldu.");
        openTelepathyMenu(c, p);
        return;
    }

    var text = trim(getDataString(data, "telepathy_text", ""));

    if (text.length === 0)
    {
        p.send(TAG + "\u00a7eBos telepati gonderilmedi.");
        return;
    }

    sendTelepathy(c, p, target, text);
    p.closeUI();
}

function handleAdminCommand(c, p, key)
{
    if (key !== "darkblood_status" && key !== "darkblood_reset" && key !== "darkblood_clear") return false;

    safeCancel(c);

    if (!isAdmin(p))
    {
        p.send(TAG + "\u00a7cBu komut sadece " + ADMIN + " icin.");
        return true;
    }

    if (key === "darkblood_status")
    {
        sendStatus(c, p);
        return true;
    }

    var state = defaultState();
    saveState(c, state);
    p.send(TAG + "\u00a7cTum DarkBlood goz kayitlari temizlendi.");
    return true;
}

function saveEyeCommand(c, p, role)
{
    if (!isMemberPlayer(p.getName()))
    {
        p.send(TAG + "\u00a7cBu gozleri sadece DarkBlood kardesleri kullanabilir.");
        return;
    }

    if (!canAssignRole(p, role))
    {
        p.send(TAG + "\u00a7cBu goz " + role.color + role.rp + "\u00a7c icin. Atamayi sadece o kisi veya " + ADMIN + " yapabilir.");
        return;
    }

    var item = getHeldItem(c, p);
    var text = itemText(item);
    var fingerprint = itemFingerprintFromText(text);

    if (fingerprint.length === 0 || isAirItemText(text))
    {
        p.send(TAG + "\u00a7eElinde atanacak goz itemi yok.");
        return;
    }

    var state = loadState(c);
    state.eyes[role.id] = {
        role: role.id,
        rp: role.rp,
        owner: role.player,
        fingerprint: fingerprint,
        preview: shortText(text, 130),
        assignedBy: p.getName(),
        assignedAt: nowMs()
    };

    saveState(c, state);
    p.send(TAG + role.color + role.rp + " \u00a77gozu kaydedildi. \u00a78(" + fingerprint.length + " imza)");

    if (isAdmin(p) && !equalsName(p.getName(), role.player))
    {
        p.send(TAG + "\u00a78Admin atamasi: \u00a77Sahip \u00a7f" + role.player);
    }
}

function handleEyeRightClick(c, p)
{
    if (!isMemberPlayer(p.getName())) return;

    var item = getHeldItem(c, p);
    var text = itemText(item);
    var fingerprint = itemFingerprintFromText(text);

    if (fingerprint.length === 0 || isAirItemText(text)) return;

    var state = loadState(c);
    var matchedRole = roleForFingerprint(state, fingerprint);
    if (!matchedRole) return;

    safeCancel(c);

    if (!canUseEye(p, matchedRole))
    {
        p.send(TAG + "\u00a7cBu goz sana bagli degil.");
        return;
    }

    openTelepathyMenu(c, p);
}

function openTelepathyMenu(c, p)
{
    var self = roleByPlayer(p.getName());
    if (!self)
    {
        p.send(TAG + "\u00a7cDarkBlood kardesi degilsin.");
        return;
    }

    var ui = mappet.createUI(c, "handler").background();
    var panel = ui.graphics().id("darkblood_panel");
    var click = ui.click().id("click");

    panel.rxy(0.5, 0.5).wh(MENU_W, MENU_H).anchor(0.5);
    click.rxy(0.5, 0.5).wh(MENU_W, MENU_H).anchor(0.5).updateDelay(0);

    p.getStates().setString(UI_MODE_KEY, "menu");

    panel.rect(0, 0, MENU_W, MENU_H, C_BG);
    panel.rect(0, 0, MENU_W, 28, C_HEAD);
    panel.rect(0, 28, MENU_W, 1, C_LINE);
    panel.text("DARK BLOOD TELEPATI", 12, 8, C_RED, 0.0, 0.0);
    drawUiButton(panel, 330, 5, 18, 18, "X", C_TEXT, C_BUTTON_DARK);

    panel.text("Kimlik: " + self.rp, 16, 44, roleColorInt(self), 0.0, 0.0);

    var y = 72;
    drawUiButton(panel, 30, y, 300, 24, "Genel", C_RED, C_BUTTON);
    y += 34;

    for (var i = 0; i < MEMBERS.length; i++)
    {
        var role = MEMBERS[i];
        if (role.id === self.id) continue;
        if (!findPlayer(c, role.player)) continue;

        drawUiButton(panel, 30, y, 300, 24, role.rp, roleColorInt(role), C_BUTTON);
        y += 34;
    }

    drawUiButton(panel, 120, 184, 120, 20, "Kapat", C_MUTED, C_BUTTON_DARK);

    p.openUI(ui, true);
}

function openMessageMenu(c, p, targetRole)
{
    var self = roleByPlayer(p.getName());
    if (!self) return;

    var ui = mappet.createUI(c, "handler").background();
    var panel = ui.graphics().id("darkblood_panel");
    var click = ui.click().id("click");

    panel.rxy(0.5, 0.5).wh(MESSAGE_W, MESSAGE_H).anchor(0.5);
    click.rxy(0.5, 0.5).wh(MESSAGE_W, MESSAGE_H).anchor(0.5).updateDelay(0);

    p.getStates().setString(UI_MODE_KEY, "message");
    p.getStates().setString(SELECTED_TARGET_KEY, targetRole.id);

    panel.rect(0, 0, MESSAGE_W, MESSAGE_H, C_BG);
    panel.rect(0, 0, MESSAGE_W, 28, C_HEAD);
    panel.rect(0, 28, MESSAGE_W, 1, C_LINE);
    panel.text("TELEPATI MESAJI", 12, 8, C_RED, 0.0, 0.0);
    drawUiButton(panel, 380, 5, 18, 18, "X", C_TEXT, C_BUTTON_DARK);

    panel.text("Gonderen: " + self.rp, 16, 44, roleColorInt(self), 0.0, 0.0);
    panel.text("Hedef: " + targetRole.rp, 224, 44, roleColorInt(targetRole), 0.0, 0.0);

    ui.textbox("", TEXTBOX_LIMIT).id("telepathy_text")
        .rx(0.5, -MESSAGE_W / 2 + 18).ry(0.5, -MESSAGE_H / 2 + 72).wh(374, 24).anchor(0, 0)
        .tooltip("Telepati mesaji.", 1);

    drawUiButton(panel, 18, 112, 116, 24, "Gonder", C_RED, C_BUTTON);
    drawUiButton(panel, 146, 112, 116, 24, "Geri", C_TEXT, C_BUTTON_DARK);
    drawUiButton(panel, 274, 112, 116, 24, "Kapat", C_MUTED, C_BUTTON_DARK);

    panel.text("Mesaj normal chat'e dusmez.", 18, 162, C_MUTED, 0.0, 0.0);

    p.openUI(ui, true);
}

function sendTelepathy(c, sender, targetRole, text)
{
    var senderRole = roleByPlayer(sender.getName());
    if (!senderRole) return;

    if (targetRole && targetRole.id === GENERAL_TARGET_ID)
    {
        sendGeneralTelepathy(c, sender, senderRole, text);
        return;
    }

    var target = findPlayer(c, targetRole.player);
    if (!target)
    {
        sender.send(TAG + targetRole.color + targetRole.rp + " \u00a78su an bag disinda.");
        return;
    }

    var clean = trim(text);
    if (clean.length > TEXTBOX_LIMIT) clean = clean.substring(0, TEXTBOX_LIMIT);

    var toTarget = "\u00a74\u00a7l[Telepati] " + senderRole.color + senderRole.rp + " \u00a78>> \u00a7f" + clean;
    var toSender = "\u00a74\u00a7l[Telepati] \u00a78>> " + targetRole.color + targetRole.rp + "\u00a78: \u00a7f" + clean;

    try { target.send(toTarget); } catch (e1) {}
    try { sender.send(toSender); } catch (e2) {}

    var sp = sender.getPosition();
    var tp = target.getPosition();
    play(sender.getWorld(), "minecraft:block.enchantment_table.use", sp.x, sp.y + 1.0, sp.z, 0.65, 0.65);
    play(target.getWorld(), "minecraft:block.enchantment_table.use", tp.x, tp.y + 1.0, tp.z, 0.75, 0.72);
}

function drawUiButton(panel, x, y, w, h, label, textColor, bgColor)
{
    panel.rect(x, y, w, h, C_BUTTON_BORDER);
    panel.rect(x + 1, y + 1, w - 2, h - 2, bgColor);
    panel.rect(x + 2, y + 2, w - 4, 1, C_BUTTON_INNER);
    panel.text(label, x + w / 2, y + Math.floor((h - 9) / 2), textColor, 0.5, 0.0);
}

function readClickPoint(data)
{
    if (!data) return null;

    try
    {
        var list = data.getList("click");
        if (!list) return null;

        try
        {
            if (list.size && list.size() < 2) return null;
        }
        catch (e1) {}

        var x = null;
        var y = null;

        try { x = Number(list.getFloat(0)); y = Number(list.getFloat(1)); } catch (e2) {}
        if (x === null || y === null || isNaN(x) || isNaN(y))
        {
            try { x = Number(list.get(0)); y = Number(list.get(1)); } catch (e3) {}
        }
        if (x === null || y === null || isNaN(x) || isNaN(y))
        {
            try { x = Number(list[0]); y = Number(list[1]); } catch (e4) {}
        }

        if (x === null || y === null || isNaN(x) || isNaN(y)) return null;

        return { x: Math.floor(x), y: Math.floor(y) };
    }
    catch (e5) {}

    return null;
}

function inside(point, x, y, w, h)
{
    return point && point.x >= x && point.x <= x + w && point.y >= y && point.y <= y + h;
}

function roleColorInt(role)
{
    if (!role) return C_TEXT;
    if (role.id === "bloodbound") return C_RED;
    if (role.id === "crimsonshade") return 0xFFFF3A3A;
    if (role.id === "bloodbearer") return C_PURPLE;
    if (role.id === GENERAL_TARGET_ID) return C_RED;
    return C_TEXT;
}

function sendGeneralTelepathy(c, sender, senderRole, text)
{
    var clean = trim(text);
    if (clean.length > TEXTBOX_LIMIT) clean = clean.substring(0, TEXTBOX_LIMIT);

    var message = "\u00a74\u00a7l[Telepati Genel] " + senderRole.color + senderRole.rp + " \u00a78>> \u00a7f" + clean;
    var sent = 0;

    for (var i = 0; i < MEMBERS.length; i++)
    {
        var role = MEMBERS[i];
        var target = findPlayer(c, role.player);

        if (!target && equalsName(sender.getName(), role.player)) target = sender;
        if (!target) continue;

        try
        {
            target.send(message);
            sent++;

            var pos = target.getPosition();
            play(target.getWorld(), "minecraft:block.enchantment_table.use", pos.x, pos.y + 1.0, pos.z, 0.7, 0.68);
        }
        catch (e1) {}
    }

    if (sent === 0)
    {
        sender.send(TAG + "\u00a7eAktif DarkBlood baglantisi yok.");
    }
}

function sendStatus(c, p)
{
    var state = loadState(c);
    p.send(TAG + "\u00a77DarkBlood goz kayitlari:");

    for (var i = 0; i < MEMBERS.length; i++)
    {
        var role = MEMBERS[i];
        var eye = state.eyes[role.id];

        if (eye)
        {
            p.send("\u00a78- " + role.color + role.rp + "\u00a77: kayitli \u00a78/ atan: \u00a7f" + eye.assignedBy);
        }
        else
        {
            p.send("\u00a78- " + role.color + role.rp + "\u00a77: \u00a7cyok");
        }
    }
}

function canAssignRole(p, role)
{
    return isAdmin(p) || equalsName(p.getName(), role.player);
}

function canUseEye(p, role)
{
    if (!isMemberPlayer(p.getName())) return false;
    if (isAdmin(p)) return true;
    return equalsName(p.getName(), role.player);
}

function roleForFingerprint(state, fingerprint)
{
    if (!state || !fingerprint) return null;

    for (var i = 0; i < MEMBERS.length; i++)
    {
        var role = MEMBERS[i];
        var eye = state.eyes[role.id];
        if (eye && eye.fingerprint === fingerprint) return role;
    }

    return null;
}

function roleFromEyeCommand(key)
{
    for (var i = 0; i < MEMBERS.length; i++)
    {
        if (key === MEMBERS[i].command) return MEMBERS[i];
    }

    return null;
}

function roleByPlayer(name)
{
    for (var i = 0; i < MEMBERS.length; i++)
    {
        if (equalsName(name, MEMBERS[i].player)) return MEMBERS[i];
    }

    return null;
}

function roleById(id)
{
    for (var i = 0; i < MEMBERS.length; i++)
    {
        if (MEMBERS[i].id === id) return MEMBERS[i];
    }

    return null;
}

function generalTarget()
{
    return { id: GENERAL_TARGET_ID, rp: "Genel", player: "", color: "\u00a74" };
}

function isMemberPlayer(name)
{
    return roleByPlayer(name) !== null;
}

function isAdmin(p)
{
    return p && equalsName(p.getName(), ADMIN);
}

function findPlayer(c, name)
{
    try
    {
        var p = c.getServer().getPlayer(name);
        if (p) return p;
    }
    catch (e1) {}

    return null;
}

function handleBloodPowerCommand(c, p, key, msg)
{
    var handled =
        key === "kan_kovan" || key === "kankovan" || key === "durum" || key === "dbdurum" ||
        key === "kan_yay" || key === "kanyay" || key === "kan_yayilim" || key === "kanyayilim" || key === "yayilim" ||
        key === "kan_gecis" || key === "kangecis" || key === "gecis" ||
        key === "kan_muhur" || key === "kanmuhur" || key === "muhur" ||
        key === "kan_iz" || key === "kaniz" || key === "iz" ||
        key === "muhur_gecis" || key === "muhurgecis" || key === "kan_cikis" || key === "kancikis" || key === "cikis" ||
        key === "kara_kan" || key === "karakan" || key === "kaplama" || key === "zirh" ||
        key === "alan" || key === "alan_kapan" || key === "alankapan" ||
        key === "alan_ekle" || key === "alanekle" ||
        key === "alan_cikar" || key === "alancikar";

    if (!handled) return false;

    safeCancel(c);

    if (!isMemberPlayer(p.getName()))
    {
        p.send(TAG + "\u00a7cBu gucler sadece DarkBlood kardesleri icin.");
        return true;
    }

    if (key === "kan_kovan" || key === "kankovan" || key === "durum" || key === "dbdurum")
    {
        showBloodHive(c, p);
        return true;
    }

    if (key === "kan_yay" || key === "kanyay" || key === "kan_yayilim" || key === "kanyayilim" || key === "yayilim")
    {
        toggleBloodSpread(c, p);
        return true;
    }

    if (key === "kan_gecis" || key === "kangecis" || key === "gecis")
    {
        bloodPoolTransit(c, p, commandTail(msg));
        return true;
    }

    if (key === "kan_muhur" || key === "kanmuhur" || key === "muhur")
    {
        placeBloodMark(c, p);
        return true;
    }

    if (key === "kan_iz" || key === "kaniz" || key === "iz")
    {
        traceBloodMark(c, p);
        return true;
    }

    if (key === "muhur_gecis" || key === "muhurgecis" || key === "kan_cikis" || key === "kancikis" || key === "cikis")
    {
        emergeFromBloodMark(c, p);
        return true;
    }

    if (key === "kara_kan" || key === "karakan" || key === "kaplama" || key === "zirh")
    {
        toggleBloodArmor(c, p);
        return true;
    }

    if (key === "alan")
    {
        openDomain(c, p);
        return true;
    }

    if (key === "alan_kapan" || key === "alankapan")
    {
        closeDomain(c, p);
        return true;
    }

    if (key === "alan_ekle" || key === "alanekle")
    {
        updateDomainParticipant(c, p, msg, true);
        return true;
    }

    if (key === "alan_cikar" || key === "alancikar")
    {
        updateDomainParticipant(c, p, msg, false);
        return true;
    }

    return true;
}

function showBloodHive(c, p)
{
    var selfPos = p.getPosition();
    var selfRole = roleByPlayer(p.getName());

    p.send(TAG + "\u00a74\u00a7lKan Kovan Baglantisi");

    for (var i = 0; i < MEMBERS.length; i++)
    {
        var role = MEMBERS[i];
        var target = findPlayer(c, role.player);

        if (!target)
        {
            p.send("\u00a78- " + role.color + role.rp + "\u00a78: \u00a70tamamen sessiz");
            continue;
        }

        var hp = getHpSafe(target);
        var max = getMaxHpSafe(target);
        var pct = max > 0 ? Math.max(0, Math.min(100, Math.round(hp * 100 / max))) : 100;
        var state = "\u00a7aayakta";

        if (hp <= 0) state = "\u00a70sustu";
        else if (pct <= 25) state = "\u00a74agir yarali";
        else if (pct <= 55) state = "\u00a7ctehlikede";

        var dist = "";
        try
        {
            if (!equalsName(role.player, p.getName()) && sameDimensionSafe(p, target))
            {
                var tp = target.getPosition();
                var dx = tp.x - selfPos.x;
                var dy = tp.y - selfPos.y;
                var dz = tp.z - selfPos.z;
                dist = "\u00a78 / \u00a77" + Math.round(Math.sqrt(dx * dx + dy * dy + dz * dz)) + " blok";
            }
        }
        catch (e1) {}

        var own = selfRole && selfRole.id === role.id ? "\u00a78 (sen)" : "";
        p.send("\u00a78- " + role.color + role.rp + own + "\u00a78: " + state + "\u00a78 / \u00a7f" + pct + "%\u00a78" + dist);
    }

    var mark = loadBloodMark(c);
    if (mark && mark.name)
    {
        p.send("\u00a78Muhur: \u00a74" + mark.name + "\u00a78 / atan: \u00a7f" + mark.byRp);
    }
}

function toggleBloodSpread(c, p)
{
    openBloodSpreadMenu(c, p);
}

function openBloodSpreadMenu(c, p)
{
    var states = p.getStates();
    var mode = "temporary";
    var blockId = BLOOD_SPREAD_DEFAULT_BLOCK;
    var radius = "5";
    var duration = "30";

    try { mode = String(states.getString(BLOOD_SPREAD_MODE_KEY) || "temporary"); } catch (e1) {}
    try { blockId = String(states.getString(BLOOD_SPREAD_BLOCK_KEY) || BLOOD_SPREAD_DEFAULT_BLOCK); } catch (e2) {}
    try { radius = String(states.getString(BLOOD_SPREAD_RADIUS_KEY) || "5"); } catch (e3) {}
    try { duration = String(states.getString(BLOOD_SPREAD_DURATION_KEY) || "30"); } catch (e4) {}

    var permanent = mode === "permanent";

    var ui = mappet.createUI(c, "handler").background();
    var panel = ui.graphics().id("darkblood_spread_panel");
    var click = ui.click().id("click");

    panel.rxy(0.5, 0.5).wh(SPREAD_W, SPREAD_H).anchor(0.5);
    click.rxy(0.5, 0.5).wh(SPREAD_W, SPREAD_H).anchor(0.5).updateDelay(0);

    states.setString(UI_MODE_KEY, "blood_spread");

    panel.rect(0, 0, SPREAD_W, SPREAD_H, C_BG);
    panel.rect(0, 0, SPREAD_W, 28, C_HEAD);
    panel.rect(0, 28, SPREAD_W, 1, C_LINE);
    panel.text("KAN YAYILIMI", 12, 8, C_RED, 0.0, 0.0);
    drawUiButton(panel, 400, 5, 18, 18, "X", C_TEXT, C_BUTTON_DARK);

    panel.text("Block ID", 22, 45, C_MUTED, 0.0, 0.0);
    ui.textbox(blockId, 80).id("db_spread_block")
        .rx(0.5, -SPREAD_W / 2 + 22).ry(0.5, -SPREAD_H / 2 + 60).wh(386, 22).anchor(0, 0)
        .tooltip("Ornek: minecraft:coal_block", 1);

    panel.text("Yaricap", 22, 91, C_MUTED, 0.0, 0.0);
    ui.textbox(radius, 10).id("db_spread_radius")
        .rx(0.5, -SPREAD_W / 2 + 22).ry(0.5, -SPREAD_H / 2 + 106).wh(96, 22).anchor(0, 0);

    panel.text("Sure sn", 136, 91, C_MUTED, 0.0, 0.0);
    ui.textbox(duration, 5).id("db_spread_duration")
        .rx(0.5, -SPREAD_W / 2 + 136).ry(0.5, -SPREAD_H / 2 + 106).wh(96, 22).anchor(0, 0);

    drawUiButton(panel, 254, 104, 72, 24, permanent ? "Gecici" : "Gecici", permanent ? C_MUTED : C_RED, permanent ? C_BUTTON_DARK : C_BUTTON);
    drawUiButton(panel, 336, 104, 72, 24, "Kalici", permanent ? C_RED : C_MUTED, permanent ? C_BUTTON : C_BUTTON_DARK);

    panel.text(permanent ? "Kalici secili: geri kapanmaz." : "Gecici secili: sure bitince nbt ile geri kapanir.", 22, 148, C_MUTED, 0.0, 0.0);

    drawUiButton(panel, 22, 190, 122, 28, "Yay", C_RED, C_BUTTON);
    drawUiButton(panel, 154, 190, 122, 28, "Geri Cek", C_TEXT, C_BUTTON_DARK);
    drawUiButton(panel, 286, 190, 122, 28, "Kapat", C_MUTED, C_BUTTON_DARK);

    p.openUI(ui, true);
}

function handleBloodSpreadMenuClick(c, p, ctx, point, data)
{
    if (inside(point, 400, 5, 18, 18) || inside(point, 286, 190, 122, 28))
    {
        p.closeUI();
        return;
    }

    saveBloodSpreadMenuData(p, data);

    if (inside(point, 254, 104, 72, 24))
    {
        p.getStates().setString(BLOOD_SPREAD_MODE_KEY, "temporary");
        openBloodSpreadMenu(c, p);
        return;
    }

    if (inside(point, 336, 104, 72, 24))
    {
        p.getStates().setString(BLOOD_SPREAD_MODE_KEY, "permanent");
        openBloodSpreadMenu(c, p);
        return;
    }

    if (inside(point, 154, 190, 122, 28))
    {
        stopBloodSpread(p, true);
        p.closeUI();
        return;
    }

    if (!inside(point, 22, 190, 122, 28)) return;

    var cfg = readBloodSpreadConfig(p, data);
    if (!cfg.ok)
    {
        p.send(TAG + "\u00a7c" + cfg.error);
        return;
    }

    p.closeUI();
    startBloodSpread(c, p, cfg);
}

function saveBloodSpreadMenuData(p, data)
{
    var states = p.getStates();
    var blockId = trim(getDataString(data, "db_spread_block", ""));
    var radius = trim(getDataString(data, "db_spread_radius", ""));
    var duration = trim(getDataString(data, "db_spread_duration", ""));

    if (blockId.length > 0) states.setString(BLOOD_SPREAD_BLOCK_KEY, blockId);
    if (radius.length > 0) states.setString(BLOOD_SPREAD_RADIUS_KEY, radius);
    if (duration.length > 0) states.setString(BLOOD_SPREAD_DURATION_KEY, duration);
}

function readBloodSpreadConfig(p, data)
{
    saveBloodSpreadMenuData(p, data);

    var states = p.getStates();
    var blockId = BLOOD_SPREAD_DEFAULT_BLOCK;
    var radius = 5;
    var duration = 30;
    var mode = "temporary";

    try { blockId = String(states.getString(BLOOD_SPREAD_BLOCK_KEY) || BLOOD_SPREAD_DEFAULT_BLOCK); } catch (e1) {}
    try { radius = Number(states.getString(BLOOD_SPREAD_RADIUS_KEY) || "5"); } catch (e2) {}
    try { duration = Number(states.getString(BLOOD_SPREAD_DURATION_KEY) || "30"); } catch (e3) {}
    try { mode = String(states.getString(BLOOD_SPREAD_MODE_KEY) || "temporary"); } catch (e4) {}

    blockId = normalizeBlockId(blockId);
    if (blockId.length === 0) return { ok: false, error: "Block ID bos olamaz." };

    if (!isFinite(radius) || radius < 1) radius = 1;
    radius = Math.floor(radius);

    if (!isFinite(duration) || duration < 3) duration = 3;
    if (duration > 600) duration = 600;
    duration = Math.floor(duration);

    var testState = null;
    try { testState = mappet.createBlockState(blockId, 0); }
    catch (e5) {}
    if (!testState) return { ok: false, error: "Block ID gecersiz: " + blockId };

    states.setString(BLOOD_SPREAD_BLOCK_KEY, blockId);
    states.setString(BLOOD_SPREAD_RADIUS_KEY, String(radius));
    states.setString(BLOOD_SPREAD_DURATION_KEY, String(duration));

    return {
        ok: true,
        blockId: blockId,
        radius: radius,
        durationSeconds: duration,
        permanent: mode === "permanent"
    };
}

function normalizeBlockId(text)
{
    var s = trim(String(text || ""));
    s = s.replace(/\s+/g, "");
    if (s.length === 0) return "";
    if (s.indexOf(":") < 0) s = "minecraft:" + s;
    return s;
}

function bloodPoolKey(prefix, name)
{
    return prefix + lower(String(name || "")).replace(/[^a-z0-9_]/g, "_");
}

function isBloodPoolActive(name)
{
    var pool = getBloodPool(name);
    if (!pool || !pool.active) return false;
    if (pool.permanent || pool.restoring) return true;
    return Number(pool.expiresAt || 0) > nowMs() || Number(pool.holdUntil || 0) > nowMs();
}

function getBloodPool(name)
{
    try
    {
        var raw = String(mappet.get(bloodPoolKey(BLOOD_POOL_PREFIX, name)) || "");
        if (raw.length > 0) return JSON.parse(raw);
    }
    catch (e) {}

    return null;
}

function setBloodPool(name, pool)
{
    try { mappet.set(bloodPoolKey(BLOOD_POOL_PREFIX, name), JSON.stringify(pool || {})); } catch (e) {}
}

function setBloodPoolRun(name, runId)
{
    try { mappet.set(bloodPoolKey(BLOOD_POOL_RUN_PREFIX, name), Number(runId)); } catch (e) {}
}

function getBloodPoolRun(name)
{
    try { return Number(mappet.get(bloodPoolKey(BLOOD_POOL_RUN_PREFIX, name)) || 0); } catch (e) {}
    return 0;
}

function startBloodSpread(c, p, cfg)
{
    var pos = p.getPosition();
    var role = roleByPlayer(p.getName());
    var runId = nowMs();
    cfg = cfg || {
        blockId: BLOOD_SPREAD_DEFAULT_BLOCK,
        radius: BLOOD_POOL_RADIUS,
        durationSeconds: BLOOD_POOL_LIFE_MS / 1000,
        permanent: false
    };
    var radiusValue = Math.max(1, Math.floor(Number(cfg.radius || BLOOD_POOL_RADIUS)));

    var pool = {
        active: true,
        owner: p.getName(),
        ownerRp: role ? role.rp : p.getName(),
        x: pos.x,
        y: pos.y,
        z: pos.z,
        dim: getDimensionSafe(p),
        createdAt: nowMs(),
        expiresAt: cfg.permanent ? 9999999999999 : nowMs() + BLOOD_POOL_LIFE_MS,
        runId: runId,
        blockId: cfg.blockId || BLOOD_SPREAD_DEFAULT_BLOCK,
        radius: radiusValue,
        permanent: Boolean(cfg.permanent),
        durationMs: Math.max(3000, Number(cfg.durationSeconds || 30) * 1000),
        saved: [],
        savedMap: {},
        spreadDone: false,
        restoring: false,
        restoreIndex: null,
        holdUntil: 0,
        scanR: 0,
        scanDx: 0,
        scanDz: 0,
        scanReady: false,
        generatedDone: false,
        frontier: [],
        frontierMap: {},
        visited: {},
        visitedCount: 0,
        organicSeed: Math.floor(Math.random() * 9000000),
        pulse: 0,
        soundPulse: 0
    };

    setBloodPool(p.getName(), pool);
    setBloodPoolRun(p.getName(), runId);

    play(p.getWorld(), "minecraft:block.fire.extinguish", pos.x, pos.y + 0.1, pos.z, 1.1, 0.42);
    play(p.getWorld(), "minecraft:entity.wither.spawn", pos.x, pos.y + 0.1, pos.z, 0.42, 0.58);
    play(p.getWorld(), "minecraft:block.portal.trigger", pos.x, pos.y + 0.1, pos.z, 0.72, 0.34);
    p.send(TAG + "\u00a70Kara kan virus gibi yayiliyor. \u00a78" + pool.blockId + " / r=" + pool.radius + (pool.permanent ? " / kalici" : " / " + cfg.durationSeconds + "sn"));

    c.scheduleScript(BLOOD_POOL_LOOP_TICKS, function(ctx) {
        bloodSpreadLoop(ctx, p.getName(), runId, 1);
    });
}

function stopBloodSpread(p, announce)
{
    var pool = getBloodPool(p.getName());
    if (pool)
    {
        if (pool.saved && pool.saved.length > 0 && !pool.permanent)
        {
            pool.restoring = true;
            pool.spreadDone = true;
            pool.holdUntil = nowMs();
            pool.active = true;
        }
        else
        {
            pool.active = false;
        }
    }
    setBloodPool(p.getName(), pool || { active: false });

    if (announce) p.send(TAG + "\u00a78Kara kan geri cekildi.");
}

function bloodSpreadLoop(c, ownerName, runId, tick)
{
    var pool = getBloodPool(ownerName);
    if (!pool || !pool.active) return;
    if (getBloodPoolRun(ownerName) !== Number(runId)) return;

    var world = c.getWorld();
    var changed = false;

    if (pool.restoring)
    {
        changed = restoreBloodSpreadBatch(world, pool);
        if (!pool.active)
        {
            setBloodPool(ownerName, pool);
            return;
        }
    }
    else if (!pool.spreadDone)
    {
        changed = spreadBloodBatch(world, pool);
        if (pool.spreadDone)
        {
            pool.holdUntil = pool.permanent ? 9999999999999 : nowMs() + Number(pool.durationMs || BLOOD_POOL_LIFE_MS);
        }
    }
    else if (!pool.permanent && Number(pool.holdUntil || 0) <= nowMs())
    {
        pool.restoring = true;
        changed = true;
    }

    spawnBloodPool(world, pool, tick);
    if (changed || tick % 8 === 0) setBloodPool(ownerName, pool);

    c.scheduleScript(BLOOD_POOL_LOOP_TICKS, function(ctx) {
        bloodSpreadLoop(ctx, ownerName, runId, tick + 1);
    });
}

function buildBloodSpreadCoords(world, pos, radius)
{
    return [];
}

function nextBloodSpreadCoord(world, pool)
{
    var radius = Math.max(1, Math.floor(Number(pool.radius || 1)));
    var cx = Math.floor(Number(pool.x || 0));
    var cy = Math.floor(Number(pool.y || 0)) - 1;
    var cz = Math.floor(Number(pool.z || 0));
    var radiusSq = radius * radius;

    if (!pool.frontier) pool.frontier = [];
    if (!pool.frontierMap) pool.frontierMap = {};
    if (!pool.visited) pool.visited = {};
    if (!pool.scanReady)
    {
        addBloodSpreadFrontier(pool, cx, cz);
        addBloodSpreadFrontier(pool, cx + 1, cz);
        addBloodSpreadFrontier(pool, cx - 1, cz);
        addBloodSpreadFrontier(pool, cx, cz + 1);
        addBloodSpreadFrontier(pool, cx, cz - 1);
        pool.scanReady = true;
    }

    var guard = BLOOD_SPREAD_BATCH * BLOOD_SPREAD_SCAN_MULT;
    while (pool.frontier.length > 0 && guard-- > 0)
    {
        var idx = Math.floor(Math.random() * pool.frontier.length);
        var point = pool.frontier[idx];
        pool.frontier[idx] = pool.frontier[pool.frontier.length - 1];
        pool.frontier.pop();
        if (!point) continue;

        var x = Math.floor(Number(point.x || 0));
        var z = Math.floor(Number(point.z || 0));
        var fkey = bloodSpreadVisitKey(x, z);
        delete pool.frontierMap[fkey];
        if (pool.visited[fkey]) continue;

        var dx = x - cx;
        var dz = z - cz;
        if (dx * dx + dz * dz > radiusSq) continue;

        pool.visited[fkey] = true;
        pool.visitedCount = Number(pool.visitedCount || 0) + 1;
        if (pool.visitedCount > BLOOD_SPREAD_VISITED_LIMIT) trimBloodSpreadVisited(pool);

        addBloodSpreadBranches(pool, x, z, cx, cz, radiusSq);

        var y = findBloodSurfaceY(world, x, z, cy);
        if (y < 0) continue;

        return { x: x, y: y, z: z };
    }

    pool.generatedDone = true;
    return null;
}

function bloodSpreadVisitKey(x, z)
{
    return String(Math.floor(Number(x || 0))) + "," + String(Math.floor(Number(z || 0)));
}

function addBloodSpreadFrontier(pool, x, z)
{
    if (!pool.frontier) pool.frontier = [];
    if (!pool.frontierMap) pool.frontierMap = {};
    if (!pool.visited) pool.visited = {};

    x = Math.floor(Number(x || 0));
    z = Math.floor(Number(z || 0));
    var key = bloodSpreadVisitKey(x, z);
    if (pool.visited[key] || pool.frontierMap[key]) return false;

    pool.frontierMap[key] = true;
    pool.frontier.push({ x: x, z: z });

    while (pool.frontier.length > BLOOD_SPREAD_FRONTIER_LIMIT)
    {
        var cut = Math.floor(Math.random() * pool.frontier.length);
        var removed = pool.frontier[cut];
        pool.frontier[cut] = pool.frontier[pool.frontier.length - 1];
        pool.frontier.pop();
        if (removed) delete pool.frontierMap[bloodSpreadVisitKey(removed.x, removed.z)];
    }

    return true;
}

function addBloodSpreadBranches(pool, x, z, cx, cz, radiusSq)
{
    var dirs = [
        [1, 0], [-1, 0], [0, 1], [0, -1],
        [1, 1], [1, -1], [-1, 1], [-1, -1]
    ];

    var count = 2 + Math.floor(Math.random() * 4);
    for (var i = 0; i < count; i++)
    {
        var d = dirs[Math.floor(Math.random() * dirs.length)];
        var step = Math.random() < 0.22 ? 2 : 1;
        var nx = x + d[0] * step;
        var nz = z + d[1] * step;
        var dx = nx - cx;
        var dz = nz - cz;
        if (dx * dx + dz * dz <= radiusSq) addBloodSpreadLine(pool, x, z, nx, nz, cx, cz, radiusSq);
    }

    if (Math.random() < 0.28)
    {
        var a = Math.random() * Math.PI * 2.0;
        var jump = 2 + Math.floor(Math.random() * 4);
        var jx = x + Math.round(Math.cos(a) * jump);
        var jz = z + Math.round(Math.sin(a) * jump);
        var jdx = jx - cx;
        var jdz = jz - cz;
        if (jdx * jdx + jdz * jdz <= radiusSq) addBloodSpreadLine(pool, x, z, jx, jz, cx, cz, radiusSq);
    }
}

function addBloodSpreadLine(pool, x1, z1, x2, z2, cx, cz, radiusSq)
{
    var dx = x2 - x1;
    var dz = z2 - z1;
    var steps = Math.max(Math.abs(dx), Math.abs(dz));
    if (steps < 1)
    {
        addBloodSpreadFrontier(pool, x2, z2);
        return;
    }

    for (var i = 1; i <= steps; i++)
    {
        var x = Math.round(x1 + dx * i / steps);
        var z = Math.round(z1 + dz * i / steps);
        var rx = x - cx;
        var rz = z - cz;
        if (rx * rx + rz * rz <= radiusSq) addBloodSpreadFrontier(pool, x, z);
    }
}

function trimBloodSpreadVisited(pool)
{
    pool.visited = {};
    pool.visitedCount = 0;
    for (var i = 0; i < pool.saved.length; i++)
    {
        var b = pool.saved[i];
        if (!b) continue;
        pool.visited[bloodSpreadVisitKey(b.x, b.z)] = true;
        pool.visitedCount++;
        if (pool.visitedCount > BLOOD_SPREAD_VISITED_LIMIT) break;
    }
}

function findBloodSurfaceY(world, x, z, refY)
{
    for (var y = refY + 3; y >= refY - 5; y--)
    {
        if (y < 0 || y > 255) continue;

        var block = null;
        try { block = world.getBlock(x, y, z); } catch (e1) {}
        if (!block || isAirBlock(block)) continue;

        return y;
    }

    return -1;
}

function spreadBloodBatch(world, pool)
{
    if (!pool.saved) pool.saved = [];
    if (!pool.savedMap) pool.savedMap = {};

    var changed = 0;
    var attempts = 0;
    var lastCoord = null;
    var maxAttempts = BLOOD_SPREAD_BATCH * BLOOD_SPREAD_SCAN_MULT;

    while (changed < BLOOD_SPREAD_BATCH && attempts < maxAttempts)
    {
        attempts++;
        var coord = nextBloodSpreadCoord(world, pool);
        if (!coord) break;

        var block = null;
        try { block = world.getBlock(coord.x, coord.y, coord.z); } catch (e1) {}
        if (!block || isAirBlock(block)) continue;

        var currentId = blockId(block);
        saveBloodBlockSnapshot(world, pool, coord.x, coord.y, coord.z, block);

        if (currentId !== pool.blockId)
        {
            if (!setBlockStateSafe(world, coord.x, coord.y, coord.z, pool.blockId, 0)) continue;
        }

        spawnBloodBlockFx(world, coord.x, coord.y, coord.z, false);
        lastCoord = coord;
        changed++;
    }

    if (changed > 0)
    {
        pool.pulse = Number(pool.pulse || 0) + changed;
        pool.soundPulse = Number(pool.soundPulse || 0) - 1;
        if (pool.soundPulse <= 0)
        {
            playBloodSpreadPulse(world, pool, lastCoord, changed);
            pool.soundPulse = 2 + Math.floor(Math.random() * 3);
        }
    }

    if (pool.generatedDone)
    {
        pool.spreadDone = true;
        play(world, "minecraft:block.portal.trigger", pool.x, pool.y + 0.4, pool.z, 1.05, 0.38);
        play(world, "minecraft:entity.wither.ambient", pool.x, pool.y + 0.4, pool.z, 0.75, 0.32);
    }

    return changed > 0 || pool.spreadDone;
}

function playBloodSpreadPulse(world, pool, coord, changed)
{
    if (!coord) coord = { x: pool.x, y: pool.y, z: pool.z };

    var x = Number(coord.x || pool.x) + 0.5;
    var y = Number(coord.y || pool.y) + 0.8;
    var z = Number(coord.z || pool.z) + 0.5;
    var pitch = 0.32 + Math.random() * 0.18;
    var volume = Math.min(1.15, 0.58 + Number(changed || 1) * 0.025);

    play(world, "minecraft:block.slime.place", x, y, z, volume, pitch);
    play(world, "minecraft:entity.slime.squish", x, y, z, volume * 0.78, pitch + 0.18);

    if (Math.random() < 0.52)
    {
        play(world, "minecraft:block.lava.pop", x, y, z, 0.62, 0.42 + Math.random() * 0.16);
    }

    if (Math.random() < 0.25)
    {
        play(world, "minecraft:entity.wither.hurt", pool.x, pool.y + 0.6, pool.z, 0.32, 0.35);
    }
}

function restoreBloodSpreadBatch(world, pool)
{
    if (!pool.saved || pool.saved.length === 0)
    {
        pool.active = false;
        return true;
    }

    if (pool.restoreIndex === undefined || pool.restoreIndex === null || isNaN(Number(pool.restoreIndex)))
    {
        pool.restoreIndex = pool.saved.length - 1;
    }

    var changed = 0;
    var lastRestored = null;

    while (pool.restoreIndex >= 0 && changed < BLOOD_RESTORE_BATCH)
    {
        var b = pool.saved[pool.restoreIndex--];
        if (!b) continue;

        restoreBloodBlock(world, b);
        spawnBloodBlockFx(world, b.x, b.y, b.z, true);
        lastRestored = b;
        changed++;
    }

    if (changed > 0)
    {
        pool.restoreSoundPulse = Number(pool.restoreSoundPulse || 0) - 1;
        if (pool.restoreSoundPulse <= 0)
        {
            playBloodReturnPulse(world, pool, lastRestored, changed);
            pool.restoreSoundPulse = 2 + Math.floor(Math.random() * 3);
        }
    }

    if (pool.restoreIndex < 0)
    {
        pool.active = false;
        pool.restoring = false;
        play(world, "minecraft:block.lava.extinguish", pool.x, pool.y + 0.2, pool.z, 1.05, 0.52);
        play(world, "minecraft:block.portal.trigger", pool.x, pool.y + 0.2, pool.z, 0.65, 0.42);
    }

    return changed > 0;
}

function playBloodReturnPulse(world, pool, coord, changed)
{
    if (!coord) coord = { x: pool.x, y: pool.y, z: pool.z };

    var x = Number(coord.x || pool.x) + 0.5;
    var y = Number(coord.y || pool.y) + 0.8;
    var z = Number(coord.z || pool.z) + 0.5;
    var pitch = 0.48 + Math.random() * 0.18;
    var volume = Math.min(1.0, 0.48 + Number(changed || 1) * 0.018);

    play(world, "minecraft:block.lava.extinguish", x, y, z, volume, pitch);
    if (Math.random() < 0.45)
    {
        play(world, "minecraft:entity.slime.squish", x, y, z, volume * 0.68, pitch + 0.12);
    }
}

function saveBloodBlockSnapshot(world, pool, x, y, z, block)
{
    var key = blockKey(x, y, z);
    if (pool.savedMap[key]) return;

    var id = blockId(block);
    var meta = 0;
    try { meta = Number(block.getMeta()); } catch (e1) {}

    var tile = "";
    try
    {
        if (world.hasTileEntity && world.hasTileEntity(x, y, z))
        {
            var te = world.getTileEntity(x, y, z);
            if (te) tile = String(te.getData());
        }
    }
    catch (e2) {}

    pool.savedMap[key] = true;
    pool.saved.push({ x: x, y: y, z: z, id: id, meta: meta, tile: tile });
}

function restoreBloodBlock(world, b)
{
    var state = null;
    try { state = mappet.createBlockState(String(b.id), Number(b.meta || 0)); } catch (e1) {}
    if (!state) return false;

    try
    {
        if (b.tile && String(b.tile).length > 0)
        {
            world.setTileEntity(b.x, b.y, b.z, state, mappet.createCompound(String(b.tile)));
        }
        else
        {
            world.setBlock(state, b.x, b.y, b.z);
        }

        return true;
    }
    catch (e2)
    {
        try { world.setBlock(state, b.x, b.y, b.z); return true; } catch (e3) {}
    }

    return false;
}

function setBlockStateSafe(world, x, y, z, id, meta)
{
    try
    {
        world.setBlock(mappet.createBlockState(String(id), Number(meta || 0)), x, y, z);
        return true;
    }
    catch (e1) {}

    return false;
}

function spawnBloodBlockFx(world, x, y, z, restoring)
{
    var cx = x + 0.5;
    var cy = y + 1.05;
    var cz = z + 0.5;

    if (restoring)
    {
        spawnDbParticle(world, "smoke", cx, cy, cz, 3, 0.18, 0.06, 0.18, 0.006);
        spawnRedDust(world, cx, cy, cz, 0.45, 0.0, 0.0, 0.8);
    }
    else
    {
        spawnDbParticle(world, "largesmoke", cx, cy + 0.02, cz, 2, 0.16, 0.03, 0.16, 0.014);
        spawnDbParticle(world, "smoke", cx, cy, cz, 4, 0.24, 0.08, 0.24, 0.012);
        spawnRedDust(world, cx, cy + 0.02, cz, 0.18, 0.0, 0.0, 1.15);

        for (var i = 0; i < 3; i++)
        {
            var ox = (Math.random() - 0.5) * 0.74;
            var oz = (Math.random() - 0.5) * 0.74;
            spawnRedDust(world, cx + ox, cy + 0.03, cz + oz, 0.11, 0.0, 0.0, 0.72 + Math.random() * 0.35);
        }
    }

    if (((x * 31 + y * 13 + z * 17) & 7) === 0)
    {
        play(world, restoring ? "minecraft:block.lava.extinguish" : "minecraft:block.slime.place", cx, cy, cz, restoring ? 0.28 : 0.34, restoring ? 0.65 : 0.36);
    }
}

function spawnBloodPool(world, pool, tick)
{
    var phase = tick * 0.14;
    var saved = pool.saved || [];
    var sample = Math.min(saved.length, pool.spreadDone ? 24 : 34);

    for (var i = 0; i < sample; i++)
    {
        var b = saved[Math.floor(Math.random() * saved.length)];
        if (!b) continue;

        var x = Number(b.x) + 0.5 + (Math.random() - 0.5) * 0.55;
        var y = Number(b.y) + 1.03 + Math.sin(phase + i) * 0.018;
        var z = Number(b.z) + 0.5 + (Math.random() - 0.5) * 0.55;

        if (i % 4 === 0) spawnDbParticle(world, "smoke", x, y, z, 1, 0.025, 0.0, 0.025, 0.003);
        spawnRedDust(world, x, y + 0.015, z, 0.075, 0.0, 0.0, 0.72 + Math.random() * 0.35);
    }

    for (var j = 0; j < 12; j++)
    {
        var a = phase * 1.7 + j * 0.9 + Math.sin(j * 11.3) * 0.45;
        var rr = 0.22 + (j % 5) * 0.19 + Math.random() * 0.12;
        spawnRedDust(world, pool.x + Math.cos(a) * rr, pool.y + 0.08, pool.z + Math.sin(a) * rr, 0.14, 0.0, 0.0, 0.95);
    }
}

function bloodPoolTransit(c, p, arg)
{
    var near = nearestBloodPool(p, true);
    if (!near)
    {
        p.send(TAG + "\u00a78Yakinda kara kan gecidi yok. Once \u00a74!kan_yay\u00a78.");
        return;
    }

    var target = findBloodTransitTarget(c, p, arg);
    if (!target)
    {
        p.send(TAG + "\u00a78Gecilecek kardes bulunamadi.");
        return;
    }

    var from = p.getPosition();
    var to = target.getPosition();
    spawnTransitBurst(p.getWorld(), from.x, from.y + 0.8, from.z);

    try { p.setPosition(to.x + 0.8, to.y, to.z + 0.8); } catch (e1) {}
    try { p.setFallDistance(0); } catch (e2) {}

    var np = p.getPosition();
    spawnTransitBurst(p.getWorld(), np.x, np.y + 0.8, np.z);
    play(p.getWorld(), "minecraft:block.portal.travel", np.x, np.y + 1.0, np.z, 0.8, 0.65);
    p.send(TAG + "\u00a74Kara kan seni " + roleNameByPlayer(target.getName()) + "\u00a74 tarafina tasidi.");
}

function nearestBloodPool(player, requireNear)
{
    var best = null;
    var bestDist = 999999.0;
    var pos = player.getPosition();

    for (var i = 0; i < MEMBERS.length; i++)
    {
        var pool = getBloodPool(MEMBERS[i].player);
        if (!pool || !pool.active) continue;
        if (!pool.permanent && !pool.restoring && Number(pool.holdUntil || pool.expiresAt || 0) <= nowMs()) continue;
        if (Number(pool.dim) !== getDimensionSafe(player)) continue;

        var dx = pos.x - Number(pool.x);
        var dy = pos.y - Number(pool.y);
        var dz = pos.z - Number(pool.z);
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (d < bestDist)
        {
            best = pool;
            bestDist = d;
        }
    }

    if (requireNear && best && bestDist > Number(best.radius || BLOOD_POOL_RADIUS) + 1.3) return null;
    return best;
}

function findBloodTransitTarget(c, p, arg)
{
    var wanted = commandKey(arg || "");

    if (wanted.length > 0)
    {
        for (var i = 0; i < MEMBERS.length; i++)
        {
            var role = MEMBERS[i];
            if (commandKey(role.rp) === wanted || commandKey(role.player) === wanted || role.id === wanted)
            {
                if (!equalsName(role.player, p.getName())) return findPlayer(c, role.player);
            }
        }
    }

    var best = null;
    var bestDist = 999999.0;
    var pos = p.getPosition();

    for (var j = 0; j < MEMBERS.length; j++)
    {
        var member = MEMBERS[j];
        if (equalsName(member.player, p.getName())) continue;

        var other = findPlayer(c, member.player);
        if (!other || !sameDimensionSafe(p, other)) continue;

        var op = other.getPosition();
        var dx = op.x - pos.x;
        var dy = op.y - pos.y;
        var dz = op.z - pos.z;
        var d = dx * dx + dy * dy + dz * dz;
        if (d < bestDist)
        {
            best = other;
            bestDist = d;
        }
    }

    return best;
}

function placeBloodMark(c, p)
{
    var target = getRayEntity(p, BLOOD_MARK_RANGE);
    if (!target || !target.isPlayer || !target.isPlayer() || equalsName(target.getName(), p.getName()))
    {
        p.send(TAG + "\u00a78Muhur icin bir oyuncuya bakmalisin.");
        return;
    }

    var role = roleByPlayer(p.getName());
    var pos = target.getPosition();
    var mark = {
        name: target.getName(),
        uuid: uuidOf(target),
        by: p.getName(),
        byRp: role ? role.rp : p.getName(),
        x: pos.x,
        y: pos.y,
        z: pos.z,
        dim: getDimensionSafe(target),
        time: nowMs()
    };

    saveBloodMark(c, mark);
    spawnMarkBurst(target.getWorld(), pos.x, pos.y + 1.0, pos.z);
    play(target.getWorld(), "minecraft:entity.elder_guardian.curse", pos.x, pos.y + 1.0, pos.z, 0.65, 0.45);
    p.send(TAG + "\u00a74" + target.getName() + " \u00a78uzerine kan muhru birakildi.");
}

function traceBloodMark(c, p)
{
    var mark = loadBloodMark(c);
    if (!mark || !mark.name)
    {
        p.send(TAG + "\u00a78Aktif kan muhru yok.");
        return;
    }

    var target = findMarkedEntity(c, mark);
    if (target)
    {
        var pos = target.getPosition();
        mark.x = pos.x; mark.y = pos.y; mark.z = pos.z; mark.dim = getDimensionSafe(target);
        saveBloodMark(c, mark);
        spawnMarkTrace(target.getWorld(), pos.x, pos.y + 1.0, pos.z);
    }

    var pp = p.getPosition();
    var dx = Number(mark.x) - pp.x;
    var dy = Number(mark.y) - pp.y;
    var dz = Number(mark.z) - pp.z;
    var dist = Math.round(Math.sqrt(dx * dx + dy * dy + dz * dz));
    var sameDim = Number(mark.dim) === getDimensionSafe(p);
    var dimText = sameDim ? "\u00a7aAyni boyut" : "\u00a78Farkli boyut";
    var liveText = target ? "\u00a7cCanli iz" : "\u00a78Son iz";
    var dir = sameDim ? bloodDirectionTo(p, mark) : { arrow: "\u2756", text: "boyut disi" };
    var heightText = bloodHeightText(dy);

    p.send("\u00a78\u00a7m--------------------\u00a74\u00a7l KAN MUHRU \u00a78\u00a7m--------------------");
    p.send("\u00a78> \u00a77Hedef: \u00a7f" + mark.name + " \u00a78| " + liveText + " \u00a78| " + dimText);
    p.send("\u00a78> \u00a77Yon: \u00a7c" + dir.arrow + " \u00a7f" + dir.text + " \u00a78| \u00a77Mesafe: \u00a7c" + dist + " blok \u00a78| \u00a77Yukseklik: " + heightText);
    p.send("\u00a78\u00a7m------------------------------------------------");
}

function bloodDirectionTo(player, mark)
{
    var pp = player.getPosition();
    var dx = Number(mark.x) - pp.x;
    var dz = Number(mark.z) - pp.z;
    var len = Math.sqrt(dx * dx + dz * dz);
    if (len < 0.001) return { arrow: "\u25cf", text: "tam ustunde" };

    dx /= len;
    dz /= len;

    var yaw = 0;
    try { yaw = player.getYaw() * Math.PI / 180; } catch (e1) {}

    var fwdX = -Math.sin(yaw);
    var fwdZ = Math.cos(yaw);
    var rightX = -Math.cos(yaw);
    var rightZ = -Math.sin(yaw);
    var f = dx * fwdX + dz * fwdZ;
    var r = dx * rightX + dz * rightZ;
    var angle = Math.atan2(r, f);
    var sector = Math.round(angle / (Math.PI / 4));
    if (sector < 0) sector += 8;
    sector = sector % 8;

    var arrows = ["\u2191", "\u2197", "\u2192", "\u2198", "\u2193", "\u2199", "\u2190", "\u2196"];
    var labels = ["onunde", "sag onunde", "saginda", "sag arkanda", "arkanda", "sol arkanda", "solunda", "sol onunde"];
    return { arrow: arrows[sector], text: labels[sector] };
}

function bloodHeightText(dy)
{
    dy = Math.round(Number(dy || 0));
    if (dy > 2) return "\u00a7cyukarida +" + dy;
    if (dy < -2) return "\u00a74asagida " + dy;
    return "\u00a7fayni seviye";
}

function emergeFromBloodMark(c, p)
{
    var mark = loadBloodMark(c);
    if (!mark || !mark.name)
    {
        p.send(TAG + "\u00a78Aktif kan muhru yok.");
        return;
    }

    var target = findMarkedEntity(c, mark);
    if (!target || !sameDimensionSafe(p, target))
    {
        p.send(TAG + "\u00a78Muhur bedeni bu boyutta yakalanamiyor.");
        return;
    }

    var from = p.getPosition();
    var tp = target.getPosition();
    var yaw = 0;
    try { yaw = target.getYaw() * Math.PI / 180; } catch (e1) {}

    var bx = Math.sin(yaw) * 1.2;
    var bz = -Math.cos(yaw) * 1.2;

    spawnTransitBurst(p.getWorld(), from.x, from.y + 0.8, from.z);
    try { p.setPosition(tp.x + bx, tp.y, tp.z + bz); } catch (e2) {}
    try { p.setFallDistance(0); } catch (e3) {}

    var np = p.getPosition();
    spawnTransitBurst(p.getWorld(), np.x, np.y + 0.8, np.z);
    play(p.getWorld(), "minecraft:entity.endermen.teleport", np.x, np.y + 1.0, np.z, 1.0, 0.45);
    p.send(TAG + "\u00a74Muhurden ortaya ciktin: \u00a7f" + mark.name);
}

function openDomain(c, p)
{
    if (!canUseDomain(p))
    {
        p.send(TAG + "\u00a7cBu alan 5zeb'e ozel. Si0n sadece test edebilir.");
        return;
    }

    var existing = loadDomain(c);
    if (existing && existing.active)
    {
        p.send(TAG + (existing.closing ? "\u00a78Alan zaten kapaniyor." : "\u00a78Alan zaten acik. Kapatmak icin \u00a7f!alan_kapan\u00a78."));
        return;
    }

    var pos = p.getPosition();
    var runId = nowMs();
    var cx = Math.floor(pos.x);
    var floorY = Math.floor(pos.y) - 1;
    var cz = Math.floor(pos.z);
    var plan = buildDomainPlan(cx, floorY, cz);
    var role = roleByPlayer(p.getName());

    var domain = {
        active: true,
        closing: false,
        owner: p.getName(),
        ownerRp: role ? role.rp : p.getName(),
        x: cx,
        y: floorY,
        z: cz,
        dim: getDimensionSafe(p),
        radius: DOMAIN_RADIUS,
        height: DOMAIN_HEIGHT,
        runId: runId,
        createdAt: nowMs(),
        buildIndex: 0,
        protectIndex: 0,
        restoreIndex: null,
        plan: plan,
        saved: [],
        savedMap: {},
        participants: collectDomainParticipants(c, p, cx, floorY, cz),
        built: false,
        pulse: 0
    };

    saveDomain(c, domain);
    setDomainRun(runId);

    play(p.getWorld(), "minecraft:entity.evocation_illager.prepare_summon", pos.x, pos.y + 0.8, pos.z, 1.0, 0.45);
    play(p.getWorld(), "minecraft:entity.evocation_illager.prepare_attack", pos.x, pos.y + 0.8, pos.z, 0.85, 0.38);
    play(p.getWorld(), "minecraft:block.beacon.activate", pos.x, pos.y + 0.8, pos.z, 1.15, 0.62);
    play(p.getWorld(), "minecraft:entity.enderdragon.flap", pos.x, pos.y + 0.8, pos.z, 0.85, 0.42);
    play(p.getWorld(), "minecraft:block.glass.place", pos.x, pos.y + 0.8, pos.z, 1.0, 0.55);
    p.send(TAG + "\u00a7fAlan genisletme basladi. \u00a78Kapatmak icin \u00a74!alan_kapan");

    c.scheduleScript(DOMAIN_LOOP_TICKS, function(ctx) {
        domainLoop(ctx, runId, 1);
    });
}

function closeDomain(c, p)
{
    var domain = loadDomain(c);
    if (!domain || !domain.active)
    {
        p.send(TAG + "\u00a78Aktif alan yok.");
        return;
    }

    if (!canControlDomain(p, domain))
    {
        p.send(TAG + "\u00a7cBu alan uzerinde yetkin yok.");
        return;
    }

    var runId = nowMs();
    domain.closing = true;
    domain.runId = runId;
    if (domain.restoreIndex === undefined || domain.restoreIndex === null)
    {
        domain.restoreIndex = domain.saved ? domain.saved.length - 1 : -1;
    }

    saveDomain(c, domain);
    setDomainRun(runId);

    var pos = p.getPosition();
    play(p.getWorld(), "minecraft:block.beacon.deactivate", pos.x, pos.y + 0.8, pos.z, 0.9, 0.62);
    play(p.getWorld(), "minecraft:block.portal.trigger", pos.x, pos.y + 0.8, pos.z, 0.8, 0.48);
    p.send(TAG + "\u00a78Alan kapanis restorasyonu basladi.");

    c.scheduleScript(DOMAIN_LOOP_TICKS, function(ctx) {
        domainLoop(ctx, runId, 1);
    });
}

function updateDomainParticipant(c, p, msg, add)
{
    var domain = loadDomain(c);
    if (!domain || !domain.active || domain.closing)
    {
        p.send(TAG + "\u00a78Aktif alan yok.");
        return;
    }

    if (!canControlDomain(p, domain))
    {
        p.send(TAG + "\u00a7cBu alan uzerinde yetkin yok.");
        return;
    }

    var target = resolveDomainTarget(c, p, msg);
    if (!target || !target.getName)
    {
        p.send(TAG + "\u00a78Hedef yok. Oyuncuya bak veya \u00a7f!alan_" + (add ? "ekle" : "cikar") + " isim\u00a78 yaz.");
        return;
    }

    if (getDimensionSafe(target) !== Number(domain.dim))
    {
        p.send(TAG + "\u00a78Hedef alanla ayni boyutta degil.");
        return;
    }

    if (!domain.participants) domain.participants = {};
    var key = lower(target.getName());

    if (add)
    {
        domain.participants[key] = true;
        moveDomainTargetInside(target, domain);
        p.send(TAG + "\u00a7f" + target.getName() + " \u00a78alan icine alindi.");
        try { target.send(TAG + "\u00a78Alan seni iceri kabul etti."); } catch (e1) {}
    }
    else
    {
        delete domain.participants[key];
        moveDomainTargetOutside(target, domain);
        p.send(TAG + "\u00a7f" + target.getName() + " \u00a78alandan cikarildi.");
        try { target.send(TAG + "\u00a78Alan seni disari atti."); } catch (e2) {}
    }

    saveDomain(c, domain);
}

function resolveDomainTarget(c, p, msg)
{
    var tail = trim(commandTail(msg || ""));
    if (tail.length > 0)
    {
        var byName = findPlayerLoose(c, tail);
        if (byName) return byName;
    }

    var ray = getRayEntity(p, 32);
    if (ray && ray.getName)
    {
        var rayPlayer = findPlayerLoose(c, ray.getName());
        if (rayPlayer) return rayPlayer;
    }

    return null;
}

function findPlayerLoose(c, name)
{
    name = lower(trim(String(name || "")));
    if (name.length === 0) return null;

    var exact = findPlayer(c, name);
    if (exact) return exact;

    var players = allPlayers(c);
    for (var i = 0; i < listSize(players); i++)
    {
        var pl = listGet(players, i);
        if (!pl || !pl.getName) continue;
        var pn = lower(pl.getName());
        if (pn === name || pn.indexOf(name) >= 0) return pl;
    }

    return null;
}

function moveDomainTargetInside(player, domain)
{
    var pos = player.getPosition();
    var cx = Number(domain.x);
    var cz = Number(domain.z);
    var floorY = Number(domain.y);
    var h = Number(domain.height || DOMAIN_HEIGHT);
    var dx = pos.x - cx;
    var dz = pos.z - cz;
    var dist = Math.sqrt(dx * dx + dz * dz);
    var safeY = clampNumber(pos.y, floorY + 1.0, floorY + h - 2.0);
    var safeR = Math.min(dist, Number(domain.radius || DOMAIN_RADIUS) - 6.0);
    if (safeR < 2.4) safeR = 2.4;

    moveDomainPlayer(player, cx, safeY, cz, dx, dz, safeR);
}

function moveDomainTargetOutside(player, domain)
{
    var pos = player.getPosition();
    var cx = Number(domain.x);
    var cz = Number(domain.z);
    var floorY = Number(domain.y);
    var h = Number(domain.height || DOMAIN_HEIGHT);
    var dx = pos.x - cx;
    var dz = pos.z - cz;
    var safeY = clampNumber(pos.y, floorY + 1.0, floorY + h - 2.0);

    moveDomainPlayer(player, cx, safeY, cz, dx, dz, Number(domain.radius || DOMAIN_RADIUS) + 5.6);
}

function canUseDomain(p)
{
    return p && (equalsName(p.getName(), DOMAIN_OWNER) || isAdmin(p));
}

function canControlDomain(p, domain)
{
    if (!p) return false;
    return isAdmin(p) || equalsName(p.getName(), DOMAIN_OWNER) || equalsName(p.getName(), String(domain.owner || ""));
}

function loadDomain(c)
{
    var raw = "";
    try { raw = String(mappet.get(DOMAIN_STATE_KEY) || ""); } catch (e1) {}
    if (raw.length === 0)
    {
        try { raw = String(c.getServer().getStates().getString(DOMAIN_STATE_KEY) || ""); } catch (e2) {}
    }

    if (raw.length === 0) return null;
    try { return JSON.parse(raw); } catch (e3) {}
    return null;
}

function saveDomain(c, domain)
{
    var text = JSON.stringify(domain || { active: false });
    try { mappet.set(DOMAIN_STATE_KEY, text); } catch (e1) {}
    try { c.getServer().getStates().setString(DOMAIN_STATE_KEY, text); } catch (e2) {}
}

function setDomainRun(runId)
{
    try { mappet.set(DOMAIN_RUN_KEY, Number(runId)); } catch (e) {}
}

function getDomainRun()
{
    try { return Number(mappet.get(DOMAIN_RUN_KEY) || 0); } catch (e) {}
    return 0;
}

function collectDomainParticipants(c, owner, cx, floorY, cz)
{
    var out = {};
    out[lower(owner.getName())] = true;

    var players = allPlayers(c);
    var radiusSq = (DOMAIN_RADIUS - 1.0) * (DOMAIN_RADIUS - 1.0);
    for (var i = 0; i < listSize(players); i++)
    {
        var pl = listGet(players, i);
        if (!pl || !pl.getName) continue;
        if (getDimensionSafe(pl) !== getDimensionSafe(owner)) continue;

        var pos = pl.getPosition();
        var dx = pos.x - cx;
        var dz = pos.z - cz;
        if (dx * dx + dz * dz <= radiusSq && pos.y >= floorY - 2 && pos.y <= floorY + DOMAIN_HEIGHT + 4)
        {
            out[lower(pl.getName())] = true;
        }
    }

    return out;
}

function buildDomainPlan(cx, floorY, cz)
{
    var plan = [];
    var seen = {};
    var r = DOMAIN_RADIUS;
    var h = DOMAIN_HEIGHT;
    var rSq = r * r;
    var wallInner = (r - 2.2) * (r - 2.2);
    var clearInner = (r - 1.2) * (r - 1.2);

    for (var dx = -r; dx <= r; dx++)
    {
        for (var dz = -r; dz <= r; dz++)
        {
            var distSq = dx * dx + dz * dz;
            if (distSq > rSq) continue;

            var dist = Math.sqrt(distSq);
            var x = cx + dx;
            var z = cz + dz;

            addDomainPlan(plan, seen, x, floorY, z, "block", dist * 1.15);
            addDomainPlan(plan, seen, x, floorY + h, z, "block", 18 + (r - dist) * 0.95);

            if (distSq >= wallInner)
            {
                for (var y = floorY + 1; y < floorY + h; y++)
                {
                    var rise = y - floorY;
                    addDomainPlan(plan, seen, x, y, z, "block", 10 + rise * 0.85 + Math.abs(r - dist) * 1.6);
                }
            }
        }
    }

    for (var cdx = -(r - 1); cdx <= r - 1; cdx++)
    {
        for (var cdz = -(r - 1); cdz <= r - 1; cdz++)
        {
            var cd = cdx * cdx + cdz * cdz;
            if (cd > clearInner) continue;
            var cdist = Math.sqrt(cd);

            for (var cy = floorY + 1; cy < floorY + h; cy++)
            {
                addDomainPlan(plan, seen, cx + cdx, cy, cz + cdz, "air", 2 + cdist * 0.55 + Math.abs((floorY + h / 2) - cy) * 0.12);
            }
        }
    }

    plan.sort(function(a, b) {
        return Number(a.p || 0) - Number(b.p || 0);
    });

    return plan;
}

function addDomainPlan(plan, seen, x, y, z, kind, phase)
{
    var key = blockKey(x, y, z);
    if (seen[key]) return;

    seen[key] = true;
    plan.push({ x: x, y: y, z: z, kind: kind, p: phase });
}

function domainLoop(c, runId, tick)
{
    var domain = loadDomain(c);
    if (!domain || !domain.active) return;
    if (getDomainRun() !== Number(runId)) return;

    var world = c.getWorld();
    var changed = false;

    if (!domain.closing && isDomainOwnerDead(c, domain))
    {
        domain.closing = true;
        if (domain.restoreIndex === undefined || domain.restoreIndex === null)
        {
            domain.restoreIndex = domain.saved ? domain.saved.length - 1 : -1;
        }
        announceDomainOwnerDeath(c, domain);
        play(world, "minecraft:block.beacon.deactivate", domain.x, domain.y + 2.0, domain.z, 0.9, 0.5);
        play(world, "minecraft:block.portal.trigger", domain.x, domain.y + 2.0, domain.z, 0.8, 0.42);
        saveDomain(c, domain);
    }

    if (domain.closing)
    {
        changed = restoreDomainBatch(world, domain);
        if (!domain.active)
        {
            saveDomain(c, domain);
            return;
        }
    }
    else
    {
        changed = buildDomainBatch(world, domain);
        if (domain.built) protectDomainBatch(world, domain, tick);
        enforceDomainPlayers(c, domain, tick);
        spawnDomainFx(world, domain, tick);
    }

    if (changed || tick % 5 === 0) saveDomain(c, domain);

    c.scheduleScript(DOMAIN_LOOP_TICKS, function(ctx) {
        domainLoop(ctx, runId, tick + 1);
    });
}

function isDomainOwnerDead(c, domain)
{
    var owner = findPlayer(c, String(domain.owner || ""));
    if (!owner) return false;

    try { if (owner.isDead && owner.isDead()) return true; } catch (e1) {}

    var hp = getHpSafe(owner);
    return isFinite(hp) && hp <= 0;
}

function announceDomainOwnerDeath(c, domain)
{
    var who = domain.ownerRp || domain.owner || "";
    var msg = TAG + "\u00a74" + who + " \u00a78oldu. Alan cokuyor.";
    var participants = domain.participants || {};
    var players = allPlayers(c);

    for (var i = 0; i < listSize(players); i++)
    {
        var pl = listGet(players, i);
        if (!pl || !pl.getName) continue;
        if (participants[lower(pl.getName())] === true)
        {
            try { pl.send(msg); } catch (e1) {}
        }
    }
}

function buildDomainBatch(world, domain)
{
    var plan = domain.plan || [];
    if (!domain.saved) domain.saved = [];
    if (!domain.savedMap) domain.savedMap = {};

    var changed = 0;
    while (Number(domain.buildIndex || 0) < plan.length && changed < DOMAIN_BUILD_BATCH)
    {
        var item = plan[Number(domain.buildIndex || 0)];
        domain.buildIndex = Number(domain.buildIndex || 0) + 1;
        if (!item) continue;

        if (item.kind === "air") domainApplyAir(world, domain, item, true);
        else domainApplyBlock(world, domain, item, true);

        if ((changed & 15) === 0) spawnDomainBuildFx(world, item);
        changed++;
    }

    if (!domain.built && Number(domain.buildIndex || 0) >= plan.length)
    {
        domain.built = true;
        play(world, "minecraft:block.beacon.power_select", domain.x, domain.y + 2.0, domain.z, 1.15, 0.55);
        play(world, "minecraft:entity.enderdragon.growl", domain.x, domain.y + 2.0, domain.z, 0.42, 1.20);
        play(world, "minecraft:block.glass.place", domain.x, domain.y + 2.0, domain.z, 1.0, 0.48);
    }

    if (changed > 0 && Number(domain.pulse || 0) <= 0)
    {
        play(world, "minecraft:block.glass.place", domain.x, domain.y + 1.0, domain.z, 0.88, 0.54 + Math.random() * 0.12);
        play(world, "minecraft:block.stone.place", domain.x, domain.y + 1.0, domain.z, 0.62, 0.58 + Math.random() * 0.10);
        play(world, "minecraft:block.beacon.ambient", domain.x, domain.y + 1.0, domain.z, 0.42, 0.92);
        domain.pulse = 2;
    }
    else
    {
        domain.pulse = Number(domain.pulse || 0) - 1;
    }

    return changed > 0;
}

function protectDomainBatch(world, domain, tick)
{
    var plan = domain.plan || [];
    if (plan.length === 0) return false;

    var changed = 0;
    for (var i = 0; i < DOMAIN_PROTECT_BATCH; i++)
    {
        var idx = Number(domain.protectIndex || 0);
        if (idx >= plan.length) idx = 0;
        domain.protectIndex = idx + 1;

        var item = plan[idx];
        if (!item) continue;

        if (item.kind === "air")
        {
            if (domainApplyAir(world, domain, item, false)) changed++;
        }
        else if (!isDomainBlock(world, item))
        {
            domainApplyBlock(world, domain, item, false);
            if ((changed & 7) === 0) spawnDomainBuildFx(world, item);
            changed++;
        }
    }

    return changed > 0;
}

function restoreDomainBatch(world, domain)
{
    if (!domain.saved || domain.saved.length === 0)
    {
        domain.active = false;
        domain.closing = false;
        domain.plan = [];
        domain.saved = [];
        domain.savedMap = {};
        domain.participants = {};
        return true;
    }

    if (domain.restoreIndex === undefined || domain.restoreIndex === null || isNaN(Number(domain.restoreIndex)))
    {
        domain.restoreIndex = domain.saved.length - 1;
    }

    var changed = 0;
    while (Number(domain.restoreIndex) >= 0 && changed < DOMAIN_RESTORE_BATCH)
    {
        var b = domain.saved[Number(domain.restoreIndex)];
        domain.restoreIndex = Number(domain.restoreIndex) - 1;
        if (!b) continue;

        restoreBloodBlock(world, b);
        if ((changed & 15) === 0) spawnDomainCloseFx(world, b.x, b.y, b.z);
        changed++;
    }

    if (Number(domain.restoreIndex) < 0)
    {
        domain.active = false;
        domain.closing = false;
        domain.plan = [];
        domain.saved = [];
        domain.savedMap = {};
        domain.participants = {};
        play(world, "minecraft:block.beacon.deactivate", domain.x, domain.y + 2.0, domain.z, 1.0, 0.58);
        play(world, "minecraft:block.glass.break", domain.x, domain.y + 2.0, domain.z, 0.8, 0.42);
    }

    return changed > 0;
}

function domainApplyBlock(world, domain, item, saveOriginal)
{
    var block = null;
    try { block = world.getBlock(item.x, item.y, item.z); } catch (e1) {}
    if (saveOriginal && block) saveBloodBlockSnapshot(world, domain, item.x, item.y, item.z, block);

    return setBlockStateSafe(world, item.x, item.y, item.z, DOMAIN_BLOCK, DOMAIN_BLOCK_META);
}

function domainApplyAir(world, domain, item, saveOriginal)
{
    var block = null;
    try { block = world.getBlock(item.x, item.y, item.z); } catch (e1) {}
    if (!block || isAirBlock(block)) return false;
    if (saveOriginal) saveBloodBlockSnapshot(world, domain, item.x, item.y, item.z, block);

    return setBlockStateSafe(world, item.x, item.y, item.z, "minecraft:air", 0);
}

function isDomainBlock(world, item)
{
    var block = null;
    try { block = world.getBlock(item.x, item.y, item.z); } catch (e1) {}
    if (!block) return false;
    if (blockId(block) !== DOMAIN_BLOCK) return false;

    try { return Number(block.getMeta()) === DOMAIN_BLOCK_META; } catch (e2) {}
    return true;
}

function enforceDomainPlayers(c, domain, tick)
{
    var players = allPlayers(c);
    var cx = Number(domain.x);
    var cz = Number(domain.z);
    var floorY = Number(domain.y);
    var r = Number(domain.radius || DOMAIN_RADIUS);
    var h = Number(domain.height || DOMAIN_HEIGHT);
    var insideLimitR = r - 2.8;
    var insideSafeR = r - 5.4;
    var outsideR = r + 5.6;
    var participants = domain.participants || {};

    for (var i = 0; i < listSize(players); i++)
    {
        var pl = listGet(players, i);
        if (!pl || !pl.getName) continue;
        if (getDimensionSafe(pl) !== Number(domain.dim)) continue;

        var pos = pl.getPosition();
        var dx = pos.x - cx;
        var dz = pos.z - cz;
        var dist = Math.sqrt(dx * dx + dz * dz);
        var verticalNear = pos.y >= floorY - 2.0 && pos.y <= floorY + h + 3.0;
        var participant = participants[lower(pl.getName())] === true;
        var safeY = clampNumber(pos.y, floorY + 1.0, floorY + h - 2.0);

        if ((participant || (verticalNear && dist <= r + 1.0)) && tick % 10 === 0)
        {
            forceSurvival(c, pl);
        }

        if (participant)
        {
            if (dist > insideLimitR || pos.y < floorY + 0.4 || pos.y > floorY + h - 1.2)
            {
                moveDomainPlayer(pl, cx, safeY, cz, dx, dz, insideSafeR);
            }
        }
        else if (verticalNear && dist < r + 1.8)
        {
            moveDomainPlayer(pl, cx, safeY, cz, dx, dz, outsideR);
        }
    }
}

function moveDomainPlayer(player, cx, y, cz, dx, dz, radius)
{
    var len = Math.sqrt(dx * dx + dz * dz);
    if (len < 0.01)
    {
        dx = 1.0;
        dz = 0.0;
        len = 1.0;
    }

    var x = cx + dx / len * radius;
    var z = cz + dz / len * radius;
    try { player.setPosition(x, y, z); } catch (e1) {}
    try { player.setFallDistance(0); } catch (e2) {}
}

function clampNumber(value, min, max)
{
    value = Number(value || 0);
    if (value < min) return min;
    if (value > max) return max;
    return value;
}

function forceSurvival(c, player)
{
    if (!player || !player.getName) return;
    if (!isSpectatorSafe(player)) return;
    runCommandSafe(c, "/gamemode 0 " + player.getName());
}

function isSpectatorSafe(player)
{
    try
    {
        var gm = String(player.getGameMode()).toLowerCase();
        if (gm.indexOf("spect") >= 0 || gm === "3") return true;
    }
    catch (e1) {}

    try
    {
        var mc = mcPlayerOf(player);
        var type = dbCallAny(dbFieldAny(mc, ["interactionManager", "field_71134_c"]), ["getGameType", "func_73081_b"], []);
        var id = Number(dbCallAny(type, ["getID", "func_77148_a"], []));
        if (id === 3) return true;
    }
    catch (e2) {}

    return false;
}

function spawnDomainFx(world, domain, tick)
{
    if (tick % 2 !== 0) return;

    var phase = tick * 0.22;
    var r = Number(domain.radius || DOMAIN_RADIUS) - 0.8;
    var y = Number(domain.y) + 0.25;

    for (var i = 0; i < 18; i++)
    {
        var a = phase + i * Math.PI * 2 / 18;
        var x = Number(domain.x) + Math.cos(a) * r;
        var z = Number(domain.z) + Math.sin(a) * r;
        spawnDbParticle(world, "cloud", x, y, z, 1, 0.03, 0.01, 0.03, 0.002);
    }

    if (tick % 18 === 0)
    {
        play(world, "minecraft:block.portal.ambient", domain.x, domain.y + 1.0, domain.z, 0.38, 1.12);
    }
}

function spawnDomainBuildFx(world, item)
{
    if (!item) return;
    spawnDbParticle(world, "cloud", item.x + 0.5, item.y + 0.5, item.z + 0.5, 3, 0.18, 0.18, 0.18, 0.01);
    spawnDbParticle(world, "crit", item.x + 0.5, item.y + 0.5, item.z + 0.5, 2, 0.08, 0.08, 0.08, 0.02);
}

function spawnDomainCloseFx(world, x, y, z)
{
    spawnDbParticle(world, "cloud", x + 0.5, y + 0.5, z + 0.5, 2, 0.14, 0.14, 0.14, 0.012);
}

function toggleBloodArmor(c, p)
{
    if (isArmorActive(p.getName()))
    {
        stopBloodArmor(p, true);
        return;
    }

    startBloodArmor(c, p);
}

function armorKey(prefix, name)
{
    return prefix + lower(String(name || "")).replace(/[^a-z0-9_]/g, "_");
}

function isArmorActive(name)
{
    try
    {
        var value = mappet.get(armorKey(ARMOR_ACTIVE_PREFIX, name));
        return value === true || String(value) === "true";
    }
    catch (e) {}

    return false;
}

function setArmorActive(name, value)
{
    try { mappet.set(armorKey(ARMOR_ACTIVE_PREFIX, name), Boolean(value)); } catch (e) {}
}

function getArmorRun(name)
{
    try { return Number(mappet.get(armorKey(ARMOR_RUN_PREFIX, name)) || 0); } catch (e) {}
    return 0;
}

function setArmorRun(name, runId)
{
    try { mappet.set(armorKey(ARMOR_RUN_PREFIX, name), Number(runId)); } catch (e) {}
}

function startBloodArmor(c, p)
{
    var runId = nowMs();
    setArmorActive(p.getName(), true);
    setArmorRun(p.getName(), runId);

    var pos = p.getPosition();
    play(p.getWorld(), "minecraft:block.anvil.land", pos.x, pos.y + 1.0, pos.z, 0.8, 0.45);
    p.send(TAG + "\u00a70Kara kan kaplama bedenini sardı.");

    c.scheduleScript(ARMOR_LOOP_TICKS, function(ctx) {
        bloodArmorLoop(ctx, p.getName(), runId, 1);
    });
}

function stopBloodArmor(p, announce)
{
    setArmorActive(p.getName(), false);
    removePotionSafe(p, "resistance");
    removePotionSafe(p, "minecraft:resistance");
    removePotionSafe(p, "absorption");
    removePotionSafe(p, "minecraft:absorption");
    removePotionSafe(p, "slowness");
    removePotionSafe(p, "minecraft:slowness");

    if (announce) p.send(TAG + "\u00a78Kara kan kaplama dagildi.");
}

function bloodArmorLoop(c, playerName, runId, tick)
{
    if (!isArmorActive(playerName)) return;
    if (getArmorRun(playerName) !== Number(runId)) return;

    var p = findPlayer(c, playerName);
    if (!p)
    {
        setArmorActive(playerName, false);
        return;
    }

    applyPotionSafe(p, "resistance", 60, 3, false);
    applyPotionSafe(p, "minecraft:resistance", 60, 3, false);
    applyPotionSafe(p, "absorption", 60, 1, false);
    applyPotionSafe(p, "minecraft:absorption", 60, 1, false);
    applyPotionSafe(p, "slowness", 40, 0, false);
    applyPotionSafe(p, "minecraft:slowness", 40, 0, false);
    spawnArmorShell(p.getWorld(), p, tick);

    c.scheduleScript(ARMOR_LOOP_TICKS, function(ctx) {
        bloodArmorLoop(ctx, playerName, runId, tick + 1);
    });
}

function spawnArmorShell(world, player, tick)
{
    var pos = player.getPosition();
    var phase = tick * 0.22;

    for (var layer = 0; layer < 3; layer++)
    {
        var y = pos.y + 0.35 + layer * 0.58;
        var radius = 0.45 + layer * 0.08;

        for (var i = 0; i < ARMOR_RING_POINTS; i += 2)
        {
            var a = phase + i * Math.PI * 2 / ARMOR_RING_POINTS + layer * 0.7;
            spawnRedDust(world, pos.x + Math.cos(a) * radius, y, pos.z + Math.sin(a) * radius, 0.035, 0.0, 0.0, 0.88);
        }
    }
}

function handleTozCommand(c, p)
{
    if (!isMemberPlayer(p.getName()))
    {
        p.send(TAG + "\u00a7cBu toz formunu sadece DarkBlood kardesleri kullanabilir.");
        return;
    }

    if (isTozActive(p.getName()))
    {
        stopToz(c, p, true);
        return;
    }

    startToz(c, p);
}

function tozKey(prefix, name)
{
    return prefix + lower(String(name || "")).replace(/[^a-z0-9_]/g, "_");
}

function isTozActive(name)
{
    try
    {
        var value = mappet.get(tozKey(TOZ_ACTIVE_PREFIX, name));
        return value === true || String(value) === "true";
    }
    catch (e) {}

    return false;
}

function setTozActive(name, value)
{
    try { mappet.set(tozKey(TOZ_ACTIVE_PREFIX, name), Boolean(value)); } catch (e) {}
}

function getTozRun(name)
{
    try { return Number(mappet.get(tozKey(TOZ_RUN_PREFIX, name)) || 0); } catch (e) {}
    return 0;
}

function setTozRun(name, runId)
{
    try { mappet.set(tozKey(TOZ_RUN_PREFIX, name), Number(runId)); } catch (e) {}
}

function startToz(c, p)
{
    var runId = nowMs();
    var name = p.getName();

    saveFlightSnapshot(p);
    setTozActive(name, true);
    setTozRun(name, runId);
    setServerVanish(c, p, true);
    applyTozState(c, p, 0);

    var pos = p.getPosition();
    play(p.getWorld(), "minecraft:entity.evocation_illager.prepare_attack", pos.x, pos.y + 1.0, pos.z, 1.0, 0.55);
    play(p.getWorld(), "minecraft:block.portal.ambient", pos.x, pos.y + 1.0, pos.z, 0.55, 0.75);
    p.send(TAG + "\u00a74Toz formu acildi.");

    c.scheduleScript(TOZ_LOOP_TICKS, function(ctx) {
        tozLoop(ctx, name, runId, 1);
    });
}

function stopToz(c, p, announce)
{
    var name = p.getName();

    setTozActive(name, false);
    setServerVanish(c, p, false);
    setInvisibleSafe(p, false);
    removePotionSafe(p, "invisibility");
    removePotionSafe(p, "minecraft:invisibility");
    restoreFlightSnapshot(p);
    restoreTozPacketsToAll(c, p);

    var pos = p.getPosition();
    play(p.getWorld(), "minecraft:block.fire.extinguish", pos.x, pos.y + 1.0, pos.z, 0.9, 0.7);
    if (announce) p.send(TAG + "\u00a77Toz formu kapandi.");
}

function tozLoop(c, playerName, runId, tick)
{
    if (!isTozActive(playerName)) return;
    if (getTozRun(playerName) !== Number(runId)) return;

    var p = findPlayer(c, playerName);
    if (!p)
    {
        setTozActive(playerName, false);
        return;
    }

    applyTozState(c, p, tick);

    c.scheduleScript(TOZ_LOOP_TICKS, function(ctx) {
        tozLoop(ctx, playerName, runId, tick + 1);
    });
}

function applyTozState(c, p, tick)
{
    setInvisibleSafe(p, true);
    applyPotionSafe(p, "invisibility", 80, 0, false);
    applyPotionSafe(p, "minecraft:invisibility", 80, 0, false);
    setFlightNow(p, true);

    try { p.setFallDistance(0); } catch (e1) {}

    if (tick % TOZ_PACKET_REFRESH === 0) applyTozPacketsToAll(c, p);
    spawnTozOrbs(p.getWorld(), p, tick);
}

function spawnTozOrbs(world, player, tick)
{
    if (!world || !player) return;

    var pos = player.getPosition();
    var yaw = 0;
    try { yaw = player.getYaw() * Math.PI / 180; } catch (e1) {}

    var fwdX = -Math.sin(yaw);
    var fwdZ = Math.cos(yaw);
    var rightX = Math.cos(yaw);
    var rightZ = Math.sin(yaw);
    var phase = tick * TOZ_ORB_SPEED;

    spawnTozSideOrb(world, pos, fwdX, fwdZ, rightX, rightZ, -1, phase);
    spawnTozSideOrb(world, pos, fwdX, fwdZ, rightX, rightZ, 1, phase + Math.PI);
    spawnTozTrail(world, pos, fwdX, fwdZ, rightX, rightZ, phase);
}

function spawnTozSideOrb(world, pos, fwdX, fwdZ, rightX, rightZ, side, phase)
{
    var sway = Math.cos(phase) * 0.18;
    var lift = Math.sin(phase) * 0.62;
    var cx = pos.x + rightX * side * TOZ_ORB_DISTANCE + fwdX * sway;
    var cy = pos.y + 1.15 + lift;
    var cz = pos.z + rightZ * side * TOZ_ORB_DISTANCE + fwdZ * sway;

    spawnTozOrb(world, cx, cy, cz, phase, side);
}

function spawnTozTrail(world, pos, fwdX, fwdZ, rightX, rightZ, phase)
{
    for (var side = -1; side <= 1; side += 2)
    {
        for (var i = 1; i <= TOZ_TRAIL_POINTS; i++)
        {
            var t = i / TOZ_TRAIL_POINTS;
            var wave = Math.sin(phase - i * 0.52) * 0.26 * (1.0 - t * 0.35);
            var lift = Math.cos(phase * 0.8 - i * 0.45) * 0.22;
            var x = pos.x - fwdX * i * TOZ_TRAIL_DISTANCE + rightX * side * (0.44 + wave);
            var y = pos.y + 1.05 + lift + t * 0.35;
            var z = pos.z - fwdZ * i * TOZ_TRAIL_DISTANCE + rightZ * side * (0.44 + wave);

            spawnRedDust(world, x, y, z, 0.90, 0.0, 0.0, 0.95 - t * 0.25);
            spawnRedDust(world,
                x + rightX * side * 0.10,
                y + Math.sin(phase + i) * 0.08,
                z + rightZ * side * 0.10,
                0.35, 0.0, 0.0, 0.65);
        }
    }
}

function spawnTozOrb(world, cx, cy, cz, phase, side)
{
    spawnRedDust(world, cx, cy, cz, 1.0, 0.0, 0.0, 1.25);

    for (var i = 0; i < TOZ_ORB_POINTS; i++)
    {
        var a = phase + i * Math.PI * 2 / TOZ_ORB_POINTS;
        var b = phase * 0.7 + i * 1.618;
        var ring = Math.cos(b) * TOZ_ORB_RADIUS;
        var y = Math.sin(b) * TOZ_ORB_RADIUS;

        spawnRedDust(world,
            cx + Math.cos(a) * ring,
            cy + y,
            cz + Math.sin(a) * ring,
            0.95, 0.0, 0.0, 1.05);

        if (i % 2 === 0)
        {
            spawnRedDust(world,
                cx + Math.cos(a + side * 0.7) * ring * 0.55,
                cy - y * 0.45,
                cz + Math.sin(a + side * 0.7) * ring * 0.55,
                0.45, 0.0, 0.0, 0.8);
        }
    }
}

function spawnRedDust(world, x, y, z, r, g, b, scale)
{
    try
    {
        var type = mappet.getParticleType("reddust");
        if (type) world.spawnParticles(type, true, x, y, z, 0, r, g, b, scale);
    }
    catch (e) {}
}

function setInvisibleSafe(player, value)
{
    try { player.setInvisible(Boolean(value)); } catch (e) {}
}

function setServerVanish(c, player, value)
{
    if (!c || !player) return;

    var cmd = TOZ_VANISH_COMMAND
        .replace("{player}", player.getName())
        .replace("{state}", value ? "on" : "off");

    try { c.executeCommand(cmd); return; } catch (e1) {}
    try { c.getServer().executeCommand(cmd); } catch (e2) {}
}

function runCommandSafe(c, cmd)
{
    try { c.executeCommand(cmd); return true; } catch (e1) {}
    try { c.getServer().executeCommand(cmd); return true; } catch (e2) {}
    return false;
}

function applyPotionSafe(player, id, ticks, amplifier, particles)
{
    try
    {
        var potion = mappet.getPotion(id);
        if (potion != null)
        {
            player.applyPotion(potion, ticks, amplifier, particles);
            return true;
        }
    }
    catch (e) {}

    return false;
}

function removePotionSafe(player, id)
{
    try
    {
        var potion = mappet.getPotion(id);
        if (potion != null && player.hasPotion(potion)) player.removePotion(potion);
    }
    catch (e) {}
}

function saveFlightSnapshot(player)
{
    try
    {
        var states = player.getStates();
        states.setString("darkblood_toz_prev_saved", "1");
        var caps = getFlightCaps(player);
        states.setString("darkblood_toz_prev_allow", caps.allow ? "1" : "0");
        states.setString("darkblood_toz_prev_flying", caps.flying ? "1" : "0");
    }
    catch (e) {}
}

function restoreFlightSnapshot(player)
{
    var allow = false;
    var flying = false;

    try
    {
        var states = player.getStates();
        allow = String(states.getString("darkblood_toz_prev_allow") || "0") === "1";
        flying = String(states.getString("darkblood_toz_prev_flying") || "0") === "1";
    }
    catch (e1) {}

    setFlightCaps(player, allow, flying);
}

function getFlightCaps(player)
{
    var out = { allow: false, flying: false };
    try
    {
        var mc = mcPlayerOf(player);
        var caps = dbFieldAny(mc, ["capabilities", "field_71075_bZ"]);
        out.allow = Boolean(caps.allowFlying);
        out.flying = Boolean(caps.isFlying);
    }
    catch (e1) {}

    return out;
}

function setFlightNow(player, value)
{
    setFlightCaps(player, Boolean(value), Boolean(value));
}

function setFlightCaps(player, allow, flying)
{
    try { if (player.setAllowFlying) player.setAllowFlying(Boolean(allow)); } catch (e1) {}
    try { if (player.setFlying) player.setFlying(Boolean(flying)); } catch (e2) {}
    try { if (player.setCanFly) player.setCanFly(Boolean(allow)); } catch (e3) {}

    try
    {
        var mc = mcPlayerOf(player);
        var caps = dbFieldAny(mc, ["capabilities", "field_71075_bZ"]);
        caps.allowFlying = Boolean(allow);
        caps.isFlying = Boolean(flying);
        dbCallAny(mc, ["sendPlayerAbilities", "func_71016_p"], []);
    }
    catch (e4) {}
}

function dbJavaType(name)
{
    try { return Java.type(name); } catch (e) {}
    return null;
}

function dbCallAny(object, names, args)
{
    args = args || [];
    if (!object) throw "Object yok";

    for (var i = 0; i < names.length; i++)
    {
        try
        {
            var direct = object[names[i]];
            if (typeof direct === "function") return direct.apply(object, args);
        }
        catch (e1) {}
    }

    var cls = object.getClass();
    while (cls != null)
    {
        var methods = cls.getDeclaredMethods();
        for (var m = 0; m < methods.length; m++)
        {
            var method = methods[m];
            var name = String(method.getName());
            if (names.indexOf(name) !== -1 && method.getParameterTypes().length === args.length)
            {
                method.setAccessible(true);
                return method.invoke(object, Java.to(args, "java.lang.Object[]"));
            }
        }

        cls = cls.getSuperclass();
    }

    throw "Method bulunamadi: " + names.join("/");
}

function dbFieldAny(object, names)
{
    if (!object) throw "Object yok";

    for (var i = 0; i < names.length; i++)
    {
        try
        {
            var value = object[names[i]];
            if (value != null) return value;
        }
        catch (e1) {}
    }

    var cls = object.getClass();
    while (cls != null)
    {
        for (var n = 0; n < names.length; n++)
        {
            try
            {
                var field = cls.getDeclaredField(names[n]);
                field.setAccessible(true);
                return field.get(object);
            }
            catch (e2) {}
        }

        cls = cls.getSuperclass();
    }

    throw "Field bulunamadi: " + names.join("/");
}

function dbEntityId(player)
{
    try { return Number(dbCallAny(mcPlayerOf(player), ["getEntityId", "func_145782_y"], [])); } catch (e1) {}
    try { return Number(player.getEntityId()); } catch (e2) {}
    return -1;
}

function dbSendPacket(player, packet)
{
    try
    {
        var mcPlayer = mcPlayerOf(player);
        var connection = dbFieldAny(mcPlayer, ["connection", "field_71135_a"]);
        try { connection.sendPacket(packet); return; } catch (e1) {}
        dbCallAny(connection, ["sendPacket", "func_147359_a"], [packet]);
    }
    catch (e2) {}
}

function dbWorldServer(player)
{
    var mcPlayer = mcPlayerOf(player);
    try { return dbFieldAny(mcPlayer, ["world", "field_70170_p"]); } catch (e1) {}
    try { return dbCallAny(mcPlayer, ["getEntityWorld", "func_130014_f_"], []); } catch (e2) {}
    return null;
}

function hideTozForViewer(viewer, target)
{
    if (!viewer || !target) return;
    try
    {
        if (equalsName(viewer.getName(), target.getName())) return;

        var SPacketDestroyEntities = dbJavaType("net.minecraft.network.play.server.SPacketDestroyEntities");
        if (!SPacketDestroyEntities) return;

        var ids = Java.to([dbEntityId(target)], "int[]");
        dbSendPacket(viewer, new SPacketDestroyEntities(ids));
    }
    catch (e) {}
}

function restoreTozForViewer(viewer, target)
{
    if (!viewer || !target) return;

    try
    {
        if (equalsName(viewer.getName(), target.getName())) return;

        var SPacketSpawnPlayer = dbJavaType("net.minecraft.network.play.server.SPacketSpawnPlayer");
        var SPacketPlayerListItem = dbJavaType("net.minecraft.network.play.server.SPacketPlayerListItem");
        var PlayerListAction = dbJavaType("net.minecraft.network.play.server.SPacketPlayerListItem$Action");
        var SPacketEntityMetadata = dbJavaType("net.minecraft.network.play.server.SPacketEntityMetadata");
        var SPacketEntityEquipment = dbJavaType("net.minecraft.network.play.server.SPacketEntityEquipment");
        var SPacketEntityVelocity = dbJavaType("net.minecraft.network.play.server.SPacketEntityVelocity");
        var EntityEquipmentSlot = dbJavaType("net.minecraft.inventory.EntityEquipmentSlot");
        if (!SPacketSpawnPlayer) return;

        try
        {
            var world = dbWorldServer(target);
            var tracker = dbCallAny(world, ["getEntityTracker", "func_73039_n"], []);
            var map = dbFieldAny(tracker, ["trackedEntityHashTable", "field_72794_c"]);
            var entry = dbCallAny(map, ["lookup", "func_76041_a"], [dbEntityId(target)]);
            if (entry != null)
            {
                dbCallAny(entry, ["removeFromTrackedPlayers", "func_73118_a"], [mcPlayerOf(viewer)]);
                dbCallAny(entry, ["updatePlayerEntity", "func_73117_b"], [mcPlayerOf(viewer)]);
            }
        }
        catch (e1) {}

        var mcTarget = mcPlayerOf(target);
        var entityId = dbEntityId(target);

        try
        {
            if (SPacketPlayerListItem && PlayerListAction)
            {
                try
                {
                    var mpArray = Java.to([mcTarget], "net.minecraft.entity.player.EntityPlayerMP[]");
                    dbSendPacket(viewer, new SPacketPlayerListItem(PlayerListAction.ADD_PLAYER, mpArray));
                }
                catch (pl1)
                {
                    dbSendPacket(viewer, new SPacketPlayerListItem(PlayerListAction.ADD_PLAYER, mcTarget));
                }
            }
        }
        catch (pl2) {}

        dbSendPacket(viewer, new SPacketSpawnPlayer(mcTarget));

        try
        {
            if (SPacketEntityMetadata) dbSendPacket(viewer, new SPacketEntityMetadata(entityId, dbCallAny(mcTarget, ["getDataManager", "func_184212_Q"], []), true));
        }
        catch (e2) {}

        try
        {
            if (SPacketEntityVelocity) dbSendPacket(viewer, new SPacketEntityVelocity(mcTarget));
        }
        catch (e3) {}

        try
        {
            if (SPacketEntityEquipment && EntityEquipmentSlot)
            {
                var slots = EntityEquipmentSlot.values();
                for (var i = 0; i < slots.length; i++)
                {
                    var slot = slots[i];
                    var stack = dbCallAny(mcTarget, ["getItemStackFromSlot", "func_184582_a"], [slot]);
                    dbSendPacket(viewer, new SPacketEntityEquipment(entityId, slot, stack));
                }
            }
        }
        catch (e4) {}
    }
    catch (e5) {}
}

function listSize(list)
{
    try { return list.size(); } catch (e1) {}
    try { return list.length; } catch (e2) {}
    return 0;
}

function listGet(list, index)
{
    try { return list.get(index); } catch (e1) {}
    try { return list[index]; } catch (e2) {}
    return null;
}

function allPlayers(c)
{
    try { return c.getServer().getAllPlayers(); } catch (e1) {}
    try { return c.getServer().getPlayers(); } catch (e2) {}
    try { return c.getWorld().getPlayers(); } catch (e3) {}
    return [];
}

function applyTozPacketsToAll(c, owner)
{
    try
    {
        var players = c.getServer().getAllPlayers();
        for (var i = 0; i < listSize(players); i++)
        {
            hideTozForViewer(listGet(players, i), owner);
        }
    }
    catch (e) {}
}

function restoreTozPacketsToAll(c, owner)
{
    try
    {
        var players = c.getServer().getAllPlayers();
        for (var i = 0; i < listSize(players); i++)
        {
            restoreTozForViewer(listGet(players, i), owner);
        }
    }
    catch (e) {}
}

function blockKey(x, y, z)
{
    return String(x) + "," + String(y) + "," + String(z);
}

function blockId(block)
{
    try { return String(block.getBlockId()); } catch (e1) {}
    try { return String(block.getBlock().getRegistryName()); } catch (e2) {}
    return "";
}

function isAirBlock(block)
{
    try { if (block.isAir && block.isAir()) return true; } catch (e1) {}
    var id = blockId(block);
    return id === "" || id === "minecraft:air" || id === "air";
}

function getHpSafe(entity)
{
    try { return Number(entity.getHp()); } catch (e1) {}
    try { return Number(entity.getHealth()); } catch (e2) {}
    return 20;
}

function getMaxHpSafe(entity)
{
    try { return Number(entity.getMaxHp()); } catch (e1) {}
    try { return Number(entity.getMaxHealth()); } catch (e2) {}
    return 20;
}

function getDimensionSafe(entity)
{
    try { return Number(entity.getDimension()); } catch (e1) {}
    try { return Number(dbFieldAny(mcPlayerOf(entity), ["dimension", "field_71093_bK"])); } catch (e2) {}
    return 0;
}

function sameDimensionSafe(a, b)
{
    return getDimensionSafe(a) === getDimensionSafe(b);
}

function roleNameByPlayer(name)
{
    var role = roleByPlayer(name);
    return role ? role.rp : name;
}

function spawnDbParticle(world, name, x, y, z, count, dx, dy, dz, speed)
{
    try
    {
        var type = mappet.getParticleType(name);
        if (type) world.spawnParticles(type, true, x, y, z, count, dx, dy, dz, speed);
    }
    catch (e) {}
}

function spawnTransitBurst(world, x, y, z)
{
    for (var i = 0; i < 34; i++)
    {
        var a = i * Math.PI * 2 / 34;
        var r = 0.25 + (i % 5) * 0.11;
        spawnRedDust(world, x + Math.cos(a) * r, y + Math.sin(i * 0.7) * 0.5, z + Math.sin(a) * r, 0.80, 0.0, 0.0, 1.0);
    }

    spawnDbParticle(world, "smoke", x, y, z, 12, 0.25, 0.35, 0.25, 0.01);
}

function uuidOf(entity)
{
    try { return String(entity.getUniqueId()); } catch (e1) {}
    return "";
}

function saveBloodMark(c, mark)
{
    var text = JSON.stringify(mark || {});
    try { mappet.set(BLOOD_MARK_KEY, text); } catch (e1) {}
    try { c.getServer().getStates().setString(BLOOD_MARK_KEY, text); } catch (e2) {}
}

function loadBloodMark(c)
{
    var raw = "";
    try { raw = String(mappet.get(BLOOD_MARK_KEY) || ""); } catch (e1) {}
    if (raw.length === 0)
    {
        try { raw = String(c.getServer().getStates().getString(BLOOD_MARK_KEY) || ""); } catch (e2) {}
    }

    if (raw.length === 0) return null;
    try { return JSON.parse(raw); } catch (e3) {}
    return null;
}

function findMarkedEntity(c, mark)
{
    if (!mark) return null;

    try
    {
        if (mark.name)
        {
            var player = c.getServer().getPlayer(String(mark.name));
            if (player) return player;
        }
    }
    catch (e1) {}

    try
    {
        if (mark.uuid)
        {
            var ent = c.getServer().getEntity(String(mark.uuid));
            if (ent) return ent;
        }
    }
    catch (e2) {}

    return null;
}

function spawnMarkBurst(world, x, y, z)
{
    for (var i = 0; i < 26; i++)
    {
        var a = i * Math.PI * 2 / 26;
        spawnRedDust(world, x + Math.cos(a) * 0.55, y + Math.sin(i) * 0.22, z + Math.sin(a) * 0.55, 0.90, 0.0, 0.0, 1.05);
    }
}

function spawnMarkTrace(world, x, y, z)
{
    for (var ring = 0; ring < 3; ring++)
    {
        for (var i = 0; i < 18; i += 2)
        {
            var a = i * Math.PI * 2 / 18 + ring * 0.5;
            spawnRedDust(world, x + Math.cos(a) * (0.45 + ring * 0.18), y + ring * 0.25, z + Math.sin(a) * (0.45 + ring * 0.18), 0.95, 0.0, 0.0, 0.92);
        }
    }
}

function getRayEntity(player, range)
{
    var ray = null;

    try { ray = player.rayTrace(range); } catch (e1) {}
    if (!ray) return null;

    try { if (ray.isEntity && ray.isEntity()) return ray.getEntity(); } catch (e2) {}
    try { if (ray.entity) return ray.entity; } catch (e3) {}
    try { return ray.getEntity(); } catch (e4) {}

    return null;
}

function getHeldItem(c, p)
{
    var keys = ["item", "stack", "item_stack", "held_item", "held", "mainhand"];
    for (var i = 0; i < keys.length; i++)
    {
        try
        {
            var value = c.getValue(keys[i]);
            if (value) return value;
        }
        catch (e1) {}
    }

    var methods = [
        "getHeldItem",
        "getMainHandItem",
        "getHeldItemMainhand",
        "getHeldItemMainHand",
        "getItemInMainHand",
        "getHeldStack"
    ];

    for (var j = 0; j < methods.length; j++)
    {
        try
        {
            if (p && p[methods[j]])
            {
                var item = p[methods[j]]();
                if (item) return item;
            }
        }
        catch (e2) {}
    }

    var mc = mcPlayerOf(p);
    var mcMethods = ["getHeldItemMainhand", "func_184614_ca"];

    for (var k = 0; k < mcMethods.length; k++)
    {
        try
        {
            if (mc && mc[mcMethods[k]])
            {
                var stack = mc[mcMethods[k]]();
                if (stack) return stack;
            }
        }
        catch (e3) {}
    }

    return null;
}

function itemText(item)
{
    if (!item) return "";

    try
    {
        var nbt = mappet.toNBT(item);
        if (nbt) return nbtText(nbt);
    }
    catch (e1) {}

    try
    {
        if (item.getNBT)
        {
            var nbt2 = item.getNBT();
            if (nbt2) return nbtText(nbt2);
        }
    }
    catch (e2) {}

    try
    {
        if (item.serializeNBT)
        {
            var nbt3 = item.serializeNBT();
            if (nbt3) return nbtText(nbt3);
        }
    }
    catch (e3) {}

    try
    {
        var NBTTagCompound = Java.type("net.minecraft.nbt.NBTTagCompound");
        var tag = new NBTTagCompound();

        try
        {
            var written = item.writeToNBT(tag);
            if (written) return String(written);
        }
        catch (e4) {}

        try
        {
            var written2 = item.func_77955_b(tag);
            if (written2) return String(written2);
        }
        catch (e5) {}

        return String(tag);
    }
    catch (e6) {}

    try { return String(item); } catch (e7) {}
    return "";
}

function itemFingerprintFromText(text)
{
    text = trim(String(text || ""));
    if (text.length === 0) return "";

    var s = text.replace(/\s+/g, "").toLowerCase();

    s = s.replace(/,?count:\d+[bsl]?/g, "");
    s = s.replace(/,?slot:\d+[bsl]?/g, "");
    s = s.replace(/,?\"count\":\d+/g, "");
    s = s.replace(/,?\"slot\":\d+/g, "");

    if (s.length < 4 || s === "null" || s === "undefined") return "";
    return s;
}

function isAirItemText(text)
{
    var s = String(text || "").toLowerCase();
    return s.length === 0 || s.indexOf("minecraft:air") >= 0 || s === "air";
}

function getMessage(c)
{
    var keys = ["message", "command", "raw", "text"];
    for (var i = 0; i < keys.length; i++)
    {
        try
        {
            var value = c.getValue(keys[i]);
            if (value !== null && value !== undefined) return String(value);
        }
        catch (e1) {}
    }

    try { return String(c.getMessage()); } catch (e2) {}
    return "";
}

function commandKey(msg)
{
    var s = trim(String(msg || ""));
    s = s.replace(/^!+/, "");
    s = lower(s);
    s = s.replace(/\u0130/g, "i")
        .replace(/\u0131/g, "i")
        .replace(/\u00e7/g, "c")
        .replace(/\u011f/g, "g")
        .replace(/\u00f6/g, "o")
        .replace(/\u015f/g, "s")
        .replace(/\u00fc/g, "u");

    return s.replace(/[^a-z0-9_]/g, "");
}

function commandHead(msg)
{
    var s = trim(String(msg || ""));
    s = s.replace(/^!+/, "");
    var parts = s.split(/\s+/);
    return commandKey(parts.length > 0 ? parts[0] : s);
}

function commandTail(msg)
{
    var s = trim(String(msg || ""));
    s = s.replace(/^!+/, "");
    var match = s.match(/^\S+\s+(.+)$/);
    return match ? trim(match[1]) : "";
}

function safeCancel(c)
{
    try { c.cancel(); } catch (e1) {}
    try { c.setCancelled(true); } catch (e2) {}
    try { c.setCanceled(true); } catch (e3) {}
}

function mcPlayerOf(player)
{
    try { return player.getMinecraftPlayer(); } catch (e1) {}
    try { return player.getMinecraftEntity(); } catch (e2) {}
    return null;
}

function nbtText(nbt)
{
    if (!nbt) return "";
    try { return String(nbt.stringify()); } catch (e1) {}
    try { return String(nbt.toString()); } catch (e2) {}
    return String(nbt);
}

function getDataString(data, key, fallback)
{
    try
    {
        if (data && data.has && data.has(key)) return String(data.getString(key));
    }
    catch (e1) {}

    try
    {
        if (data && data.getString) return String(data.getString(key));
    }
    catch (e2) {}

    return fallback;
}

function play(world, name, x, y, z, volume, pitch)
{
    try
    {
        if (world) world.playSound(name, x, y, z, volume, pitch);
    }
    catch (e) {}
}

function startsWith(text, prefix)
{
    return String(text).indexOf(prefix) === 0;
}

function trim(s)
{
    return String(s).replace(/^\s+|\s+$/g, "");
}

function lower(s)
{
    return String(s).toLowerCase();
}

function equalsName(a, b)
{
    return lower(String(a || "")) === lower(String(b || ""));
}

function shortText(text, max)
{
    text = String(text || "");
    if (text.length <= max) return text;
    return text.substring(0, max) + "...";
}

function nowMs()
{
    try { return Number(Date.now()); } catch (e) {}
    return new Date().getTime();
}