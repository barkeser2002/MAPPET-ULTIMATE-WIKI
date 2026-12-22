# spatial_interference.js — ekranParazit() (satır 996)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ekranParazit-2.md)

```javascript
// Hedef oyuncuda kısa bir parazit ekranı oynatır.
// geriPanel: true ise (test) bitince yönetim paneli geri açılır.
function ekranParazit(c, p, L, hafif, geriPanel)
{
    var ad = String(p.getName());
    var simdiMs = simdi();
    var until = Number(mappet.get("si_ui_" + ad));

    if (!isNaN(until) && until > simdiMs) return;

    // Başka bir UI açıksa (panel vb.) dokunma. Test için istisna.
    if (geriPanel !== true)
    {
        try
        {
            var cx = p.getUIContext();

            if (cx !== null && cx !== undefined && !cx.isClosed()) return;
        }
        catch (err) {}
    }

    var tur = rastgele(["statik", "bant", "terminal", "sinyal", "kod"]);
    var kareTick = hafif ? 3 : 2;
    var n = 2 + Math.floor(L / 2);
    var no = (Number(mappet.get("si_uino_" + ad)) || 0) + 1;
    var tohum = rint(1, 1000000);

    mappet.set("si_uino_" + ad, String(no));
    mappet.set("si_ui_" + ad, String(simdiMs + (n + 1) * kareTick * 50 + 300));

    function kapat()
    {
        var pp = oyuncuBul(c, ad);

        if (pp === null || Number(mappet.get("si_uino_" + ad)) !== no) return;

        try { pp.closeUI(); } catch (e1) {}

        mappet.set("si_ui_" + ad, "0");

        if (geriPanel === true) panelAc(c);
    }

    function kare(i)
    {
        var pp = oyuncuBul(c, ad);

        if (pp === null || Number(mappet.get("si_uino_" + ad)) !== no) return;

        var ui = mappet.createUI(c, "siEkranHandler").paused(false);

        parazitKare(ui, tur, i, n, tohum, L, hafif);
        pp.openUI(ui);
```
