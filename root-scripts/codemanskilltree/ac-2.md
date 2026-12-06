# codemanskilltree.js — ac() (satır 1636)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ac.md) · [sonraki](ac-3.md)

```javascript
    // tam ekran dokunma katmani: dugum secimi + ekran boyutu olcumu
    ui.click().id("tik").rx(0).ry(0).rw(1).rh(1);

    // karakter onizlemesi (fareyle surukleyerek dondurulebilir)
    if (L.kar) {
        var km = karakterMorph(p);
        if (km) {
            try {
                var mk = ui.morph(km).id("karakter"), kk = CFG.karakterKamera;
                konum(mk, L.kar.x + 2, L.kar.y, L.kar.w - 4, L.kar.h - 10);
                mk.position(kk[0], kk[1], kk[2]).rotation(kk[3], kk[4]).distance(kk[5]).fov(40);
            } catch (em) {}
        }
    }
    // nabiz atan AC yazisi (gorunmez AC butonunun altinda; tiklamayi buton alir)
    if (dok && CFG.acNabiz) {
        var B = L.acBtn, lb = ui.label("").id("acNabiz");
        konum(lb, B.x + 14, B.y + 3, B.w - 28, B.h - 6);
        try {
            lb.labelAnchor(0.5, 0.5);
            lb.color(rgb(TEMA.altin2), true);
            lb.animate("pulse", 760, 0, true);
        } catch (ea) {}
        acNabizAyarla(lb, v);
    }

    // Dokulu modda butonlar gorunmez: gorunum "sekme"/"detay" katmanlarinda cizilir.
    for (var s = 0; s < SEKMELER.length; s++) {
        var k = SEKMELER[s];
        var b = ui.button(dok ? "" : sekmeEtiket(k)).id("t_" + k);
        konum(b, L.lx, sekmeY(L, s), L.LW, L.sekH);
        if (dok) b.noBackground();
        else {
            b.background(sekmeArka(k, k === v.sekme));
            b.color(sekmeYazi(k, k === v.sekme));
            b.hover("pulse");
        }
    }
    if (CFG.iadeAcik) {
        var bi = ui.button(dok ? "" : "IADE").id("iade");
        konum(bi, L.lx, L.ly + L.lh - L.iadeH, L.LW, L.iadeH);
        if (dok) bi.noBackground();
        else {
            bi.background(rgb(TEMA.sekme));
            bi.color(rgb(TEMA.soluk));
            bi.click("pulse");
```
