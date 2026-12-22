# ezo4.js — yumrukVePuskurt() (satır 355)

[← ezo4.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](yumrukVePuskurt-2.md)

```javascript
// =====================================================================
//  YUMRUK EFEKTİ + PÜSKÜRTME + 100 HASAR
// =====================================================================
function yumrukVePuskurt(c, p, h) {
    var w = c.getWorld();
    var ad = pName(p);

    var tp = h.getPosition();
    var hh = 1.8;
    try { hh = Number(h.getHeight()); } catch (e0) {}

    // Hedefin baktığı yönün tam 1 blok önü
    var bak = yatayBakYon(h);
    var onX = tp.x + bak.x * CONFIG.onMesafe;
    var onZ = tp.z + bak.z * CONFIG.onMesafe;
    var onY = yuzeyY(w, onX, onZ, tp.y);

    // Hedefe doğru bakan yaw açısı
    var toTargetX = tp.x - onX;
    var toTargetZ = tp.z - onZ;
    var bakYaw = yawHesapla(toTargetX, toTargetZ);

    // Oyuncuyu hedefin 1 blok önüne ışınla
    p.setPosition(onX, onY, onZ);
    p.setMotion(0, 0, 0);
    p.setFallDistance(0);
    try { p.setRotation(bakYaw, 0); } catch (e1) {}

    snd(w, SES.isinlanma, onX, onY + 1.0, onZ, 1.4, 1.15);
    yesil(w, onX, onY + 1.0, onZ, 45, 0.9);
    yesilHalka(w, onX, onY + 0.15, onZ, 1.15, 22, 0.08);

    // Oyuncu yumruk poz animasyonu
    var yumrukKfs = [
        { t: 0.22, o: { bx: -14, by: -18, rax: 105, ray: -25, raz: 15, lax: -25, hx: 8 } },
        { t: 0.55, o: { bx: 18,  by: 24,  rax: 82,  ray: 35,  raz: -10, lax: 22, ay: -0.25 } },
        { t: 0.85, o: { bx: 8,   by: 10,  rax: 45,  ray: 15,  lax: 10 } }
    ];
    oyuncuPozOynat(c, ad, yumrukKfs, CONFIG.yumrukSure);

    var t = 0;
    var vuruldu = false;
    var vurusTick = Math.max(4, Math.floor(CONFIG.yumrukSure * 0.55));
```
