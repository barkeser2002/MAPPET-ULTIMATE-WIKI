# codemanbilgisayar.js — postaGonder() (satır 1016)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](postaGonder.md)

```javascript
    var kimeStr = hedefler.join(", ");
    var ulasan = [], hatalar = [];

    for (var h = 0; h < hedefler.length; h++) {
        var had = hedefler[h], hl = lk(had);
        var hAyar = (hl === ben) ? ayar : (yukle("pc_ayar_" + hl, null) || {});
        if (diziMi(hAyar.engel) && engelliMi(hAyar, ben)) { hatalar.push(had + " seni engellemis"); continue; }
        var kutu = kutuAl(hl);
        if (!yerAc(kutu)) { hatalar.push(had + " kutusu dolu"); continue; }
        var m = { id: uid("m"), kim: benAd, kimL: ben, kime: kimeStr, konu: konu || "(Konusuz)", icerik: icerik, ts: n,
                  okundu: false, kutu: "gelen", yildiz: false, ref: gidenId };
        if (t.onem) m.onem = true;
        if (ek) m.ek = ek;
        if (kargo) m.kargo = kargo;
        kutu.unshift(m);
        kutuYaz(hl, kutu);
        ulasan.push(had);
        if (hl !== ben) {
            postaBildir(c, had, benAd, m.konu, !!kargo);
            otoYanit(c, hl, had, hAyar, benAd, m.konu);
        }
    }

    if (!ulasan.length) {
        if (kargo) kargoVer(p, kargo);
        return { hata: hatalar.join(", ") || "Gonderilemedi." };
    }

    var benim = benimKutu(p);
    if (t.taslakId) { var ti = mailIdx(benim, t.taslakId); if (ti >= 0) benim.splice(ti, 1); }
    yerAc(benim);
    var g = { id: gidenId, kim: benAd, kimL: ben, kime: ulasan.join(", "), konu: konu || "(Konusuz)", icerik: icerik, ts: n,
              okundu: true, kutu: "giden", yildiz: false, alindi: {} };
    if (t.onem) g.onem = true;
    if (ek) g.ek = ek;
    if (kargo) g.kargo = { ad: kargo.ad, adet: kargo.adet, alindi: false, giden: true };
    benim.unshift(g);
    kutuYaz(ben, benim);
    return { ok: true, n: ulasan.length, uyari: hatalar.length ? hatalar.join(", ") : "" };
}
```
