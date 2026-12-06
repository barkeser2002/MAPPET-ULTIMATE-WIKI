# codemanbilgisayar.js — cizPostaOku() (satır 2051)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](cizPostaOku-2.md) · [sonraki](cizPostaOku-4.md)

```javascript
        if (satir.indexOf(">") === 0 || satir.indexOf("---") === 0) renk = t.soluk;
        if (satir === "-- ") renk = t.soluk;
        A.t(satir, x + 7, cy + s * 10, renk, 0);
    }
    if (maxS > 0) {
        A.btn(x + w - 20, cy, 16, 14, "posta_okusayfa:-", "", t, { ikon: "move_up", kapali: sayfa <= 0 });
        A.t((sayfa + 1) + "/" + (maxS + 1), x + w - 12, cy + 18, t.soluk, 0.5);
        A.btn(x + w - 20, cy + 30, 16, 14, "posta_okusayfa:+", "", t, { ikon: "move_down", kapali: sayfa >= maxS });
    }
    // arac cubugu
    var araclar = [];
    if (m.kutu === "cop") {
        araclar.push(["posta_geriyukle:" + m.id, "Geri al", "refresh", ""]);
        araclar.push(["posta_kalici:" + m.id, "Kalici sil", "remove", "tehlike"]);
    } else if (m.kutu === "taslak") {
        araclar.push(["posta_taslakac:" + m.id, "Duzenle", "edit", "ana"]);
        araclar.push(["posta_sil:" + m.id, "Sil", "remove", "tehlike"]);
    } else if (m.kutu === "giden") {
        araclar.push(["posta_ilet:" + m.id, "Ilet", "upload", "ana"]);
        araclar.push(["posta_tekrar:" + m.id, "Tekrar yaz", "dupe", ""]);
        araclar.push(["posta_sil:" + m.id, "Sil", "remove", "tehlike"]);
    } else {
        if (!m.sys) araclar.push(["posta_yanit:" + m.id, "Yanitla", "reverse", "ana"]);
        if (!m.sys && aliciSay(m) > 1) araclar.push(["posta_yanithepsi:" + m.id, "Tumune", "bubble", ""]);
        araclar.push(["posta_ilet:" + m.id, "Ilet", "upload", ""]);
        araclar.push(["posta_okunmadi:" + m.id, "Okunmadi", "invisible", ""]);
        araclar.push(["posta_arsiv:" + m.id, m.kutu === "arsiv" ? "Gelen'e" : "Arsiv", "folder", ""]);
        araclar.push(["posta_sil:" + m.id, "Sil", "remove", "tehlike"]);
    }
```
