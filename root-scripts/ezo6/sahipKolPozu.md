# ezo6.js — sahipKolPozu() (satır 455)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

```javascript
// OyuncuAdi'in kol pozu:
// - Faz 1 (tutma): orta hızda uzanıp tutar (body / head / bacaklar 0 kalır)
// - Faz 2 (fırlatma): biraz daha hızlı savrulup geriye döner
function sahipKolPozu(faz, t, kolTarafi) {
    var P = bosPoz();
    P.tb = 1;

    var uzanma = 0;
    if (faz === "tutma") {
        // Orta hızda kolu kaldırıp tutma pozisyonuna oturma
        uzanma = yumusat(sinirla(t / 0.75, 0, 1));
    } else if (faz === "firlatma") {
        // Tutulu kolu biraz hızlı savurup geriye çekme
        uzanma = 1 - hizliCikis(t);
    }

    if (kolTarafi === "sol") {
        P.lax = lerp(0, 98, uzanma);
        P.lay = lerp(0, -24, uzanma);
        P.laz = lerp(0, 26, uzanma);
    } else {
        P.rax = lerp(0, 98, uzanma);
        P.ray = lerp(0, 24, uzanma);
        P.raz = lerp(0, 26, uzanma);
    }

    return P;
}
```
