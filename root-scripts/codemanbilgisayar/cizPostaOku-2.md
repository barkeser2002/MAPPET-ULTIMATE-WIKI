# codemanbilgisayar.js — cizPostaOku() (satır 2051)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](cizPostaOku.md) · [sonraki](cizPostaOku-3.md)

```javascript
        if (etiket) A.btn(x + w - ew - 7, cy + 2, ew, 14, "posta_ekkaydet:" + m.id, etiket, t, { tip: m.ekKaydedildi ? "" : "ana", kapali: !!m.ekKaydedildi });
        A.hov(x + 4, cy, w - 16 - ew, 18, 0x12ffffff);
        A.hit(x + 4, cy, w - 16 - ew, 18, "posta_ekbak:" + m.id);
        cy += 21;
    }
    if (m.kargo) {
        A.yr(x + 4, cy, w - 8, 18, koyu(t.uyari, 0.72));
        A.r(x + 9, cy + 5, 9, 8, t.uyari); A.r(x + 9, cy + 7, 9, 1, 0x66000000); A.r(x + 13, cy + 5, 1, 8, 0x66000000);
        var kd = m.kargo, kEt = "", kAct = "";
        if (m.kutu === "giden") kEt = kd.alindi ? "Teslim edildi" : "Bekliyor";
        else if (kd.iade) kEt = "Iade edildi";
        else if (kd.alindi) kEt = "Teslim alindi";
        var kw2 = 0;
        if (!kEt && m.kutu !== "giden") {
            kw2 = 108;
            A.btn(x + w - 60, cy + 2, 53, 14, "posta_kargoal:" + m.id, "Teslim al", t, { tip: "basari" });
            if (!m.sys) A.btn(x + w - 108, cy + 2, 46, 14, "posta_kargoiade:" + m.id, "Iade", t, {});
            else kw2 = 60;
        }
        A.tk("Kargo: " + kd.ad + " x" + kd.adet, x + 22, cy + 5, w - 34 - kw2 - (kEt ? gen(kEt) + 6 : 0), 0xffffffff, 0);
        if (kEt) A.t(kEt, x + w - 8, cy + 5, kd.alindi ? t.iyi : 0xffffe8b0, 1);
        cy += 21;
    }
    // govde
    var altH = 22;
    var govdeH = y + h - altH - cy - 2;
    var satirlar = sar(m.icerik, w - 14, 0);
    var per = Math.max(1, Math.floor(govdeH / 10));
    var maxS = Math.max(0, Math.ceil(satirlar.length / per) - 1);
    var sayfa = Math.min(st.pokuSayfa || 0, maxS);
    for (var s = 0; s < per; s++) {
        var li = sayfa * per + s;
        if (li >= satirlar.length) break;
        var satir = satirlar[li];
        var renk = t.yazi;
```
