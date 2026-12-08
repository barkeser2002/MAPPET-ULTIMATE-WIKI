# doom.js — tus() (satır 1146)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Mod ac / kapa. SHIFT basiliyken cagrilirsa ayar panelini acar.
// Tus tetikleyicisi: sunucu ayarlarindaki her Doom tusu bu fonksiyonu cagirir (script = doom, fonksiyon = tus).
// Hangi tusun hangi yetenek oldugu CFG.tuslar'dadir. Mod kapaliyken G disindaki tuslar Minecraft'a aittir.
function tus(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var kod = -1;

    try { kod = sayi(c.getValue("key"), -1); } catch (err) { kod = -1; }

    var fn = TUS_FN[kod];

    if (!fn) return;
    if (fn !== "main" && fn !== "modAc" && fn !== "panel" && !modAcik(p)) return;

    var f = {
        main: main, modAc: modAc, modKapat: modKapat, panel: panel, ucus: ucus, hiz: hiz,
        blink: blink, shock: shock, blast: blast, kalkan: kalkan, doombot: doombot, botGeri: botGeri,
        telekinezi: telekinezi, firlat: firlat, portal: portal, bolt: bolt, lanet: lanet, isin: isin, ulti: ulti
    }[fn];

    if (f) f(c);
}
```
