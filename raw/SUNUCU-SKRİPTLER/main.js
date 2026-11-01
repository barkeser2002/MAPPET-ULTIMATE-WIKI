// ============================================================
//  Athena AI Chat - CustomNPCs 1.12.2 Script
//  Kullanım: Oyuncu chat'e !ai yazar -> sadece kendisine özel
//  bir GUI açılır, AI ile konuşur. Mesajlar sadece o oyuncuda
//  görünür (kimse göremez).
//
//  KURULUM:
//  1) Dosyayı şuraya koy:
//     .minecraft/customnpcs/scripts/ecmascript/main.js
//  2) Oyunda: /noppes scripts -> Forge Scripts (Global Script)
//     veya Player Scripts -> file: main.js
//     Eventler: init, chat, customGuiButton, customGuiClosed
//  3) Oyuncu chat'e yazar:  !ai
//     Açılan pencereden API Key girer (sadece bir kez) ve sohbete başlar.
// ============================================================

var API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";
var MAX_HISTORY = 12;

// Bellekte tutulan oyuncu state'i (player UUID -> { history, apiKey, mode, lastInput })
var STATE = {};

// Global ayarlar (worldData içinde saklanır)
function getWorld() {
    return Java.type("noppes.npcs.api.NpcAPI").Instance().getWorlds()[0];
}
function loadKey(uuid) {
    try {
        var w = getWorld();
        var k = "athenaai_key_" + uuid;
        if (w.hasStoredData(k)) return w.getStoredData(k);
    } catch (e) {}
    return null;
}
function saveKey(uuid, key) {
    try {
        var w = getWorld();
        w.setStoredData("athenaai_key_" + uuid, key);
    } catch (e) {}
}
function deleteKey(uuid) {
    try { getWorld().removeStoredData("athenaai_key_" + uuid); } catch (e) {}
}

function getState(player) {
    var id = player.getUUID().toString();
    if (!STATE[id]) {
        STATE[id] = {
            history: [],
            apiKey: loadKey(id),
            mode: "chat",        // chat | apikey
            convo: [],           // ekranda gösterilen son satırlar
            lastInput: ""
        };
    }
    return STATE[id];
}

// ============================================================
// EVENTS
// ============================================================
function init(e) {
    print("[AthenaAI] script yuklendi. Chat'e !ai yaz.");
}

function chat(e) {
    var msg = e.getMessage();
    if (!msg) return;
    var t = msg.trim().toLowerCase();
    if (t === "!ai" || t === "!athenaai" || t === "!menu") {
        e.setCancelled(true);
        openGui(e.player);
    }
}

// CustomNPCs 1.12.2 bazı sürümlerde event ismi farklı olabilir:
// playerChat -> aynı handler'a delegelersin.
function playerChat(e) { chat(e); }

function customGuiButton(e) {
    var p = e.player;
    var s = getState(p);
    var gui = e.gui;
    var id = e.buttonId;

    // 1 = Gönder, 2 = Temizle, 3 = API Key Gir/Değiştir, 4 = API Key Sil, 9 = Kapat
    if (id === 9) { p.closeGui(); return; }

    if (id === 3) { s.mode = "apikey"; refreshGui(p); return; }

    if (id === 4) {
        deleteKey(p.getUUID().toString());
        s.apiKey = null;
        addLine(s, "§e[Sistem] API anahtarı silindi.");
        refreshGui(p);
        return;
    }

    if (id === 2) {
        s.convo = [];
        s.history = [];
        addLine(s, "§7[Sistem] Sohbet temizlendi.");
        refreshGui(p);
        return;
    }

    if (id === 1) {
        var txt = readInput(gui);
        if (!txt || txt.length === 0) return;

        if (s.mode === "apikey") {
            saveKey(p.getUUID().toString(), txt);
            s.apiKey = txt;
            s.mode = "chat";
            addLine(s, "§a[Sistem] API anahtarı kaydedildi. Artık soru sorabilirsin.");
            refreshGui(p);
            return;
        }

        // Sohbet modu
        if (!s.apiKey) {
            addLine(s, "§c[Sistem] Önce 'API Key Gir' butonuna bas.");
            refreshGui(p);
            return;
        }
        addLine(s, "§b[Sen] §f" + txt);
        s.history.push({ role: "user", parts: [{ text: txt }] });
        refreshGui(p);
        askAI(p, s);
    }
}

function customGuiClosed(e) { /* state RAM'de duruyor */ }

// ============================================================
// GUI
// ============================================================
function openGui(player) {
    var s = getState(player);
    refreshGui(player);
}

function readInput(gui) {
    try {
        // Component id 100 = TextField
        var c = gui.getComponent(100);
        if (c && c.getText) return c.getText();
    } catch (e) {}
    return "";
}

