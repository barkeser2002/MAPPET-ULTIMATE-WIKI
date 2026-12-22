/**
 * ================================================================
 *  SKILL MENÜSÜ (Yetenek Kumanda Merkezi)
 * ================================================================
 *  - Dinamik yetenek listesi (CFG.SKILLS içine ekle/çıkar, menü
 *    otomatik güncellenir)
 *  - Mana/enerji sistemi (zamanla otomatik yenilenir)
 *  - Cooldown YOK, sınırsız kullanım (yalnızca mana yeter mi diye
 *    bakılır)
 *  - Bir yeteneğe tıklanınca ayrı bir Mappet script'i (subscript)
 *    çağrılır: IScriptEntity.executeScript(scriptName, function)
 *
 *  KURULUM:
 *  1) Bu dosyayı mappet/scripts/ klasörüne "skill_menu.js" olarak
 *     kaydet (veya CFG.SELF_SCRIPT değerini kendi dosya adınla
 *     güncelle).
 *  2) CFG.SKILLS listesindeki her yetenek için ayrı bir script
 *     dosyası oluştur (örn: skill_fireball.js) ve içine
 *     function main(c) { ... } yaz. c.getSubject() yeteneği
 *     kullanan oyuncudur.
 *  3) Menüyü bir NPC diyaloğundan / komuttan / itemden bu script'in
 *     main fonksiyonunu çağırarak aç.
 * ================================================================
 */

var CFG = {
    SELF_SCRIPT: "skill_menu",

    STORAGE_MANA_PREFIX: "skillMenu.mana.",
    STORAGE_SELECTED_PREFIX: "skillMenu.selected.",
    DEFAULT_MAX_MANA: 100,

    MANA_REGEN_AMOUNT: 2,
    MANA_REGEN_INTERVAL_MS: 1000,

    LIST_X: 0.28,
    DETAIL_X: 0.73,
    LIST_W: 220,
    LIST_H: 250,
    ROW_H: 22,
    DETAIL_W: 230,

    COLOR_TITLE: 0xFFFFC94D,
    COLOR_SUBTITLE: 0xFF9FB4C7,
    COLOR_TEXT: 0xFFE0E0E0,
    COLOR_SELECTED: 0xFF63E6BE,
    COLOR_ERROR: 0xFFFF6B6B,
    COLOR_MANA: 0xFF4DABF7,

    MANA_BAR_LENGTH: 20,
    MANA_BAR_FILLED_CHAR: "❙",
    MANA_BAR_EMPTY_CHAR: "❙",

    // Buraya istediğin kadar yetenek ekleyebilirsin.
    SKILLS: [
        {
            id: "fireball",
            name: "§c§lAteş Topu",
            desc: "§7Baktığın yöne patlayıcı bir ateş topu fırlatır.\n§7Yakındaki düşmanlara alan hasarı verir.",
            manaCost: 25,
            subScript: "skill_fireball",
            subFunction: "main"
        },
        {
            id: "heal",
            name: "§a§lŞifa Dalgası",
            desc: "§7Kendini anında iyileştirir ve birkaç\n§7saniyeliğine dayanıklılık kazandırır.",
            manaCost: 15,
            subScript: "skill_heal",
            subFunction: "main"
        },
        {
            id: "dash",
            name: "§b§lHamle",
            desc: "§7Baktığın yöne doğru anlık olarak\n§7hızla ileri atılırsın.",
            manaCost: 10,
            subScript: "skill_dash",
            subFunction: "main"
        }
    ]
};

var MANA_LOOPS = {};

function main(c) {
    if (!isValidContext(c)) {
        return;
    }
    openSkillMenu(c);
}

