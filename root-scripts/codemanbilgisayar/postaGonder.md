# codemanbilgisayar.js — postaGonder() (satır 1016)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](postaGonder-2.md)

```javascript
// t = { kime, konu, icerik, ekId, kargo(bool), taslakId, onem }
function postaGonder(c, p, t) {
    var ayar = ayarlarAl(p);
    var benAd = pName(p), ben = lk(benAd);
    var alicilar = aliciCoz(t.kime);
    var konu = trim(t.konu).substring(0, 60);
    var icerik = str(t.icerik).replace(/\r/g, "");
    if (!alicilar.length) return { hata: "Alici yaz (birden fazlaysa virgulle ayir)." };
    if (alicilar.length > CONFIG.maxAlici) return { hata: "En fazla " + CONFIG.maxAlici + " alici." };
    if (!trim(icerik) && !t.ekId && !t.kargo) return { hata: "Mesaj bos olamaz." };
    if (icerik.length > CONFIG.maxGovde) return { hata: "Mesaj cok uzun (" + icerik.length + "/" + CONFIG.maxGovde + ")." };
    if (t.kargo && !CONFIG.kargo) return { hata: "Kargo bu sunucuda kapali." };
    if (t.kargo && alicilar.length !== 1) return { hata: "Kargo sadece tek aliciya gonderilebilir." };

    var hedefler = [];
    for (var i = 0; i < alicilar.length; i++) {
        var gad = rehberAd(alicilar[i]);
        if (!gad) {
            var on = isimOner(alicilar[i]);
            return { hata: "'" + alicilar[i] + "' bulunamadi." + (on ? " " + on + " mi?" : ""), oneri: on, yanlis: alicilar[i] };
        }
        hedefler.push(gad);
    }
    var ek = null;
    if (t.ekId) {
        ek = ekOlustur(p, t.ekId);
        if (!ek) return { hata: "Ek dosyasi bulunamadi." };
    }
    if (t.kargo && !eldekiEsya(p)) return { hata: "Kargo icin elinde bir esya tut." };
    var hiz = hizSiniri(p);
    if (hiz) return { hata: hiz };

    var kargo = null;
    if (t.kargo) {
        kargo = kargoAl(p);
        if (!kargo) return { hata: "Esya alinamadi." };
    }

    if (ayar.imza && trim(ayar.imza)) icerik += "\n\n-- \n" + trim(ayar.imza);
    var n = nowMs();
    var gidenId = uid("m");
```
