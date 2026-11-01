# satranc.js — statusCiz() (satır 325)

[← satranc.js](index.md) · [← Master](../../wiki.md)

```javascript
function statusCiz(uiContext, sira, durum)
{
    var bar = uiContext.get("statusBar");
    bar.removeAll();
    bar.rect(0, 0, CW, TOP_H, PANEL);
    bar.rect(0, TOP_H - 1, CW, 1, LINE);
    bar.text("E-Chess", 8, 8, TEXT, 0.0, 0.0);

    if (durum === "mat")
    {
        var kazanan = sira === "B" ? "Siyah (AI)" : "Beyaz";
        bar.text(kazanan + " kazandi! SAH MAT!", CW / 2, 8, 0xff44ff88, 0.5, 0.0);
    }
    else if (durum === "pat")
    {
        bar.text("PAT! Beraberlik!", CW / 2, 8, 0xffffcc00, 0.5, 0.0);
    }
    else if (durum === "ai")
    {
        bar.text("AI dusunuyor...", CW / 2, 8, TEXT_DIM, 0.5, 0.0);
    }
    else
    {
        bar.text("Senin siran (Beyaz)", CW / 2, 8, 0xffffffff, 0.5, 0.0);
    }
}
```
