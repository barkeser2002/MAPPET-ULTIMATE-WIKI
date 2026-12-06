# codemanbilgisayar.js — ciz() (satır 4153)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function ciz(p, st, kat, uc, veri) {
    var bas = nowMs();
    var l = lk(pName(p));
    var ay = ayarlarAl(p);
    var t = TEMALAR[ay.tema];
    var L = yerlesim(st.W, st.H);
    var mem = hafizaAl("pchit_" + l, null);
    if (!mem || mem.W !== st.W || mem.H !== st.H) { mem = { W: st.W, H: st.H, hit: {}, tb: {} }; kat = { duvar: 1, ust: 1, app: 1, tuval: 1, ovl: 1 }; }
    if (kat.app) kat.tuval = 1;
    var toplam = 0, liste = [];
    var sira = ["duvar", "ust", "app", "tuval", "ovl"];
    for (var i = 0; i < sira.length; i++) {
        var ad = sira[i];
        if (!kat[ad]) continue;
        var c = komp(uc, "g_" + ad);
        if (!c) continue;
        try { c.removeAll(); } catch (e) {}
        var A = new Katman(c);
        A.W = L.W; A.H = L.H;
        try {
            if (ad === "duvar") cizDuvar(A, L.W, L.H, DUVARLAR[ay.duvar]);
            else if (ad === "ust") cizUst(A, p, st, L, t);
            else if (ad === "app") cizUygulama(A, p, st, L, t);
            else if (ad === "tuval") cizTuvalKatman(A, p, st, L, t);
            else if (ad === "ovl") cizOverlay(A, p, st, L, t);
        } catch (err) {
            A.t("Cizim hatasi (" + ad + "): " + err, 8, L.TB + 30 + i * 10, 0xffff5555, 0);
            try { mappet.getLogger().error("[AthenaOS] " + ad + ": " + err); } catch (e3) {}
        }
        mem.hit[ad] = A.hits;
        mem.tb[ad] = A.tbs;
        toplam += A.n;
        liste.push(ad);
    }
    tbUygula(p, st, mem, uc, veri, L);
    st.perf = { ms: nowMs() - bas, n: toplam, k: liste.join(",") };
    hafizaYaz("pchit_" + l, mem);
}
```
