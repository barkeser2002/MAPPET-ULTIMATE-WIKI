# zamantasi.js — panel() (satır 1869)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](panel.md) · [sonraki](panel-3.md)

```javascript
    if (id === "side_main" || id === "hk_main") msg = mainAction(c, s, st);
    else if (id === "hk_rewind") msg = startRewind(c, s, st, false);
    else if (id === "side_sec")
    {
        if (st.page === "akis") msg = doRelease(c, s, st);
        else if (st.page === "geri") msg = startRewind(c, s, st, true);
    }
    else if (id === "rad") { st.rad = clamp(data.getInt("rad"), 2, 12); msg = "Yarıçap: " + Math.min(st.rad, radiusCap(st)) + (st.rad > radiusCap(st) ? " (güç sınırı " + radiusCap(st) + ")" : ""); }
    else if (id === "dur") { st.dur = clamp(data.getInt("dur"), 3, 20); msg = "Süre: " + Math.min(st.dur, durCap(st)) + " sn" + (st.dur > durCap(st) ? " (güç sınırı " + durCap(st) + ")" : ""); }
    else if (id === "rw") { st.rw = clamp(data.getInt("rw"), 1, 15); msg = "Geri sarma: " + Math.min(st.rw, rewindCap(st)) + " sn" + (st.rw > rewindCap(st) ? " (güç sınırı " + rewindCap(st) + ")" : ""); }
    else if (id === "snr") { st.snr = clamp(data.getInt("snr"), 2, 8); msg = "Bölge yarıçapı: " + st.snr; }
    else if (id === "lp") { st.lp = clamp(data.getInt("lp"), 3, 12); msg = "Döngü süresi: " + st.lp + " sn"; }
    else if (id === "lc") { st.lc = clamp(data.getInt("lc"), 1, 10); msg = "Tekrar: " + st.lc; }
    else if (id === "f_freeze") msg = doFreeze(c, s, st);
    else if (id === "f_slow") msg = doSlow(c, s, st);
    else if (id === "f_release") msg = doRelease(c, s, st);
    else if (id === "tg_haste") { st.haste = !!data.getBoolean("tg_haste"); st.trail = []; msg = st.haste ? "Hızlanma açık." : "Hızlanma kapandı."; }
    else if (id === "tg_aura") { st.aura = !!data.getBoolean("tg_aura"); msg = st.aura ? "Agamotto aurası açık." : "Agamotto aurası kapandı."; }
```
