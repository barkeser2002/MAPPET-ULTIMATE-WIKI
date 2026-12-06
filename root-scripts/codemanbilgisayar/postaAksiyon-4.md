# codemanbilgisayar.js — postaAksiyon() (satır 3365)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](postaAksiyon-3.md) · [sonraki](postaAksiyon-5.md)

```javascript
        if (!st.yaz.kargo && !eldekiEsya(p)) { bildir(ctx, st, "Once gondermek istedigin esyayi eline al.", "hata"); return; }
        st.yaz.kargo = !st.yaz.kargo; return;
    }
    if (tur === "posta_onem") { if (st.yaz) st.yaz.onem = !st.yaz.onem; return; }
    if (tur === "posta_gonder") {
        if (!st.yaz) return;
        var y = st.yaz;
        var r = postaGonderEk(c, p, y);
        if (r.hata) {
            if (r.oneri && r.yanlis) {
                var yeni = str(y.kime).replace(new RegExp("(^|[,;\\s])" + r.yanlis.replace(/[^\w]/g, "\\$&") + "(?=$|[,;\\s])"), "$1" + r.oneri);
                if (yeni !== y.kime) { tbKoy(st, "tb_kime", yeni); r.hata += " (duzeltildi, tekrar gonder)"; }
            }
            bildir(ctx, st, r.hata, "hata");
            sesZorla(p, "minecraft:block.note.bass", 0.4, 0.8);
            return;
        }
        st.yaz = null; st.pk = "giden"; st.psec = ""; st.psayfa = 0;
        bildir(ctx, st, (r.n > 1 ? r.n + " kisiye gonderildi." : "Gonderildi.") + (r.uyari ? " (" + r.uyari + ")" : ""), "iyi");
        ses(p, "minecraft:entity.experience_orb.pickup", 0.4, 1.4);
        kat(ctx, "ust");
        return;
    }
    if (tur === "posta_ekkaydet") {
        if (!m || !m.ek || m.ekKaydedildi) return;
        var sonuc = ekKaydet(p, m.ek);
        if (sonuc.hata) { bildir(ctx, st, sonuc.hata, "hata"); return; }
        m.ekKaydedildi = true; kutuYaz(ben, kutu);
        if (st.ovl === "ekbak") st.ovl = "";
        bildir(ctx, st, sonuc.mesaj, "iyi");
        return;
    }
    if (tur === "posta_ekbak") { if (m && m.ek) { st.ekbak = m.id; st.ekbakSayfa = 0; st.ovl = "ekbak"; kat(ctx, "ovl"); } return; }
    if (tur === "posta_kargoal") {
```