function openSkillMenu(c) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return;
    }

    var ui = mappet.createUI(c, "handleMenuEvent").background();

    ui.label("§8§l▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬").rxy(0.5, 0.02).wh(260, 16).anchor(0.5).labelAnchor(0.5);
    ui.label("§6§l✦ YETENEK KUMANDA MERKEZİ ✦").rxy(0.5, 0.065).wh(320, 20).anchor(0.5).labelAnchor(0.5);
    ui.label("§8§l▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬").rxy(0.5, 0.11).wh(260, 16).anchor(0.5).labelAnchor(0.5);

    var manaLabel = ui.label(formatManaText(c));
    manaLabel.id("lblMana");
    manaLabel.rxy(0.5, 0.165).wh(320, 16).anchor(0.5).labelAnchor(0.5);
    manaLabel.color(CFG.COLOR_MANA);

    var listTitle = ui.label("§6§l⚔ Yetenekler");
    listTitle.rx(CFG.LIST_X, 0).ry(0.22).wh(CFG.LIST_W, 14).anchor(0.5).labelAnchor(0.5);

    var list = ui.column(4, 6);
    list.getCurrent().scroll().rx(CFG.LIST_X, 0).ry(0.58).wh(CFG.LIST_W, CFG.LIST_H).anchor(0.5);

    var selectedId = getSelectedSkillId(c);

    for (var i = 0; i < CFG.SKILLS.length; i++) {
        var skill = CFG.SKILLS[i];
        var isSelected = (skill.id === selectedId);
        var label = isSelected
            ? ("§a▶ " + skill.name + " §7(" + skill.manaCost + " mana)§a ◀")
            : (skill.name + " §7(" + skill.manaCost + " mana)");

        var row = list.button(label);
        row.id("skill_" + skill.id);
        row.wh(CFG.LIST_W - 20, CFG.ROW_H);
    }

    var detailTitle = ui.label("§6§l✦ DETAY ✦");
    detailTitle.rx(CFG.DETAIL_X, 0).ry(0.22).wh(CFG.DETAIL_W, 14).anchor(0.5).labelAnchor(0.5);

    var detailName = ui.label(getSkillDetailName(selectedId));
    detailName.id("lblDetailName");
    detailName.rx(CFG.DETAIL_X, 0).ry(0.27).wh(CFG.DETAIL_W, 14).anchor(0.5).labelAnchor(0.5);

    var detailDesc = ui.label(getSkillDetailDesc(selectedId));
    detailDesc.id("lblDetailDesc");
    detailDesc.rx(CFG.DETAIL_X, 0).ry(0.45).wh(CFG.DETAIL_W, 100).anchor(0.5).labelAnchor(0.5);
    detailDesc.color(CFG.COLOR_TEXT);

    var status = ui.label("");
    status.id("lblStatus");
    status.rx(CFG.DETAIL_X, 0).ry(0.66).wh(CFG.DETAIL_W, 14).anchor(0.5).labelAnchor(0.5);
    status.color(CFG.COLOR_ERROR);

    var btnUse = ui.button("§6Yeteneği Kullan");
    btnUse.id("btnUse");
    btnUse.rx(CFG.DETAIL_X, 0).ry(0.78).wh(CFG.DETAIL_W, 22).anchor(0.5);

    var btnClose = ui.button("§cKapat");
    btnClose.id("btnClose");
    btnClose.rxy(0.5, 0.94).wh(200, 20).anchor(0.5);

    p.openUI(ui);
    startManaRegenLoop(c);
}

function handleMenuEvent(c) {
    if (!isValidContext(c)) {
        return;
    }

    var p = c.getSubject();
    var uiContext = p.getUIContext();

    if (uiContext === null || uiContext === undefined || uiContext.isClosed()) {
        return;
    }

    var last = uiContext.getLast();
    if (last === null || last === undefined || last === "") {
        return;
    }

    if (last === "btnUse") {
        handleUseSkill(c, uiContext);
    } else if (last === "btnClose") {
        handleClose(c, uiContext);
    } else if (last.indexOf("skill_") === 0) {
        var skillId = last.substring(6);
        handleSkillSelected(c, uiContext, skillId);
    }
}

function handleSkillSelected(c, uiContext, skillId) {
    setSelectedSkillId(c, skillId);

    var detailName = uiContext.get("lblDetailName");
    if (detailName !== null && detailName !== undefined) {
        detailName.label(getSkillDetailName(skillId));
    }

    var detailDesc = uiContext.get("lblDetailDesc");
    if (detailDesc !== null && detailDesc !== undefined) {
        detailDesc.label(getSkillDetailDesc(skillId));
    }

    clearStatus(uiContext);

    // Listedeki satırların vurgusunu tazelemek için menüyü yeniden aç
    var p = c.getSubject();
    if (p !== null && p !== undefined) {
        openSkillMenu(c);
    }
}

