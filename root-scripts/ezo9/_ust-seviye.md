# ezo9.js — üst seviye kod

[← ezo9.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  DOOM İSKELET ÇEKME v4 — GAMEMODE 3 FIRLATMA & AKICI KOL ANİMASYONU
// =====================================================================
//  KULLANIM : Bir oyuncuya (veya canlıya) bakarak main çalıştır.
//  AKIŞ     :
//    1) Hedef OyuncuAdi'e dönüp kitlenir, OyuncuAdi tam önüne TP olur
//    2) OyuncuAdi sağ elini havaya kaldırıp yeşil enerji toplar
//    3) Sağ eli gövdeye sokulur ve sağa çekilip iskelet çıkarılır
//    4) Hedef tutulup SOL ele alınır, sol el SOLA götürülür ve hedef fırlatılır
//    5) Fırlatıldığı an hedef (oyuncuysa) gamemode 3 geçer ve yere (-90°) düşer;
//       SAĞ elle iskelet karşıya fırlatılır ve yok olur
//    6) OyuncuAdi normale döner, hedef süresi bitince eski gamemode'una döner
// =====================================================================
var CONFIG = {
    sahip:             "OyuncuAdi",
    menzil:            35,
    onMesafe:          1.15,
    enerjiSure:        26,        // 1. el havada enerji toplama (tick)
    saplamaSure:       9,         // 2. elini gövdeye sokma (tick)
    cikarmaSure:       16,        // 3. sağa çekip iskeleti çıkarma (tick)
    solTutGoturSure:   14,        // 4a. hedefi sol ele alıp sola götürme (tick)
    solFirlatSure:     8,         // 4b. hedefi sola fırlatma & gamemode 3 (tick)
    iskeletFirlatSure: 15,        // 5. sağ elle iskeleti karşıya fırlatma (tick)
    bayginSure:        90,        // 6. hedefin yerde baygın kalma süresi (tick)
    solFirlatGucu:     2.4,       // hedefi sola fırlatma yatay gücü
    solFirlatYuk:      0.45,      // sola fırlatmada hafif yukarı ivme
```
