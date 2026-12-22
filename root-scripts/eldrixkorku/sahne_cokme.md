# eldrixkorku.js — sahne_cokme() (satır 2184)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function sahne_cokme(ui, i, n, tohum, metin)
{
    var d = new Date();

    metinliSahne(ui, [0x2A0808, 0x100202], "---- Minecraft Crash Report ----", [
        S + "7// Why did you do that?",
        "",
        "Time: " + d.toISOString().replace("T", " ").substring(0, 19),
        "Description: Ticking entity",
        "",
        "java.lang.NullPointerException: Reality is null",
        "    at net.minecraft.world.World.getReality(World.java:1323)",
        "    at korku.Illusion.tick(Illusion.java:7)",
        "",
        S + "7" + T("Bu rapor kaydedildi: crash-reports/crash-reality.txt", "This report was saved to: crash-reports/crash-reality.txt")
    ], T("Kapat", "Close"));
}
```
