# codemanskilltree.js — agacIsle() (satır 1820)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](agacIsle-2.md)

```javascript
function agacIsle(c) {
    var p = c.getSubject();
    if (!oyuncuMu(p)) return;
    var uc = p.getUIContext();
    if (!uc) return;
    if (uc.isClosed()) {
        if (CFG.hudSahne && onbellekOku(p).hud) { try { p.closeHUD(CFG.hudSahne); } catch (e0) {} }
        ortamSesi(p, false);
        return;
    }

    var last = "", hk = "";
    try { last = String(uc.getLast() || ""); } catch (e1) {}
    try { hk = String(uc.getHotkey() || ""); } catch (e2) {}
    if (hk === "ac") last = "ac";

    var L = duzenOku(p), v = veriOku(p), o = {};
    if (bildirimTemizle(p, false)) BILDIRIM_BEKLIYOR = uc;

    var ck = onbellekOku(p);
    if (last !== "iade" && ck.iade) { ck.iade = 0; onbellekYaz(p, ck); o.iade = false; }

    if (last === "kapat") { p.closeUI(); return; }

    if (last === "tik") {
        var t = tikOku(uc);
        if (!t) { if (o.iade !== undefined) guncelle(uc, p, L, v, o); return; }
        var ekran = t.sw ? { w: t.sw, h: t.sh } : stEkranOku(p);
        if (t.sw) {
            var L2 = duzenHesapla(ekran);
            stYaz(p, ST.ekran, t.sw + "," + t.sh);
            if (L2.W !== L.W || L2.H !== L.H) { ac(c, p, false); return; }
        }
        if (!ekran) return;
        var px = t.x - (Math.floor(ekran.w / 2) - L.W / 2), py = t.y - (Math.floor(ekran.h / 2) - L.H / 2);
        var bul = dugumBul(L, v.sekme, px, py);
        if (bul && bul.id === v.sec && v.sekme === "harita" && BYID[bul.id] && BYID[bul.id].tur !== "root") {
            sekmeyeGec(uc, p, L, v, o, dugumSekmesi(BYID[bul.id]));
            return;
        }
        if (bul && bul.id !== v.sec) {
            v.sec = bul.id;
            stYaz(p, ST.sec, v.sec);
            o.secim = 1; o.detay = 1;
        }
        if (o.secim || o.iade !== undefined) guncelle(uc, p, L, v, o);
        return;
```
