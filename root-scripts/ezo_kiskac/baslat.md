# ezo_kiskac.js — baslat() (satır 634)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](baslat-2.md)

```javascript
function baslat(c, p, h) {
    var w = c.getWorld(), adC = pName(p), s = p.getStates(), token = nowMs();
    s.setNumber("yt_aktif", 1); s.setNumber("yt_tok", token); s.setNumber("yt_hb", token);

    var tp0 = h.getPosition(), pp0 = p.getPosition(), hh = 1.8;
    try { hh = Number(h.getHeight()); } catch (e0) {}
    var dxs = tp0.x - pp0.x, dzs = tp0.z - pp0.z;
    var yukari = Math.atan2((tp0.y + hh * 0.5) - (pp0.y + 1.38), Math.sqrt(dxs * dxs + dzs * dzs)) * 180 / Math.PI;
    var aim = sinirla(90 + yukari, 45, 150);

    p.sendTitleDurations(5, 40, 15);
    p.sendTitle("§a§lYEŞİL KISKAÇ");
    p.sendSubtitle("§2Beden enerjiyle sarılıyor");

    var n = function (k) { return k / T_SON; };
    var kfs = [
        { t: n(6),      o: { rax: 70,  raz: 10, bx: -3, ay: -0.2 } },
        { t: n(11),     o: { rax: 155, raz: 14, bx: -6, hx: -5, lax: 12 } },
        { t: n(T1),     o: { rax: aim, raz: 5,  bx: 7,  by: 10, hx: 5, hy: 6, lax: -18, laz: 8, ay: -0.5, rlx: 8, llx: -6 } },
        { t: n(T2),     o: { rax: aim, raz: 4,  bx: 8,  by: 12, hx: 6, hy: 8, lax: -20, laz: 9, ay: -0.7, rlx: 10, llx: -8 } },
        { t: n(T4),     o: { rax: aim + 4, raz: 3, bx: 10, by: 14, hx: 8, hy: 10, lax: -24, laz: 10, ay: -1.1, rlx: 12, llx: -10 } },
        { t: n(T5 - 1), o: { rax: aim + 7, raz: 2, bx: 12, by: 14, hx: 8, ay: -1.5, rlx: 14, llx: -12 } },
        { t: n(T5 + 2), o: { rax: aim + 26, raz: 12, bx: -16, by: 4, hx: -10, ay: -2.2, lax: 30, laz: 20, rlx: -6, llx: 10 } },
        { t: n(T5 + 9), o: { rax: aim + 6, raz: 8, bx: -4, ay: -0.6, lax: 10 } }
    ];
    poseCal(c, p, kfs, T_SON, function (P, t) {
        var tick = t * T_SON, amp = sinirla((tick - T3) / T_SARMA, 0, 1) * 3;
```
