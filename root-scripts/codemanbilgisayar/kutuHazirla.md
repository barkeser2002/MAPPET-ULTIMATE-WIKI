# codemanbilgisayar.js — kutuHazirla() (satır 876)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function kutuHazirla(p) {
    var l = lk(pName(p));
    if (getStr("pc_mail_" + l)) {
        // eski surumden kalan karsilama postasi guncel adla yenilenir
        var kutu = kutuAl(l), i = mailIdx(kutu, "mail_hosgeldin");
        if (i >= 0 && kutu[i].kimL !== "athenaos") {
            var y = hosgeldinPostasi(p), e = kutu[i];
            y.ts = e.ts; y.okundu = e.okundu; y.kutu = e.kutu; y.yildiz = e.yildiz;
            kutu[i] = y;
            kutuYaz(l, kutu);
        }
        return;
    }
    kutuYaz(l, [hosgeldinPostasi(p)]);
}
```
