# codemanbilgisayar.js — postaAksiyon() (satır 3365)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](postaAksiyon-2.md) · [sonraki](postaAksiyon-4.md)

```javascript
        }
        yazAc(st, { kime: kime, konu: onEk("Re: ", m.konu), icerik: alinti(m) }, "yanit");
        return;
    }
    if (tur === "posta_ilet") {
        if (!m) return;
        yazAc(st, { kime: "", konu: onEk("Ilt: ", m.konu), icerik: "\n\n--- Iletilen posta ---\nKimden: " + m.kim + "\nKime: " + m.kime + "\nTarih: " + tsTarih(m.ts) + "\n\n" + m.icerik, ekObj: m.ek || null }, "ilet");
        return;
    }
    if (tur === "posta_tekrar") { if (m) yazAc(st, { kime: m.kime, konu: m.konu, icerik: m.icerik, ekObj: m.ek || null }, "yeni"); return; }
    if (tur === "posta_taslakac") { if (m) yazAc(st, { kime: m.kime, konu: m.konu, icerik: m.icerik, ekId: m.ekId, taslakId: m.id }, "taslak"); return; }
    if (tur === "posta_vazgec") { st.yaz = null; st.tbs = {}; return; }
    if (tur === "posta_taslak") {
        if (!st.yaz) return;
        taslakKaydet(p, st); st.yaz = null; st.pk = "taslak"; st.psayfa = 0;
        bildir(ctx, st, "Taslak kaydedildi.", "iyi");
        return;
    }
    if (tur === "posta_oneri") {
        if (!st.yaz) return;
        var par = str(st.yaz.kime).split(/[,;]/);
        par[par.length - 1] = arg;
        var temiz = [];
        for (var q = 0; q < par.length; q++) if (trim(par[q])) temiz.push(trim(par[q]));
        tbKoy(st, "tb_kime", temiz.join(", ") + ", ");
        st.sonOneri = "";
        return;
    }
    if (tur === "posta_ekkaldir") { if (st.yaz) { st.yaz.ekId = ""; st.yaz.ekObj = null; } return; }
    if (tur === "posta_eksec") { if (st.yaz) { st.yaz.ekId = arg; st.yaz.ekObj = null; } st.ovl = ""; kat(ctx, "ovl"); return; }
    if (tur === "ek_sayfa") { st.eksayfa = sayfaYon(st.eksayfa, arg); kat(ctx, "ovl"); return; }
    if (tur === "posta_kargo") {
        if (!st.yaz) return;
```
