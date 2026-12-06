# codemanskilltree.js — guncelle() (satır 1746)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sadece istenen katmanlari yeniden cizip gonderir (UI yeniden acilmaz).
function guncelle(uc, p, L, v, o) {
    function yeniden(id, fn) {
        var g = uc.get(id);
        if (!g) return;
        g.removeAll();
        fn(g);
    }
    if (o.ust) yeniden("ust", function (g) { cizUst(g, L, v, p); });
    if (o.agac) yeniden("agac", function (g) { cizAgac(g, L, v); });
    if (o.secim) yeniden("secim", function (g) { cizSecim(g, L, v); });
    if (o.detay) {
        yeniden("detay", function (g) { cizDetay(g, L, v); });
        acButonuAyarla(uc.get("ac"), v);
        if (CFG.dokular && CFG.acNabiz) acNabizAyarla(uc.get("acNabiz"), v);
    }
    if (o.ust && L.kar) yeniden("aura", function (g) { cizAura(g, L, v); });
    // Sekme degisince eski bildirim + dugum parlamasi eski yerde kalmasin
    if (o.eskiSekme && BILDIRIM_BEKLIYOR !== uc) {
        var gb = uc.get("bildirim");
        if (gb) gb.removeAll();
        var ckb = onbellekOku(p);
        if (ckb.bz) { ckb.bz = 0; onbellekYaz(p, ckb); }
    }
    if (CFG.dokular && (o.eskiSekme || o.iade !== undefined || o.sekme)) {
        yeniden("sekme", function (g) { cizSekmeler(g, L, v, !!o.iade); });
    } else if (o.eskiSekme) {
        var e = uc.get("t_" + o.eskiSekme), y = uc.get("t_" + v.sekme);
        if (e) { e.background(sekmeArka(o.eskiSekme, false)); e.color(sekmeYazi(o.eskiSekme, false)); }
        if (y) { y.background(sekmeArka(v.sekme, true)); y.color(sekmeYazi(v.sekme, true)); }
    }
    if (o.iade !== undefined && !CFG.dokular) {
        var bi = uc.get("iade");
        if (bi) {
            bi.label(o.iade ? "EMIN MISIN?" : "IADE");
            bi.background(rgb(o.iade ? TEMA.kanKoyu : TEMA.sekme));
            bi.color(rgb(o.iade ? TEMA.beyaz : TEMA.soluk));
        }
    }
    BILDIRIM_BEKLIYOR = null;
    uc.sendToPlayer();
}
```
