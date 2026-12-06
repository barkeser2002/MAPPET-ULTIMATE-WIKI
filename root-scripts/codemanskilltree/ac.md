# codemanskilltree.js — ac() (satır 1636)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](ac-2.md)

```javascript
function ac(c, p, ilk) {
    var v = veriOku(p), L = duzenOku(p), dok = !!CFG.dokular;
    // HUD sahnesi: ilk acilista kurulur; bulunamazsa (dosya yok) panel kendi arka planini cizer.
    var ck = onbellekOku(p);
    if (ilk) {
        ck.hud = 0;
        if (CFG.hudSahne) { try { ck.hud = p.setupHUD(CFG.hudSahne) === false ? 0 : 1; } catch (eh) { ck.hud = 0; } }
        onbellekYaz(p, ck);
    }
    L.hud = !!ck.hud;
    var ui = mappet.createUI(c, "agacHandler");
    if (!L.hud) ui.background();
    if (ilk && CFG.gecis) { try { ui.transition(CFG.gecis, 260); } catch (e0) {} }
    if (ilk && L.hud) atmosfer(p, v.sekme);

    function konum(comp, x, y, w, h) {
        comp.rx(0.5, R(x - L.W / 2)).ry(0.5, R(y - L.H / 2)).wh(R(w), R(h));
        return comp;
    }
    // Ekranin altini (hotbar, can, xp, chat'in alt satirlari) kapatan perde.
    // Oyun ici HUD menunun altinda cizilir; opak bir UI katmani onu gizler.
    if (CFG.hotbarGizle) {
        var pd1 = ui.graphics().id("perde1");
        pd1.rx(0).ry(1, -76).rw(1).h(34);
        pd1.gradient(0, 0, 4096, 34, 0x00030102, 0xf8030102);
        var pd2 = ui.graphics().id("perde2");
        pd2.rx(0).ry(1, -42).rw(1).h(42);
        pd2.rect(0, 0, 4096, 42, 0xff030102);
    }
    var katman = ["arka", "ust", "sekme", "aura", "agac", "secim", "detay", "bildirim"];
    var g = {};
    for (var i = 0; i < katman.length; i++) {
        g[katman[i]] = ui.graphics().id(katman[i]);
        konum(g[katman[i]], 0, 0, L.W, L.H);
    }
    cizArka(g.arka, L);
    cizUst(g.ust, L, v, p);
    if (dok) cizSekmeler(g.sekme, L, v, false);
    cizAura(g.aura, L, v);
    cizAgac(g.agac, L, v);
    cizSecim(g.secim, L, v);
    cizDetay(g.detay, L, v);
    ck.bz = 0;
    onbellekYaz(p, ck);
```
