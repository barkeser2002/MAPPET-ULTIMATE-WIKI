# codemanbilgisayar.js — postaAksiyon() (satır 3365)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](postaAksiyon-4.md)

```javascript
        if (!m || !m.kargo || m.kargo.alindi || m.kargo.iade || !m.kargo.nbt) return;
        if (!kargoVer(p, m.kargo)) { bildir(ctx, st, "Esya olusturulamadi.", "hata"); return; }
        m.kargo.alindi = true; m.kargo.nbt = "";
        kutuYaz(ben, kutu);
        kargoTeslimBildir(m, ben);
        bildir(ctx, st, "Kargo teslim alindi: " + m.kargo.ad + " x" + m.kargo.adet, "iyi");
        ses(p, "minecraft:entity.item.pickup", 0.5, 1.0);
        return;
    }
    if (tur === "posta_kargoiade") { if (m && m.kargo && !m.kargo.alindi) modalAc(st, "kargo_iade", m.id, ""); return; }
    // rehber
    if (tur === "rehber_sayfa") { st.rsayfa = sayfaYon(st.rsayfa, arg); return; }
    if (tur === "rehber_yaz") { yazAc(st, { kime: arg + ", " }, "yeni"); return; }
    if (tur === "rehber_fav" || tur === "rehber_engel") {
        var ay = ayarlarAl(p);
        var dizi = tur === "rehber_fav" ? ay.fav : ay.engel;
        var idx = -1;
        for (var e = 0; e < dizi.length; e++) if (dizi[e] === arg) idx = e;
        if (idx >= 0) dizi.splice(idx, 1);
        else if (arg !== ben || tur === "rehber_fav") dizi.push(arg);
        ayarYaz(p, ay);
        if (tur === "rehber_engel") bildir(ctx, st, (idx >= 0 ? "Engel kaldirildi: " : "Engellendi: ") + (rehberAd(arg) || arg));
        if (st.app !== "posta") st.app = st.app;
        return;
    }
}
```
