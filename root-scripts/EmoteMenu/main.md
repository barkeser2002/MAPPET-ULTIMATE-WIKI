# EmoteMenu.js — main() (satır 1)

[← EmoteMenu.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

```javascript
function main(c) {
    var ui = mappet.createUI(c, "handler").background();
    
    var panelW = 140;
    var panelH = 190;
    
    var g = ui.graphics();
    g.rxy(0.5, 0.5).wh(panelW, panelH).anchor(0.5);
    
    // Panel için gölge
    g.shadow(0, 0, panelW, panelH, 0x88000000, 0x00000000, 10);
    
    // Panel Arka planı (Gradient ile güzel bir geçiş)
    g.gradient(0, 0, panelW, panelH, 0xdd1a1a2e, 0xdd16213e);
    
    // Kenarlıklar
    var borderColor = 0xffe94560; // Kırmızımsı hoş bir renk
    g.rect(0, 0, panelW, 2, borderColor); // Üst
    g.rect(0, panelH-2, panelW, 2, borderColor); // Alt
    g.rect(0, 0, 2, panelH, borderColor); // Sol
    g.rect(panelW-2, 0, 2, panelH, borderColor); // Sağ
    
    // Başlık
    g.text("§lEmote Menü", panelW / 2, 14, 0xffffff, 0.5, 0.5);
    
    // Başlık altı çizgi
    g.rect(panelW / 2 - 35, 24, 70, 1, 0xffe94560);
    
    // Buton Listesi
    var buttons = ["Yat", "Kalk", "Otur", "İşaret", "Boş Slot 1", "Boş Slot 2"];
    var btnW = 110;
    var btnH = 20;
    var btnGap = 5;
    var btnStartX = (panelW - btnW) / 2;
    var btnStartY = 35;
    
    for (var i = 0; i < buttons.length; i++) {
        var bx = btnStartX;
        var by = btnStartY + i * (btnH + btnGap);
        
        // Buton Gölgelendirmesi
        g.shadow(bx, by, btnW, btnH, 0xaa000000, 0x00000000, 3);
        
        // Buton Arka planı
        g.gradient(bx, by, btnW, btnH, 0xcc0f3460, 0xcc1a1a2e);
```
