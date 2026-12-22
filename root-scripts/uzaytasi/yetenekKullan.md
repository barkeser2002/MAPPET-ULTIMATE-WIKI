# uzaytasi.js — yetenekKullan() (satır 1452)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   YETENEK ÇALIŞTIRICI (yetki + bekleme + enerji)
// =====================================================================
function yetenekKullan(c, p, ab, arg)
{
    if (!yetkiliMi(p)) return { ok: false, mesaj: "Uzay Taşı'nı sadece " + AYAR.yetkililer.join(", ") + " kullanabilir." };

    var y = YETENEKLER[ab];

    if (!y) return { ok: false, mesaj: "Bilinmeyen yetenek." };

    var bk = beklemeKalan(p, ab);

    if (bk > 0) return { ok: false, mesaj: y.ad + " bekleme: " + sureYaz(bk) };

    var en = enerjiOku(p);

    if (en < y.maliyet) return { ok: false, mesaj: "Yetersiz enerji (" + Math.floor(en) + "/" + y.maliyet + ")" };

    var s;

    if (ab === "blink") s = yapBlink(c, p);
    else if (ab === "cek") s = yapCek(c, p);
    else if (ab === "yer") s = yapYer(c, p);
    else if (ab === "portal") s = yapPortal(c, p);
    else if (ab === "kuyu") s = yapKuyu(c, p);
    else if (ab === "kafes") s = yapKafes(c, p);
    else if (ab === "boyut") s = yapBoyut(c, p, arg);
    else if (ab === "konum") s = yapKonum(c, p, arg);
    else s = yapGeri(c, p);

    if (!s.ok) return s;

    if (!s.enerjisiz)
    {
        enerjiHarca(p, y.maliyet);
        beklemeKoy(p, ab, y.bekleme);
    }

    logEkle(p, s.mesaj);

    return s;
}
```
