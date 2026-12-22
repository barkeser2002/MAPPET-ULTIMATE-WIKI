var CFG = {
    STORAGE_PREFIX: "morphMenu.selected.",
    LEFT_X: 0.25,
    RIGHT_X: 0.72,
    PREVIEW_W: 200,
    PREVIEW_H: 220,
    LIST_W: 230,
    LIST_H: 220,
    ROW_H: 20,
    ROTATE_INTERVAL_MS: 100,
    ROTATE_STEP_DEG: 2,
    ROTATE_PITCH: 12,
    PLACEHOLDER_MORPH_NBT: "{Name:\"blockbuster.alex\"}",
    COLOR_TITLE: 0xFFFFC94D,
    COLOR_SUBTITLE: 0xFF9FB4C7,
    COLOR_TEXT: 0xFFE0E0E0,
    COLOR_SELECTED: 0xFF63E6BE,
    COLOR_ERROR: 0xFFFF6B6B
};

var ROTATION_LOOPS = {};

function main(c) {
    if (!isValidContext(c)) {
        return;
    }
    openMorphMenu(c);
}

function openMorphMenu(c) {
    var p = c.getSubject();

    if (p === null || p === undefined) {
        return;
    }

    var ui = mappet.createUI(c, "handleMenuEvent").background();

    ui.label("§d§lEldrix Tarafından Yapıldı").rxy(0.5, 0.01).wh(300, 16).anchor(0.5).labelAnchor(0.5);
    ui.label("§8§l▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬").rxy(0.5, 0.03).wh(260, 16).anchor(0.5).labelAnchor(0.5);
    ui.label("§6§l⚙ MORPH KUMANDA MERKEZİ ⚙").rxy(0.5, 0.075).wh(300, 20).anchor(0.5).labelAnchor(0.5);
    ui.label("§8§l▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬").rxy(0.5, 0.12).wh(260, 16).anchor(0.5).labelAnchor(0.5);

    var previewTitle = ui.label("§6§l✦ CANLI ÖNİZLEME ✦");
    previewTitle.rx(CFG.LEFT_X, 0).ry(0.18).wh(CFG.PREVIEW_W, 16).anchor(0.5).labelAnchor(0.5);

    var previewBg = ui.label("");
    previewBg.rx(CFG.LEFT_X, 0).ry(0.53).wh(CFG.PREVIEW_W, CFG.PREVIEW_H).anchor(0.5);
    previewBg.background(0x99101014);

    var selectedName = getSelectedName(c);
    var previewInfo = resolvePreviewMorph(c, selectedName);

    var morphWidget = ui.morph(previewInfo.morph);
    morphWidget.id("morphPreview");
    morphWidget.rx(CFG.LEFT_X, 0).ry(0.53).wh(CFG.PREVIEW_W - 20, CFG.PREVIEW_H - 30).anchor(0.5);
    morphWidget.position(0, 1, 0).rotation(CFG.ROTATE_PITCH, 0).distance(3.2).fov(45);
    morphWidget.enabled(false);

    var previewStatus = ui.label(previewInfo.found ? "" : "§c✗ Morph bulunamadı.");
    previewStatus.id("lblPreviewStatus");
    previewStatus.rx(CFG.LEFT_X, 0).ry(0.53 + 0.30).wh(CFG.PREVIEW_W, 14).anchor(0.5).labelAnchor(0.5);
    previewStatus.color(CFG.COLOR_ERROR);

    var previewCaption = ui.label(formatPreviewCaption(selectedName));
    previewCaption.id("lblPreviewCaption");
    previewCaption.rx(CFG.LEFT_X, 0).ry(0.87).wh(CFG.PREVIEW_W, 14).anchor(0.5).labelAnchor(0.5);
    previewCaption.color(CFG.COLOR_SUBTITLE);

    var subtitle = ui.label("Aşağıdan bir oyuncu seç:");
    subtitle.rx(CFG.RIGHT_X, 0).ry(0.17).wh(CFG.LIST_W, 14).anchor(0.5).labelAnchor(0.5);
    subtitle.color(CFG.COLOR_SUBTITLE);

    var selectedLabel = ui.label(formatSelectedText(selectedName));
    selectedLabel.id("lblSelected");
    selectedLabel.rx(CFG.RIGHT_X, 0).ry(0.215).wh(CFG.LIST_W, 16).anchor(0.5).labelAnchor(0.5);
    selectedLabel.color(CFG.COLOR_SELECTED);

    var status = ui.label("");
    status.id("lblStatus");
    status.rx(CFG.RIGHT_X, 0).ry(0.25).wh(CFG.LIST_W, 14).anchor(0.5).labelAnchor(0.5);
    status.color(CFG.COLOR_ERROR);

    var list = ui.column(4, 6);
    list.getCurrent().scroll().rx(CFG.RIGHT_X, 0).ry(0.58).wh(CFG.LIST_W, CFG.LIST_H).anchor(0.5);

    var players = getOnlinePlayers(c);
    var shown = 0;

    for (var i = 0; i < players.length; i++) {
        var target = players[i];
        var name = target.getName();

        if (name === p.getName()) {
            continue;
        }

        var isSelected = (name === selectedName);
        var label = isSelected ? ("§a▶ §f" + name + " §a◀") : ("§6● §f" + name);

        var row = list.button(label);
        row.id("player_" + name);
        row.wh(CFG.LIST_W - 20, CFG.ROW_H);

        shown++;
    }

    if (shown === 0) {
        var emptyRow = list.button("§7Sunucuda başka oyuncu yok.");
        emptyRow.wh(CFG.LIST_W - 20, CFG.ROW_H);
        emptyRow.enabled(false);
    }

    var btnMorph = ui.button("§6Morph Değiştir");
    btnMorph.id("btnChangeMorph");
    btnMorph.rx(CFG.RIGHT_X, -113).ry(0.93).wh(112, 22);

    var btnRefresh = ui.button("§bOyuncuları Yenile");
    btnRefresh.id("btnRefresh");
    btnRefresh.rx(CFG.RIGHT_X, 1).ry(0.93).wh(112, 22);

    var btnClose = ui.button("§cKapat");
    btnClose.id("btnClose");
    btnClose.rx(CFG.RIGHT_X, 0).ry(0.985).wh(CFG.LIST_W, 20).anchor(0.5);

    p.openUI(ui);
    startRotationLoop(c);
}

