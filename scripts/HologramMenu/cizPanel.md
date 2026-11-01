# HologramMenu.js — cizPanel() (satır 59)

[← HologramMenu.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](cizPanel-2.md)

```javascript
function cizPanel(panel, kalkanAktif)
{
    var W = 720;
    var H = 430;

    // Ana arka plan
    panel.rect(0, 0, W, H, 0xff020d1a);
    panel.gradient(0, 0, W, H, 0xff041428, 0xff020d1a);

    // Dış çerçeve
    panel.rect(0, 0, W, 3, 0xff00cfff);
    panel.rect(0, H-3, W, 3, 0xff00cfff);
    panel.rect(0, 0, 3, H, 0xff00cfff);
    panel.rect(W-3, 0, 3, H, 0xff00cfff);

    // Köşe parlamalar
    panel.rect(0, 0, 30, 3, 0xff00ffff);
    panel.rect(0, 0, 3, 30, 0xff00ffff);
    panel.rect(W-30, 0, 30, 3, 0xff00ffff);
    panel.rect(W-3, 0, 3, 30, 0xff00ffff);
    panel.rect(0, H-3, 30, 3, 0xff00ffff);
    panel.rect(0, H-30, 3, 30, 0xff00ffff);
    panel.rect(W-30, H-3, 30, 3, 0xff00ffff);
    panel.rect(W-3, H-30, 3, 30, 0xff00ffff);

    // Üst başlık barı
    panel.rect(3, 3, W-6, 58, 0xff030f1e);
    panel.rect(3, 60, W-6, 2, 0xff00cfff);

    // Başlık yazıları
    panel.text("E.N.S.", W/2, 8, 0xff00ffff, 0.5, 0.0);
    panel.text("EZOIC NANO SECURITY SYSTEMS", W/2, 24, 0xff4ab8d8, 0.5, 0.0);
    panel.text("SECURITY MANAGEMENT PANEL  v3.7", W/2, 40, 0xff2a7a9a, 0.5, 0.0);

    // Sağ üst sistem bilgisi
    panel.text("SYS: OPERATIONAL", W-10, 8, 0xff2a7a9a, 1.0, 0.0);
    panel.text("NODE: ENS-PRIME", W-10, 22, 0xff2a7a9a, 1.0, 0.0);

    // Ayırıcı çizgi butonlar/alt panel arası
    panel.rect(3, 332, W-6, 2, 0xff005a7a);

    // === 6 BUTON KUTUSU ===
    var btnW = 108;
    var btnH = 265;
    var btnY = 65;
    var gap = 8;
    var startX = 8;

    var butonlar = [
        { label1: "COMPANY",    label2: "LOCKDOWN",   renk: 0xffff3333, bg: 0xff1a0505 },
```
