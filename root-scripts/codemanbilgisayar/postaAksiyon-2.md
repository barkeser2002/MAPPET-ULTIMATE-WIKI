# codemanbilgisayar.js — postaAksiyon() (satır 3365)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](postaAksiyon.md) · [sonraki](postaAksiyon-3.md)

```javascript
    if (tur === "posta_bosalt") { modalAc(st, "posta_bosalt", "", ""); return; }
    if (tur === "posta_yildiz") { if (m) { m.yildiz = !m.yildiz; kutuYaz(ben, kutu); } return; }
    if (tur === "posta_okunmadi") { if (m) { m.okundu = false; kutuYaz(ben, kutu); st.psec = ""; kat(ctx, "ust"); } return; }
    if (tur === "posta_arsiv") {
        if (!m) return;
        m.kutu = m.kutu === "arsiv" ? "gelen" : "arsiv"; kutuYaz(ben, kutu); st.psec = "";
        bildir(ctx, st, m.kutu === "arsiv" ? "Arsive tasindi." : "Gelen kutusuna tasindi.");
        return;
    }
    if (tur === "posta_sil") {
        if (!m) return;
        if (m.kutu === "taslak") { kutu.splice(mailIdx(kutu, m.id), 1); }
        else { m.eskiKutu = m.kutu; m.kutu = "cop"; m.okundu = true; }
        kutuYaz(ben, kutu); st.psec = ""; kat(ctx, "ust");
        bildir(ctx, st, "Cop kutusuna tasindi.");
        return;
    }
    if (tur === "posta_geriyukle") {
        if (!m) return;
        m.kutu = m.eskiKutu && KUTULAR[m.eskiKutu] ? m.eskiKutu : (m.kimL === ben ? "giden" : "gelen");
        delete m.eskiKutu; kutuYaz(ben, kutu); st.psec = "";
        bildir(ctx, st, "Geri alindi.", "iyi");
        return;
    }
    if (tur === "posta_kalici") {
        if (!m) return;
        if (korunmali(m)) { bildir(ctx, st, "Once kargoyu teslim al veya iade et.", "hata"); return; }
        modalAc(st, "posta_kalici", m.id, ""); return;
    }
    if (tur === "posta_yanit" || tur === "posta_yanithepsi") {
        if (!m) return;
        var kime = m.kim;
        if (tur === "posta_yanithepsi") {
            var al = aliciCoz(m.kime), out = [m.kim];
            for (var a = 0; a < al.length; a++) if (lk(al[a]) !== ben && lk(al[a]) !== lk(m.kim)) out.push(al[a]);
            kime = out.join(", ");
```
