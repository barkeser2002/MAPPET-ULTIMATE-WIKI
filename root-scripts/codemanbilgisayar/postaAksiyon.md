# codemanbilgisayar.js — postaAksiyon() (satır 3365)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](postaAksiyon-2.md)

```javascript
function postaAksiyon(c, p, st, tur, arg, ctx) {
    var ben = lk(pName(p));
    var kutu = benimKutu(p);
    var m = arg ? mailBul(kutu, arg) : null;
    st.app = "posta";
    kat(ctx, "app");

    if (tur === "posta_yeni") { st.ovl = ""; yazAc(st, {}, "yeni"); return; }
    if (tur === "posta_klasor") { st.pk = arg; st.yaz = null; st.psec = ""; st.psayfa = 0; st.rsayfa = 0; return; }
    if (tur === "posta_rehber") { st.ovl = ""; st.pk = "rehber"; st.yaz = null; kat(ctx, "ust", "ovl"); return; }
    if (tur === "posta_ac") {
        if (!m) return;
        st.ovl = ""; kat(ctx, "ust", "ovl");
        if (m.kutu === "taslak") { yazAc(st, { kime: m.kime, konu: m.konu === "(Konusuz)" ? "" : m.konu, icerik: m.icerik, ekId: m.ekId, taslakId: m.id }, "taslak"); return; }
        if (st.pk !== "yildiz" || !m.yildiz) { if (m.kutu !== st.pk) { st.pk = m.kutu; st.psayfa = 0; } }
        st.yaz = null;
        st.psec = m.id; st.pokuSayfa = 0;
        if (!m.okundu) { m.okundu = true; kutuYaz(ben, kutu); okunduBildir(m, ben); }
        return;
    }
    if (tur === "posta_geri") { st.psec = ""; return; }
    if (tur === "posta_filtre") { st.pfiltre = !st.pfiltre; st.psayfa = 0; return; }
    if (tur === "posta_sayfa") { st.psayfa = sayfaYon(st.psayfa, arg); return; }
    if (tur === "posta_okusayfa") { st.pokuSayfa = sayfaYon(st.pokuSayfa, arg); return; }
    if (tur === "posta_hepsiokundu") {
        var n = 0;
        for (var i = 0; i < kutu.length; i++) if ((kutu[i].kutu === st.pk || st.pk === "yildiz") && !kutu[i].okundu) { kutu[i].okundu = true; if (n++ < 20) okunduBildir(kutu[i], ben); }
        kutuYaz(ben, kutu); kat(ctx, "ust");
        bildir(ctx, st, n ? n + " posta okundu." : "Okunmamis posta yok.", "iyi");
        return;
    }
```
