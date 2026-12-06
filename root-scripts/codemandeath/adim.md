# codemandeath.js — adim() (satır 194)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](adim-2.md)

```javascript
function adim(c, oyuncu, kimlik) {
    ssAl(c);
    var h = AKTIF[oyuncu];
    if (!h || h.kimlik !== kimlik) return;
 
    var srv = sunucu(c), p = null;
    try { p = srv.getPlayer(oyuncu); } catch (e) {}
    if (!p) {
        // Oyuncu cikti: sure durur, giris'te kaldigi yerden devam eder.
        delete AKTIF[oyuncu];
        return;
    }
 
    var simdi = Date.now();
    var fark = Math.min(1000, Math.max(0, simdi - h.son)); // lag / saat atlamasina karsi sinirli
    h.son = simdi;
 
    if (!canliMi(p)) {
        // Olum ekraninda: sure akar ama isinlama yapilmaz.
        h.kalanMs -= fark;
        dongu(c, oyuncu, kimlik);
        return;
    }
 
    if (!h.dogmaKaydedildi) {
        // Dogma noktasi: guvensiz olumlerde donus yeri olarak kullanilir.
        h.dogmaKaydedildi = true;
        var dp = p.getPosition();
        h.dogma = { x: Number(dp.x), y: Number(dp.y), z: Number(dp.z), dim: boyut(p) };
        if (!h.don || h.don.guvensiz) {
            h.don = h.dogma;
            donYaz(p, h.don);
        }
    }
 
    h.kalanMs -= fark;
    var kalanSn = h.kalanMs / 1000;
    if (h.kalanMs <= 0) {
        serbestBirak(p, h);
        return;
    }
 
    // Konum kilidi: sadece kaydiysa isinla
    var pos = p.getPosition();
    var dx = Number(pos.x) - h.hx, dy = Number(pos.y) - h.hy, dz = Number(pos.z) - h.hz;
    if (boyut(p) !== h.hdim || dx * dx + dy * dy + dz * dz > 0.09) {
        isinla(p, h.hx, h.hy, h.hz, h.hdim);
    } else {
        try { p.setMotion(0, 0, 0); p.setFallDistance(0); } catch (eM) {}
    }
 
    // Korluk: sut icilirse geri ver (saniyede bir kontrol)
    if (h.adim % 10 === 0) {
        var pt = korluk();
        try { if (pt && !p.hasPotion(pt)) korlukVer(p, kalanSn); } catch (eK) {}
        titleGonder(p, h.dakika, kalanSn);
    }
```
