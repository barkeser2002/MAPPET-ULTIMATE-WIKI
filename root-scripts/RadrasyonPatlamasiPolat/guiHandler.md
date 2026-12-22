# RadrasyonPatlamasiPolat.js — guiHandler() (satır 251)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function guiHandler(c)
{
    try
    {
        var oyuncu = c.getSubject();
        var ctx = oyuncu.getUIContext();
        var son = String(ctx.getLast());

        if (!yetkiliMi(oyuncu)) return;

        if (son === "kapat")
        {
            oyuncu.closeUI();

            return;
        }

        if (son !== "patlat") return;

        var ham = String(ctx.getData().getString("yaricap")).replace(",", ".").trim();
        var r = Math.floor(parseFloat(ham));

        if (isNaN(r) || r < 1)
        {
            guiAc(c, oyuncu, "§c● Geçerli bir sayı yaz!");

            return;
        }

        if (r > MAX_YARICAP) r = MAX_YARICAP;

        oyuncu.closeUI();
        baslat(c, oyuncu, r);
    }
    catch (err) { hata(c, "gui", err); }
}
```
