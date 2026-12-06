# codemanbilgisayar.js — dosyaAksiyon() (satır 3603)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](dosyaAksiyon-2.md)

```javascript
function dosyaAksiyon(c, p, st, tur, arg, ctx) {
    var arr = dosyalarAl(p);
    st.app = "dosya";
    kat(ctx, "app");
    if (tur === "dosya_yeni") { st.modal = { tur: "dosya_yeni", tur2: "txt" }; tbKoy(st, "tb_modal", "yeni.txt"); st.ovl = "modal"; kat(ctx, "ovl"); return; }
    if (tur === "dosya_git") {
        st.dk = arg; st.dsayfa = 0; dosyaSec(p, st, null);
        if (st.dara) tbKoy(st, "tb_dara", "");
        return;
    }
    if (tur === "dosya_yukari") { var k = dosyaBul(arr, st.dk); st.dk = k ? str(k.parent) : ""; st.dsayfa = 0; dosyaSec(p, st, null); return; }
    if (tur === "dosya_sayfa") { st.dsayfa = sayfaYon(st.dsayfa, arg); return; }
    if (tur === "dosya_ac") {
        var f = dosyaBul(arr, arg);
        if (!f) return;
        if (f.tur === "folder" && st.dsec === f.id) { st.dk = f.id; st.dsayfa = 0; dosyaSec(p, st, null); if (st.dara) tbKoy(st, "tb_dara", ""); return; }
        if (f.tur === "folder" && !st.dara) { st.dk = f.id; st.dsayfa = 0; dosyaSec(p, st, null); return; }
        dosyaSec(p, st, f);
        return;
    }
    if (tur === "dosya_kapat") { dosyaSec(p, st, null); return; }
    if (tur === "dosya_kaydet") {
        var f2 = dosyaBul(arr, st.dsec);
        if (!f2 || !st.dtaslak) return;
        f2.icerik = st.dtaslak.icerik; f2.ts = nowMs();
        dosyalarYaz(p, arr);
        bildir(ctx, st, "Kaydedildi: " + f2.ad, "iyi");
        return;
    }
    if (tur === "dosya_postala") {
        var f3 = dosyaBul(arr, arg);
        if (!f3) return;
        dosyaSec(p, st, st.dsec ? dosyaBul(arr, st.dsec) : null);
        appAc(p, st, "posta");
        yazAc(st, { konu: f3.ad }, "yeni");
        st.yaz.ekId = f3.tur === "cizim" ? "g:" + f3.galeriId : f3.id;
        kat(ctx, "ust");
        return;
    }
```
