# eldrixkorku.js — panelHandler_ic() (satır 3652)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](panelHandler_ic-2.md)

```javascript
function panelHandler_ic(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx.isClosed()) return;

    if (!yetkili(p))
    {
        p.closeUI();

        return;
    }

    var last = String(ctx.getLast());
    var data = ctx.getData();
    var cfg = cfgOku(p);
    var tab = cfg.sekme;
    var sp = SPEC[tab];
    var d = cfg.d[tab];
    var yeniden = false;
    var mesaj = null;

    topla(cfg, tab, sp, d, data);

    if (last.indexOf("sek_") === 0)
    {
        var yeniTab = last.substring(4);

        if (SPEC[yeniTab]) cfg.sekme = yeniTab;

        yeniden = true;
    }
    else if (last === "hedef_yenile")
    {
        yeniden = true;
    }
    else if (last === "hedef_kendim")
    {
        cfg.hedef = String(p.getName());
        yeniden = true;
    }
    else if (last === "hedef_liste")
    {
        var hl = ctx.get("hdr_hedef");

        if (hl !== null) hl.label(S + "7Hedef: " + S + "b" + uiMetin(hedefEtiketi(cfg.hedef)));
    }
    else if (last === "lib_skin")
    {
        skinDondur(c, d);
        yeniden = true;
    }
    else if (last === "mp_temizle")
    {
        d.picker = "";
        mesaj = S + "eSeçilen morph silindi, listedeki morph kullanılacak.";
        yeniden = true;
    }
    else if (last === "mp_picker")
    {
        mesaj = kirp(d.picker) !== "" ? S + "aMorph seçildi. Gölge bu morph'la oluşur." : "";
    }
    else if (tab === "skin" && (last === "l_skin" || last.indexOf("s_") === 0))
    {
        var sr = skinIslem(c, p, cfg, d, last);

        mesaj = sr.mesaj;
        yeniden = sr.yeniden;
    }
    else if (last === "l_" + tab)
    {
        var ac = ctx.get("acik");
```
