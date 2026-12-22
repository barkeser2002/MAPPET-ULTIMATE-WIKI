# EmoteMenu.js — main() (satır 1)

[← EmoteMenu.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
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
```
