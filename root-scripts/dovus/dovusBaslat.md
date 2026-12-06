# dovus.js — dovusBaslat() (satır 976)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](dovusBaslat-2.md)

```javascript
function dovusBaslat(c, p, t, w) {
    var pe = pos(p), tp = pos(t);
    var dx = tp.x - pe.x, dz = tp.z - pe.z, L = Math.sqrt(dx * dx + dz * dz);
    var u;
    if (L < 0.3) { var lk = p.getLook(); var ll = Math.sqrt(N(lk.x) * N(lk.x) + N(lk.z) * N(lk.z)) || 1; u = { x: N(lk.x) / ll, z: N(lk.z) / ll }; }
    else u = { x: dx / L, z: dz / L };
    var O = { x: (pe.x + tp.x) / 2, y: pe.y, z: (pe.z + tp.z) / 2 };
    var alan = alanOlc(w, O, u, Math.floor(pe.y));
    if (alan.kF < CONFIG.gerekliAlan || alan.kB < CONFIG.gerekliAlan) {
        try { p.send("§c[Dövüş] Burada yeterli boş alan yok. Daha açık bir yerde dene."); } catch (e) {}
        return;
    }
    var faint = Math.max(40, CONFIG.bayilmaTick);
    var bE = morphMetni(p), bT = morphMetni(t);
    var token = Math.floor(Math.random() * 900000) + 100000;

    var S = {
        w: w, O: O, u: u, s: { x: -u.z, z: u.x }, y0: pe.y, kF: alan.kF, kB: alan.kB, t: 0, shake: { bit: 0, amp: 0 }, tok: token, faint: faint,
        E: { p: p, ad: pName(p), base: bE, baz: bE ? tabanHazirla(bE) : null, K: KEY_E(faint), pos: pos(p), fwd: { x: u.x, z: u.z }, yatik: false },
        T: { p: t, ad: pName(t), base: bT, baz: bT ? tabanHazirla(bT) : null, K: KEY_T(faint), pos: pos(t), fwd: { x: -u.x, z: -u.z }, yatik: false }
    };
    S.E.pos.y = pe.y; S.T.pos.y = pe.y;
    var fl = [S.E, S.T], i;
    for (i = 0; i < 2; i++) {
        var st = fl[i].p.getStates();
        st.setNumber("dv_aktif", 1); st.setNumber("dv_tok", token);
        iksir(fl[i].p, "resistance", TE + faint + 140, 4);
    }
    try { p.send("§a[Dövüş] §fBaşlıyor: §e" + S.E.ad + " §7vs §c" + S.T.ad); } catch (e0) {}
```
