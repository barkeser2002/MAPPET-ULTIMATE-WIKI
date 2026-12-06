# test.js — pcHandlerIc() (satır 4177)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](pcHandlerIc-2.md)

```javascript
function pcHandlerIc(c) {
    var p = null;
    try { p = c.getSubject(); } catch (e0) { return; }
    if (!p) return;

    sunucuHazirla(c);
    try { ONLINE_SAYI = onlineSayisi(c); } catch (e1) {}

    var uc = null;
    try { uc = p.getUIContext(); } catch (e2) { return; }
    if (!uc) return;
    try { if (uc.isClosed()) return; } catch (e2b) {}

    var st = durumOku(p);
    metinleriOku(p, uc, st);
    st = durumOku(p);

    var last = "";
    try { last = String(uc.getLast()); } catch (e3) { last = ""; }

    if (last === "click") {
        var mx = -1, my = -1, btn = 0;
        try {
            var list = uc.getData().getList("click");
            mx = Math.floor(list.getFloat(0));
            my = Math.floor(list.getFloat(1));
            btn = Math.floor(list.getFloat(4));
        } catch (e4) {
            mx = -1;
            my = -1;
            btn = 0;
        }
        if (mx < 0 || my < 0) return;

        if (btn === 1) {
            if (!st.overlay && st.app === "paint") {
                var Gp = makeG(null, mx, my);
                cizPC(Gp, p, st, mx, my);
                if (Gp.act === "paint_px") {
                    aksiyon(c, p, "paint_px", st, mx, my, 1);
                    return;
                }
            }

            if (st.overlay) {
                overlayKapat(p);
                yenidenAc(c, p);
            } else {
                ss(p, "pc_ctx", 1);
                ss(p, "pc_ctx_x", mx);
                ss(p, "pc_ctx_y", my);
                ss(p, "pc_start", 0);
                ss(p, "pc_bildirim", 0);
                yenidenAc(c, p);
            }
            return;
        }

        var G = makeG(null, mx, my);
        cizPC(G, p, st, mx, my);
        if (G.act) aksiyon(c, p, G.act, st, mx, my, btn);
        return;
    }
```
