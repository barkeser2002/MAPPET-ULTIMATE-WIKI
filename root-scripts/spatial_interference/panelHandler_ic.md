# spatial_interference.js — panelHandler_ic() (satır 1630)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](panelHandler_ic-2.md)

```javascript
function panelHandler_ic(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx === null || ctx === undefined || ctx.isClosed()) return;

    if (!yetkiliMi(p))
    {
        p.closeUI();

        return;
    }

    var last = String(ctx.getLast());
    var nav = navOku(p);
    var veri = veriOku(c);
    var msg = null;
    var yeniden = true;

    topla(nav, ctx.getData());

    var z = bolgeBul(veri, nav.sel);

    // Formdaki değerleri seçili bölgeye işle (silme hariç)
    if (z !== null && last !== "b_sil" && nav.v._z === z.id) formdanBolge(z, nav.v);

    if (/^b_z\d$/.test(last))
    {
        var hedef = veri.zonlar[nav.pg * 8 + parseInt(last.substring(3), 10)];

        if (hedef !== undefined)
        {
            nav.sel = hedef.id;
            nav.onay = "";
            bolgedenForm(hedef, nav);
        }
    }
    else if (last === "b_onc" || last === "b_snr")
    {
        nav.pg = Math.max(0, nav.pg + (last === "b_snr" ? 1 : -1));
    }
    else if (last === "b_yeni")
    {
        var nz = bolgeOlustur(c, veri, p);
```
