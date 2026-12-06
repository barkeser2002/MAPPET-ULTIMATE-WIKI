# codemanbilgisayar.js — pcHandlerIc() (satır 4426)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](pcHandlerIc-2.md)

```javascript
function pcHandlerIc(c) {
    basla(c);
    var p = c.getSubject();
    if (!p) return;
    var uc = p.getUIContext();
    if (!uc) return;
    var st = durumAl(p);
    if (uc.isClosed()) { kapanis(p, st); return; }
    if (!uc.get("pc_tik")) return;

    var veri = veriOku(st, uc);
    var last = "";
    try { last = str(uc.getLast()); } catch (e) {}
    var ctx = { kat: {}, yenidenAc: false };

    if (last === "pc_tik") {
        var lst = null;
        try { lst = uc.getData().getList("pc_tik"); } catch (e1) {}
        if (!lst) { durumYaz(p, st); return; }
        var lx = Number(lst.getFloat(0)), ly = Number(lst.getFloat(1));
        var fx = Number(lst.getFloat(2)), fy = Number(lst.getFloat(3)), btn = Math.floor(Number(lst.getFloat(4)));
        // ekran olcumu
        if (fx > 0.0005 && fy > 0.0005 && lx >= 2 && ly >= 2) {
            var sw = R(lx / fx), sh = R(ly / fy);
            if (Math.abs(sw - st.ekran[0]) > 2 || Math.abs(sh - st.ekran[1]) > 2) {
                st.ekran = [sw, sh];
                setStr("pc_ekran_" + lk(pName(p)), sw + "," + sh);
                var pb = panelBoyut(st.ekran);
                if (pb[0] !== st.W || pb[1] !== st.H) ctx.yenidenAc = true;
            }
        }
        var sx = st.ekran[0], sy = st.ekran[1];
        var px = R(lx - (Math.floor(sx * 0.5) - Math.floor(st.W * 0.5)));
        var py = R(ly - (Math.floor(sy * 0.5) - Math.floor(st.H * 0.5)));
        ctx.px = px; ctx.py = py; ctx.btn = btn;
        var mem = hafizaAl("pchit_" + lk(pName(p)), null);
        if (!mem || mem.W !== st.W || mem.H !== st.H) {
            ciz(p, st, { duvar: 1, ust: 1, app: 1, ovl: 1 }, uc, veri);
            mem = hafizaAl("pchit_" + lk(pName(p)), null) || { hit: {} };
            ctx.kat = { duvar: 1, ust: 1, app: 1, ovl: 1 };
        }
```