function handleUseSkill(c, uiContext) {
    var p = c.getSubject();
    var skillId = getSelectedSkillId(c);
    var skill = findSkillById(skillId);

    if (skill === null || skill === undefined) {
        showStatus(uiContext, "§cÖnce bir yetenek seç!");
        return;
    }

    var currentMana = getMana(c);

    if (currentMana < skill.manaCost) {
        showStatus(uiContext, "§cYetersiz mana! (" + currentMana + "/" + skill.manaCost + ")");
        return;
    }

    setMana(c, currentMana - skill.manaCost);
    refreshManaLabel(c, uiContext);
    clearStatus(uiContext);

    try {
        p.executeScript(skill.subScript, skill.subFunction);
        p.send("§6§l[YETENEK] §f" + skill.name + " §fkullanıldı!");
    } catch (ex) {
        showStatus(uiContext, "§cYetenek çalıştırılamadı: " + skill.subScript);
        // Mana'yı geri iade et, çünkü yetenek gerçekleşmedi
        setMana(c, getMana(c) + skill.manaCost);
        refreshManaLabel(c, uiContext);
    }
}

function handleClose(c, uiContext) {
    var p = c.getSubject();
    stopManaRegenLoop(p !== null && p !== undefined ? p.getName() : null);

    if (p !== null && p !== undefined) {
        p.closeUI();
    }
}

// ---------------------------------------------------------------
// MANA SİSTEMİ
// ---------------------------------------------------------------

function getMana(c) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return 0;
    }

    var key = CFG.STORAGE_MANA_PREFIX + p.getName();
    var value = mappet.get(key);

    if (value === null || value === undefined) {
        setMana(c, CFG.DEFAULT_MAX_MANA);
        return CFG.DEFAULT_MAX_MANA;
    }

    return Number(value);
}

function setMana(c, amount) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return;
    }

    if (amount < 0) {
        amount = 0;
    }
    if (amount > CFG.DEFAULT_MAX_MANA) {
        amount = CFG.DEFAULT_MAX_MANA;
    }

    var key = CFG.STORAGE_MANA_PREFIX + p.getName();
    mappet.set(key, amount);
}

function formatManaText(c) {
    var current = getMana(c);
    return "§b✦ Mana: §f" + current + " / " + CFG.DEFAULT_MAX_MANA + " §b" + formatManaBar(current, CFG.DEFAULT_MAX_MANA);
}

function formatManaBar(current, max) {
    var filled = Math.round((current / max) * CFG.MANA_BAR_LENGTH);
    if (filled < 0) {
        filled = 0;
    }
    if (filled > CFG.MANA_BAR_LENGTH) {
        filled = CFG.MANA_BAR_LENGTH;
    }

    var bar = "§b";
    for (var i = 0; i < CFG.MANA_BAR_LENGTH; i++) {
        if (i === filled) {
            bar += "§8";
        }
        bar += (i < filled) ? CFG.MANA_BAR_FILLED_CHAR : CFG.MANA_BAR_EMPTY_CHAR;
    }

    return bar;
}

function refreshManaLabel(c, uiContext) {
    var lbl = uiContext.get("lblMana");
    if (lbl !== null && lbl !== undefined) {
        lbl.label(formatManaText(c));
    }
}

function startManaRegenLoop(c) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return;
    }

    var playerName = p.getName();
    stopManaRegenLoop(playerName);

    try {
        var TimerClass = Java.type("java.util.Timer");
        var TimerTaskClass = Java.type("java.util.TimerTask");

        var timer = new TimerClass("SkillMenuManaRegen-" + playerName, true);
        MANA_LOOPS[playerName] = { timer: timer };

        var task = new TimerTaskClass({
            run: function () {
                tickManaRegen(c, playerName);
            }
        });

        timer.scheduleAtFixedRate(task, CFG.MANA_REGEN_INTERVAL_MS, CFG.MANA_REGEN_INTERVAL_MS);
    } catch (ex) {
        stopManaRegenLoop(playerName);
    }
}