function handleMenuEvent(c) {
    if (!isValidContext(c)) {
        return;
    }

    var p = c.getSubject();
    var uiContext = p.getUIContext();

    if (uiContext === null || uiContext === undefined) {
        return;
    }

    if (uiContext.isClosed()) {
        return;
    }

    var last = uiContext.getLast();

    if (last === null || last === undefined || last === "") {
        return;
    }

    if (last === "btnChangeMorph") {
        handleChangeMorph(c, uiContext);
    } else if (last === "btnRefresh") {
        handleRefresh(c, uiContext);
    } else if (last === "btnClose") {
        handleClose(c, uiContext);
    } else if (last.indexOf("player_") === 0) {
        var chosenName = last.substring(7);
        handlePlayerSelected(c, uiContext, chosenName);
    }
}

function handlePlayerSelected(c, uiContext, chosenName) {
    setSelectedName(c, chosenName);

    var lbl = uiContext.get("lblSelected");
    if (lbl !== null && lbl !== undefined) {
        lbl.label(formatSelectedText(chosenName));
    }

    var caption = uiContext.get("lblPreviewCaption");
    if (caption !== null && caption !== undefined) {
        caption.label(formatPreviewCaption(chosenName));
    }

    var previewInfo = resolvePreviewMorph(c, chosenName);
    var morphWidget = uiContext.get("morphPreview");

    if (morphWidget !== null && morphWidget !== undefined) {
        try {
            morphWidget.morph(previewInfo.morph);
        } catch (morphSetEx) {
        }
    }

    var previewStatus = uiContext.get("lblPreviewStatus");
    if (previewStatus !== null && previewStatus !== undefined) {
        previewStatus.label(previewInfo.found ? "" : "§c✗ Morph bulunamadı.");
    }

    clearStatus(uiContext);
}

function handleChangeMorph(c, uiContext) {
    var p = c.getSubject();
    var selectedName = getSelectedName(c);

    if (selectedName === null || selectedName === undefined || selectedName === "") {
        showStatus(uiContext, "§cÖnce bir oyuncu seçin!");
        return;
    }

    var server = c.getServer();
    if (server === null || server === undefined) {
        showStatus(uiContext, "§cSunucuya ulaşılamıyor.");
        return;
    }

    var target = server.getPlayer(selectedName);
    if (target === null || target === undefined) {
        showStatus(uiContext, "§c'" + selectedName + "' adlı oyuncu çevrimiçi değil.");
        return;
    }

    var morph = null;
    try {
        morph = target.getMorph();
    } catch (ex) {
        morph = null;
    }

    if (morph === null || morph === undefined) {
        showStatus(uiContext, "§c" + selectedName + " adlı oyuncunun bir morph'u yok!");
        return;
    }

    var morphToApply = morph;
    try {
        if (typeof morph.copy === "function") {
            morphToApply = morph.copy();
        }
    } catch (copyEx) {
        morphToApply = morph;
    }

    try {
        p.setMorph(morphToApply);
        p.send("§6§l[MORPH] §f" + selectedName + " §fadlı oyuncunun morph'una başarıyla dönüştün!");
        clearStatus(uiContext);
    } catch (setEx) {
        showStatus(uiContext, "§cMorph uygulanamadı.");
    }
}

function handleRefresh(c, uiContext) {
    openMorphMenu(c);
}

function handleClose(c, uiContext) {
    var p = c.getSubject();
    stopRotationLoop(p !== null && p !== undefined ? p.getName() : null);

    if (p !== null && p !== undefined) {
        p.closeUI();
    }
}

