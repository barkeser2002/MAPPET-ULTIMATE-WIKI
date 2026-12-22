# EmoteMenu.js — handler() (satır 73)

[← EmoteMenu.js](index.md) · [← Master](../../wiki.md)

```javascript
function handler(c) {
    var uiContext = c.getSubject().getUIContext();
    var data = uiContext.getData();
    
    if (uiContext.getLast() === "click") {
        var list = data.getList("click");
        if (!list) return;
        
        var mx = list.getFloat(0);
        var my = list.getFloat(1);
        var button = list.getFloat(4); // 0 = Sol tık
        
        if (button === 0) { 
            var panelW = 140;
            var btnW = 110;
            var btnH = 20;
            var btnGap = 5;
            var btnStartX = (panelW - btnW) / 2;
            var btnStartY = 35;
            var buttons = ["Yat", "Kalk", "Otur", "İşaret", "Boş Slot 1", "Boş Slot 2"];
            
            // Emote butonlarına tıklamayı kontrol et
            for (var i = 0; i < buttons.length; i++) {
                var bx = btnStartX;
                var by = btnStartY + i * (btnH + btnGap);
                
                if (mx >= bx && mx <= bx + btnW && my >= by && my <= by + btnH) {
                    handleAction(c, buttons[i]);
                    c.getSubject().closeUI();
                    return;
                }
            }
            
            // Kapatma butonuna tıklamayı kontrol et
            var closeBtnW = 12;
            var closeBtnH = 12;
            var closeBtnX = panelW - closeBtnW - 5;
            var closeBtnY = 5;
            if (mx >= closeBtnX && mx <= closeBtnX + closeBtnW && my >= closeBtnY && my <= closeBtnY + closeBtnH) {
                c.getSubject().closeUI();
                return;
            }
        }
    }
}
```
