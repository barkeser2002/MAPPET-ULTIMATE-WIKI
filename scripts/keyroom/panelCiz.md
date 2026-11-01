# keyroom.js — panelCiz() (satır 1)

[← keyroom.js](index.md) · [← Master](../../wiki.md)

```javascript
function panelCiz(uiContext, girilen, mesaj, mesajRenk)
{
    var g = uiContext.get("panel");
    g.removeAll();
    g.rect(0, 0, 200, 310, 0xff111118);
    g.rect(0, 0, 200, 40, 0xff1e1e28);
    g.rect(0, 39, 200, 1, 0xff3a3a4a);
    g.text("KONSEY KAPISI", 100, 10, 0xff5aa9ff, 0.5, 0.0);
    g.text("Sifre Giriniz", 100, 24, 0xff9090a0, 0.5, 0.0);
    g.rect(20, 50, 160, 30, 0xff0a0a12);
    var yildiz = "";
    for (var i = 0; i < girilen.length; i++) yildiz += "*";
    g.text(yildiz, 100, 60, 0xffffffff, 0.5, 0.0);
    if (mesaj !== "")
    {
        g.rect(20, 85, 160, 18, 0xff1a1a28);
        g.text(mesaj, 100, 89, mesajRenk, 0.5, 0.0);
    }
    var tuslar = ["1","2","3","4","5","6","7","8","9","*","0","#"];
    for (var i = 0; i < 12; i++)
    {
        var col = i % 3;
        var row = Math.floor(i / 3);
        var x = 20 + col * 55;
        var y = 110 + row * 40;
        g.rect(x, y, 45, 32, 0xff262633);
        g.rect(x+1, y+1, 43, 30, 0xff2e2e3e);
        g.text(tuslar[i], x + 22, y + 10, 0xfff0f0f8, 0.5, 0.0);
    }
    g.rect(20, 270, 70, 28, 0xff1a3a1a);
    g.text("OK", 55, 279, 0xff44ff88, 0.5, 0.0);
    g.rect(110, 270, 70, 28, 0xff3a1a1a);
    g.text("SIL", 145, 279, 0xffff4444, 0.5, 0.0);
}
```
