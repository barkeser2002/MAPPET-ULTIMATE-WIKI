# codemanbilgisayar.js — menuAksiyon() (satır 3295)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function menuAksiyon(c, p, st, arg, ctx) {
    st.ovl = "";
    var ay = ayarlarAl(p);
    if (arg === "yeni_posta") { appAc(p, st, "posta"); yazAc(st, {}, "yeni"); }
    else if (arg === "yeni_belge" || arg === "yeni_klasor") {
        appAc(p, st, "dosya");
        st.modal = { tur: "dosya_yeni", tur2: arg === "yeni_klasor" ? "klasor" : "txt" };
        modalTurAd(st);
        st.ovl = "modal";
    }
    else if (arg === "cizim") appAc(p, st, "cizim");
    else if (arg === "duvar") { ay.duvar = (ay.duvar + 1) % DUVARLAR.length; ayarYaz(p, ay); kat(ctx, "duvar"); bildir(ctx, st, "Duvar kagidi: " + DUVARLAR[ay.duvar].ad); }
    else if (arg === "tema") { ay.tema = (ay.tema + 1) % TEMALAR.length; ayarYaz(p, ay); kat(ctx, "duvar"); bildir(ctx, st, "Tema: " + TEMALAR[ay.tema].ad); }
    else if (arg === "yenile") kat(ctx, "duvar");
    hepsi(ctx);
}
```
