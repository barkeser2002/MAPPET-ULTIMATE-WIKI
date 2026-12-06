# codemanbilgisayar.js — ayarAksiyon() (satır 3795)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  AYARLAR
// =====================================================================
function ayarAksiyon(c, p, st, tur, arg, ctx) {
    var ay = ayarlarAl(p);
    st.app = "ayar";
    kat(ctx, "app");
    if (tur === "ayar_sekme") {
        st.ak = arg;
        if (arg === "posta") { tbKoy(st, "tb_imza", ay.imza); tbKoy(st, "tb_oto", ay.otoMetin); }
        return;
    }
    if (tur === "ayar_ac") {
        if (typeof ay[arg] === "boolean") ay[arg] = !ay[arg];
        if (arg === "oto" && ay.oto) ay.otoMetin = trim(st.otoT) || ay.otoMetin || "Su an musait degilim, en kisa surede donecegim.";
        if (arg === "oto" && ay.oto && !trim(st.otoT)) tbKoy(st, "tb_oto", ay.otoMetin);
        ayarYaz(p, ay);
        kat(ctx, "ust");
        return;
    }
    if (tur === "ayar_tema") { ay.tema = clamp(Number(arg), 0, TEMALAR.length - 1); ayarYaz(p, ay); kat(ctx, "duvar", "ust", "ovl"); return; }
    if (tur === "ayar_duvar") { ay.duvar = clamp(Number(arg), 0, DUVARLAR.length - 1); ayarYaz(p, ay); kat(ctx, "duvar"); return; }
    if (tur === "ayar_postakaydet") {
        ay.imza = trim(st.imzaT).substring(0, 200);
        ay.otoMetin = trim(st.otoT).substring(0, 400);
        ayarYaz(p, ay);
        bildir(ctx, st, "Posta ayarlari kaydedildi.", "iyi");
        return;
    }
    if (tur === "ayar_sifirla") { modalAc(st, "veri_sifirla", "", ""); kat(ctx, "ovl"); return; }
}
```
