# main.js — refreshGui() (satır 152)

[← main.js](index.md) · [← Master](../../wiki.md)

```javascript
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
```