function startRotationLoop(c) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return;
    }

    var playerName = p.getName();
    stopRotationLoop(playerName);

    try {
        var TimerClass = Java.type("java.util.Timer");
        var TimerTaskClass = Java.type("java.util.TimerTask");

        var timer = new TimerClass("MorphPreviewRotation-" + playerName, true);
        var state = { timer: timer, yaw: 0 };

        ROTATION_LOOPS[playerName] = state;

        var task = new TimerTaskClass({
            run: function () {
                tickRotation(c, playerName);
            }
        });

        timer.scheduleAtFixedRate(task, 0, CFG.ROTATE_INTERVAL_MS);
    } catch (ex) {
        stopRotationLoop(playerName);
    }
}

function tickRotation(c, playerName) {
    var state = ROTATION_LOOPS[playerName];
    if (state === null || state === undefined) {
        return;
    }

    try {
        var server = c.getServer();
        if (server === null || server === undefined) {
            stopRotationLoop(playerName);
            return;
        }

        var mcServer = server.getMinecraftServer();
        if (mcServer === null || mcServer === undefined) {
            stopRotationLoop(playerName);
            return;
        }

        mcServer.addScheduledTask(function () {
            applyRotationOnMainThread(server, playerName);
        });
    } catch (ex) {
        stopRotationLoop(playerName);
    }
}

function applyRotationOnMainThread(server, playerName) {
    var state = ROTATION_LOOPS[playerName];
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
        stopRotationLoop(playerName);
        return;
    }

    var uiContext = null;
    try {
        uiContext = freshPlayer.getUIContext();
    } catch (ex2) {
        uiContext = null;
    }

    if (uiContext === null || uiContext === undefined || uiContext.isClosed()) {
        stopRotationLoop(playerName);
        return;
    }

    var morphWidget = null;
    try {
        morphWidget = uiContext.get("morphPreview");
    } catch (ex3) {
        morphWidget = null;
    }

    if (morphWidget === null || morphWidget === undefined) {
        stopRotationLoop(playerName);
        return;
    }

    state.yaw = (state.yaw + CFG.ROTATE_STEP_DEG) % 360;

    try {
        morphWidget.rotation(CFG.ROTATE_PITCH, state.yaw);
    } catch (ex4) {
        stopRotationLoop(playerName);
    }
}

function stopRotationLoop(playerName) {
    if (playerName === null || playerName === undefined) {
        return;
    }

    var state = ROTATION_LOOPS[playerName];
    if (state !== null && state !== undefined) {
        try {
            if (state.timer !== null && state.timer !== undefined) {
                state.timer.cancel();
            }
        } catch (ex) {
        }
        delete ROTATION_LOOPS[playerName];
    }
}

function resolvePreviewMorph(c, selectedName) {
    if (selectedName !== null && selectedName !== undefined && selectedName !== "") {
        try {
            var server = c.getServer();
            if (server !== null && server !== undefined) {
                var target = server.getPlayer(selectedName);
                if (target !== null && target !== undefined) {
                    var morph = target.getMorph();
                    if (morph !== null && morph !== undefined) {
                        var morphCopy = morph;
                        try {
                            if (typeof morph.copy === "function") {
                                morphCopy = morph.copy();
                            }
                        } catch (copyEx) {
                            morphCopy = morph;
                        }
                        return { morph: morphCopy, found: true };
                    }
                }
            }
        } catch (ex) {
        }
    }
    return { morph: mappet.createMorph(CFG.PLACEHOLDER_MORPH_NBT), found: false };
}

function getOnlinePlayers(c) {
    var result = [];
    var server = c.getServer();

    if (server === null || server === undefined) {
        return result;
    }

    try {
        var players = server.getAllPlayers();
        if (players !== null && players !== undefined) {
            for (var i = 0; i < players.size(); i++) {
                var pl = players.get(i);
                if (pl !== null && pl !== undefined) {
                    result.push(pl);
                }
            }
        }
    } catch (apiEx) {
        result = [];
    }

    if (result.length === 0) {
        try {
            var mcServer = server.getMinecraftServer();
            var rawList = mcServer.getPlayerList().getPlayers();
            for each (var raw in rawList) {
                var wrapped = mappet.getMappetEntity(raw);
                if (wrapped !== null && wrapped !== undefined) {
                    result.push(wrapped);
                }
            }
        } catch (fallbackEx) {
        }
    }

    return result;
}

function getSelectedName(c) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return null;
    }

    var key = CFG.STORAGE_PREFIX + p.getName();
    var value = mappet.get(key);

    return (value === null || value === undefined) ? null : String(value);
}

function setSelectedName(c, name) {
    var p = c.getSubject();
    if (p === null || p === undefined) {
        return;
    }

    var key = CFG.STORAGE_PREFIX + p.getName();
    mappet.set(key, name);
}

function formatSelectedText(name) {
    if (name === null || name === undefined || name === "") {
        return "§7Seçili Oyuncu: §f(yok)";
    }
    return "§7Seçili Oyuncu: §a" + name;
}

function formatPreviewCaption(name) {
    if (name === null || name === undefined || name === "") {
        return "§8Önizleme bekleniyor...";
    }
    return "§8Önizleniyor: §7" + name;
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