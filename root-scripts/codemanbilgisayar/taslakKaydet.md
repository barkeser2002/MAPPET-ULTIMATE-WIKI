# codemanbilgisayar.js — taslakKaydet() (satır 3350)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function taslakKaydet(p, st) {
    var y = st.yaz;
    var kutu = benimKutu(p);
    var m = y.taslakId ? mailBul(kutu, y.taslakId) : null;
    if (!m) {
        yerAc(kutu);
        m = { id: uid("m"), kutu: "taslak", okundu: true, yildiz: false, kim: pName(p), kimL: lk(pName(p)) };
        kutu.unshift(m);
        y.taslakId = m.id;
    }
    m.kime = trim(y.kime); m.konu = trim(y.konu) || "(Konusuz)"; m.icerik = str(y.icerik).substring(0, CONFIG.maxGovde);
    m.ts = nowMs(); m.ekId = y.ekId || "";
    kutuYaz(pName(p), kutu);
}
```