function refreshGui(player) {
    var s = getState(player);
    var ICustomGui = Java.type("noppes.npcs.api.gui.ICustomGui");
    var NpcAPI = Java.type("noppes.npcs.api.NpcAPI").Instance();

    var W = 420, H = 240;
    var gui = NpcAPI.createCustomGui(1, W, H, false);
    gui.setBackgroundTexture("minecraft:textures/gui/demo_background.png");

    // Başlık
    gui.addLabel(200, "§l§6Athena AI §r§7- " + (s.apiKey ? "§abağlı" : "§ckey yok"),
                 12, 8, W - 24, 10);

    // Sohbet alanı (son ~10 satır)
    var startY = 22;
    var lineH = 10;
    var maxLines = 14;
    var arr = s.convo.slice(-maxLines);
    for (var i = 0; i < arr.length; i++) {
        gui.addLabel(300 + i, arr[i], 12, startY + i * lineH, W - 24, lineH);
    }

    // Input alanı
    var inputY = H - 60;
    var ph = (s.mode === "apikey")
        ? "§7API anahtarını yapıştır..."
        : "§7Mesajını yaz...";
    // addTextField(id, x, y, w, h)
    gui.addTextField(100, 12, inputY, W - 24, 18);
    try { gui.getComponent(100).setText(""); } catch (e) {}

    // Butonlar
    var by = inputY + 24;
    gui.addButton(1, (s.mode === "apikey" ? "§aKaydet" : "§aGönder"), 12, by, 70, 20);
    gui.addButton(2, "§eTemizle", 88, by, 60, 20);
    gui.addButton(3, "§bAPI Key", 154, by, 70, 20);
    gui.addButton(4, "§cKey Sil", 230, by, 60, 20);
    gui.addButton(9, "§7Kapat", W - 60, by, 48, 20);

    player.showCustomGui(gui);
}

function addLine(s, text) {
    // Uzun satırları kır (yaklaşık 60 karakter)
    var max = 60;
    while (text.length > max) {
        s.convo.push(text.substring(0, max));
        text = "  " + text.substring(max);
    }
    s.convo.push(text);
    if (s.convo.length > 200) s.convo = s.convo.slice(-200);
}

// ============================================================
// AI ÇAĞRISI (async thread, sadece o oyuncuya cevap)
// ============================================================
function askAI(player, s) {
    var url = API_URL + "?key=" + s.apiKey;

    var payload = {
        systemInstruction: {
            parts: [{
                text: "Sen Athena Studios RP sunucusu için bir yardımcı asistansın. "
                    + "Sadece Türkçe konuşursun. Cevapların kısa, net ve Minecraft "
                    + "(özellikle 1.12.2) konularında uzman olur. Maksimum 4-5 cümle."
            }]
        },
        contents: s.history.slice(-MAX_HISTORY)
    };

    var Thread = Java.type("java.lang.Thread");
    var Runnable = Java.type("java.lang.Runnable");
    var URL = Java.type("java.net.URL");
    var Scanner = Java.type("java.util.Scanner");
    var OutputStreamWriter = Java.type("java.io.OutputStreamWriter");

    var uuid = player.getUUID().toString();

    new Thread(new Runnable({
        run: function () {
            var t0 = Date.now();
            try {
                var conn = new URL(url).openConnection();
                conn.setRequestMethod("POST");
                conn.setRequestProperty("Content-Type", "application/json; charset=utf-8");
                conn.setDoOutput(true);
                conn.setConnectTimeout(15000);
                conn.setReadTimeout(30000);

                var w = new OutputStreamWriter(conn.getOutputStream(), "UTF-8");
                w.write(JSON.stringify(payload));
                w.flush(); w.close();

                var code = conn.getResponseCode();
                var stream = (code >= 200 && code < 300) ? conn.getInputStream() : conn.getErrorStream();
                var sc = new Scanner(stream, "UTF-8").useDelimiter("\\A");
                var body = sc.hasNext() ? sc.next() : "";
                sc.close();

                var dt = (Date.now() - t0);

                if (code !== 200) {
                    pushReply(uuid, "§c[Hata " + code + "] " + shorten(body, 180) + " §8(" + dt + "ms)");
                    return;
                }

                var json = JSON.parse(body);
                var text = "";
                try {
                    text = json.candidates[0].content.parts[0].text;
                } catch (e) {
                    text = "(boş cevap)";
                }
                pushReply(uuid, "§a[AI] §f" + text + " §8(" + dt + "ms)");
            } catch (ex) {
                pushReply(uuid, "§c[Exception] " + ex);
            }
        }
    })).start();
}

function pushReply(uuid, text) {
    var s = STATE[uuid];
    if (!s) return;
    s.history.push({ role: "model", parts: [{ text: text.replace(/§./g, "") }] });
    // satırları ekle
    var lines = text.split("\n");
    for (var i = 0; i < lines.length; i++) addLine(s, lines[i]);

    // GUI'yi tazelemek için oyuncuyu bul ve refresh
    try {
        var NpcAPI = Java.type("noppes.npcs.api.NpcAPI").Instance();
        var worlds = NpcAPI.getWorlds();
        for (var w = 0; w < worlds.length; w++) {
            var pls = worlds[w].getAllServerPlayers();
            for (var i = 0; i < pls.length; i++) {
                if (pls[i].getUUID().toString() === uuid) {
                    refreshGui(pls[i]);
                    return;
                }
            }
        }
    } catch (e) {}
}

function shorten(t, n) {
    if (!t) return "";
    return t.length > n ? t.substring(0, n) + "..." : t;
}