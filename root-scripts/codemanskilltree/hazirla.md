# codemanskilltree.js — hazirla() (satır 434)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function hazirla(c, p) {
    var st = p.getStates(), ss = sunucuStates(c), u = uuidAl(p);
    var epoch = sNum(ss, SS_EPOCH, 0);

    // States bos (yeni oyuncu ya da Mohist'te boyut degisince klonlanip silinmis):
    // once UUID yedeginden geri yukle. Eski v2 isim yedegi buna engel olmasin.
    if (!st.has(ST.acik)) {
        var y0 = yedekOku(ss, u);
        if (y0 && Number(y0.e || 0) >= epoch) {
            yedektenYaz(st, y0, epoch);
            if (sNum(st, ST.surum, 0) !== 3) st.setNumber(ST.surum, 3);
        }
    }

    if (sNum(st, ST.surum, 0) !== 3) {
        eskiSurumGecis(c, p, st, ss);
        st.setNumber(ST.surum, 3);
    }

    if (sNum(st, ST.epoch, 0) < epoch) {
        if (st.has(ST.acik)) sifirlaVeri(c, p, 0);
        st.setNumber(ST.epoch, epoch);
    }

    // Onarim: states bos/varsayilan (kok, 0 puan) ama yedekte daha fazlasi var -> veri kaybi, geri yukle.
    // (Sifirlama, IADE ve satin alma yedegi de yazar; bu durum sadece kayipta olusur.)
    if (st.has(ST.acik) && sNum(st, ST.puan, 0) <= 0 && listeCoz(sStr(st, ST.acik, '["kok"]')).length <= 1) {
        var y1 = yedekOku(ss, u);
        if (y1 && Number(y1.e || 0) >= epoch && (Number(y1.p) > 0 || listeCoz(JSON.stringify(y1.a || [])).length > 1))
            yedektenYaz(st, y1, epoch);
    }

    if (!st.has(ST.acik)) {
        st.setString(ST.acik, '["kok"]');
        if (!st.has(ST.puan)) st.setNumber(ST.puan, CFG.baslangicPuan);
        // Var olan bir yedegin ustune bos veri yazma (veri kaybini onler)
        if (!yedekOku(ss, u)) yedekYaz(c, p, veriOku(p));
    }
}
```