function tickManaRegen(c, playerName) {
    var state = MANA_LOOPS[playerName];
    if (state === null || state === undefined) {
        return;
    }

    try {
        var server = c.getServer();
        if (server === null || server === undefined) {
            stopManaRegenLoop(playerName);
            return;
        }

        var mcServer = server.getMinecraftServer();
        if (mcServer === null || mcServer === undefined) {
            stopManaRegenLoop(playerName);
            return;
        }

        mcServer.addScheduledTask(function () {
            applyManaRegenOnMainThread(server, playerName);
        });
    } catch (ex) {
        stopManaRegenLoop(playerName);
    }
}

function applyManaRegenOnMainThread(server, playerName) {
    var state = MANA_LOOPS[playerName];
    if (state === null || state === undefined) {
        return;
    }

    var freshPlayer = null;
    try {
        freshPlayer = server.getPlayer(playerName);
    } catch (ex) {
        freshPlayer = null;
    }

    if (freshPlayer === null || freshPlayer === undefined) {
        stopManaRegenLoop(playerName);
        return;
    }

    var uiContext = null;
    try {
        uiContext = freshPlayer.getUIContext();
    } catch (ex2) {
        uiContext = null;
    }

    if (uiContext === null || uiContext === undefined || uiContext.isClosed()) {
        stopManaRegenLoop(playerName);
        return;
    }

    var fakeContext = { getSubject: function () { return freshPlayer; } };

    var current = getMana(fakeContext);
    if (current < CFG.DEFAULT_MAX_MANA) {
        setMana(fakeContext, current + CFG.MANA_REGEN_AMOUNT);
        refreshManaLabel(fakeContext, uiContext);
    }
}

function stopManaRegenLoop(playerName) {
    if (playerName === null || playerName === undefined) {
        return;
    }

    var state = MANA_LOOPS[playerName];
    if (state !== null && state !== undefined) {
        try {
            if (state.timer !== null && state.timer !== undefined) {
                state.timer.cancel();
            }
        } catch (ex) {
        }
        delete MANA_LOOPS[playerName];
    }
}

// ---------------------------------------------------------------
// YARDIMCI FONKSİYONLAR
// ---------------------------------------------------------------

function findSkillById(skillId) {
    if (skillId === null || skillId === undefined) {
        return null;
    }

    for (var i = 0; i < CFG.SKILLS.length; i++) {
        if (CFG.SKILLS[i].id === skillId) {
            return CFG.SKILLS[i];
        }
    }

    return null;
}

function getSelectedSkillId(c) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return null;
    }

    var key = CFG.STORAGE_SELECTED_PREFIX + p.getName();
    var value = mappet.get(key);

    if (value === null || value === undefined) {
        return CFG.SKILLS.length > 0 ? CFG.SKILLS[0].id : null;
    }

    return String(value);
}

function setSelectedSkillId(c, skillId) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return;
    }

    var key = CFG.STORAGE_SELECTED_PREFIX + p.getName();
    mappet.set(key, skillId);
}

function getSkillDetailName(skillId) {
    var skill = findSkillById(skillId);
    if (skill === null || skill === undefined) {
        return "§7(yetenek seçilmedi)";
    }
    return skill.name + " §7(" + skill.manaCost + " mana)";
}

function getSkillDetailDesc(skillId) {
    var skill = findSkillById(skillId);
    if (skill === null || skill === undefined) {
        return "§8Bir yetenek seçerek detaylarını gör.";
    }
    return skill.desc;
}

function showStatus(uiContext, message) {
    var lbl = uiContext.get("lblStatus");
    if (lbl !== null && lbl !== undefined) {
        lbl.label(message);
    }
}

function clearStatus(uiContext) {
    var lbl = uiContext.get("lblStatus");
    if (lbl !== null && lbl !== undefined) {
        lbl.label("");
    }
}

function isValidContext(c) {
    if (c === null || c === undefined) {
        return false;
    }

    var p = c.getSubject();
    if (p === null || p === undefined) {
        return false;
    }

    return true;
}