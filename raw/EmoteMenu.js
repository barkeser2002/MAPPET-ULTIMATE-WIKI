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
        
        // Buton Çerçevesi
        var btnBorder = 0xff0f3460;
        g.rect(bx, by, btnW, 1, btnBorder);
        g.rect(bx, by + btnH - 1, btnW, 1, btnBorder);
        g.rect(bx, by, 1, btnH, btnBorder);
        g.rect(bx + btnW - 1, by, 1, btnH, btnBorder);
        
        // Buton Metni
        g.text(buttons[i], bx + btnW / 2, by + btnH / 2 + 1, 0xffffff, 0.5, 0.5);
    }
    
    // Tüm ekranı kapsayan, ancak sadece grafiklerin olduğu alanda koordinat hesaplayacağımız click alanı
    var click = ui.click().id("click");
    click.rxy(0.5, 0.5).wh(panelW, panelH).anchor(0.5);
    
    // Kapatma butonu (X) - Sağ üst köşe
    var closeBtnW = 12;
    var closeBtnH = 12;
    var closeBtnX = panelW - closeBtnW - 5;
    var closeBtnY = 5;
    g.rect(closeBtnX, closeBtnY, closeBtnW, closeBtnH, 0xaaee0000);
    g.text("X", closeBtnX + closeBtnW / 2, closeBtnY + closeBtnH / 2 + 1, 0xffffff, 0.5, 0.5);
    
    c.getSubject().openUI(ui);
}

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

function handleAction(c, action) {
    var player = c.getSubject();
    var playerName = player.getName(); // Oyuncunun ismini alıyoruz
    
    // c.executeCommand() kullanarak komutları konsoldan (yetki sorunu olmadan) çalıştırıyoruz.
    if (action === "Yat") {
        c.executeCommand("mp event trigger " + playerName + " Yat");
    } else if (action === "Kalk") {
        c.executeCommand("mp event trigger " + playerName + " Kalk");
    } else if (action === "Otur") {
        c.executeCommand("mp event trigger " + playerName + " Otur");
    } else if (action === "İşaret") {
        c.executeCommand("mp event trigger " + playerName + " Isaret");
    } else if (action === "Boş Slot 1") {
        // Burayı istediğin gibi doldur (Konsoldan çalışır)
        // c.executeCommand("mp event trigger " + playerName + " Bos1");
    } else if (action === "Boş Slot 2") {
        // Burayı istediğin gibi doldur (Konsoldan çalışır)
        // c.executeCommand("mp event trigger " + playerName + " Bos2");
    }
}