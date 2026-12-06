# dovus.js — dovusBaslat() (satır 976)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](dovusBaslat.md) · [sonraki](dovusBaslat-3.md)

```javascript
    c.scheduleScript(1, function dongu(ctx) {
        try {
            var pe2 = oyuncuAl(ctx, S.E.ad), pt2 = oyuncuAl(ctx, S.T.ad);
            if (!pe2 || !pt2) { dovusBitir(ctx, S, "§c[Dövüş] Bir oyuncu bağlantısı koptu, dövüş iptal."); return; }
            if (gn(pe2.getStates(), "dv_tok") !== S.tok || gn(pt2.getStates(), "dv_tok") !== S.tok) { dovusBitir(ctx, S, "§e[Dövüş] İptal edildi."); return; }
            S.E.p = pe2; S.T.p = pt2;
            S.w = ctx.getWorld ? (ctx.getWorld() || S.w) : S.w;

            var t0 = S.t, bitis = TE + S.faint + 44;
            var eSerbest = t0 > TE;

            // Konumları hesapla
            var fr = {}, ids = ["E", "T"], k;
            for (k = 0; k < 2; k++) {
                var F = S[ids[k]];
                if (ids[k] === "E" && eSerbest) continue;
                var r = kareHesapla(F.K, t0), a = r.a * (r.a >= 0 ? S.kF : S.kB);
                var x = S.O.x + S.u.x * a + S.s.x * r.b, z = S.O.z + S.u.z * a + S.s.z * r.b;
                var gy = zeminBul(S.w, x, S.y0, z);
                fr[ids[k]] = { x: x, y: gy + r.h, z: z, r: r };
            }
            // Bakış yönleri
            var ep = fr.E ? fr.E : null, tp2 = fr.T;
            if (ep) {
                var dxe = tp2.x - ep.x, dze = tp2.z - ep.z;
                ep.yaw = Math.atan2(-dxe, dze) * 180 / Math.PI + ep.r.dy;
                tp2.yaw = Math.atan2(dxe, -dze) * 180 / Math.PI + tp2.r.dy;
            } else {
                tp2.yaw = Math.atan2(S.u.x, -S.u.z) * 180 / Math.PI + tp2.r.dy;
            }
```
