# main.js — customGuiButton() (satır 80)

[← main.js](index.md) · [← Master](../../wiki.md)

```javascript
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
```
