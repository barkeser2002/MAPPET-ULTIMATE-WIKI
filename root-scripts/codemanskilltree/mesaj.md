# codemanskilltree.js — mesaj() (satır 270)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function mesaj(p, s, o) {
    if (!oyuncuMu(p)) return;
    o = o || {};
    var uc = acikArayuz(p);
    if (uc) {
        var g = uc.get("bildirim"), L = duzenOku(p), v = veriOku(p);
        g.removeAll();
        cizBildirim(g, L, v, { m: String(s), t: o.t || "bilgi", b: o.b || "", n: o.n || "" });
        var ck = onbellekOku(p);
        ck.bz = simdi() + 3500;
        onbellekYaz(p, ck);
        if (ISLEYICI) BILDIRIM_BEKLIYOR = uc;
        else { try { uc.sendToPlayer(); } catch (e0) {} }
        return;
    }
    var tr = BILDIRIM[o.t] || BILDIRIM.bilgi;
    var renkKod = o.t === "hata" ? "\u00a7c" : (o.t === "ok" || o.t === "puan" ? "\u00a76" : "\u00a77");
    try { p.sendActionBar("\u00a74\u2620 " + renkKod + s); }
    catch (e1) { try { p.send("\u00a74\u2620 [KANLI AYIN] \u00a7c" + s); } catch (e2) {} }
}
```
