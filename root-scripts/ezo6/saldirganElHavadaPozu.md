# ezo6.js — saldirganElHavadaPozu() (satır 482)

[← ezo6.js](index.md) · [← Master](../../wiki.md)

```javascript
// Saldırganın vurduğu eli havada tutma / fırlatma anında geriye çekilme pozu
function saldirganElHavadaPozu(faz, t, kolTarafi) {
    var P = bosPoz();
    P.tb = 1;

    var elHavada = 0;
    if (faz === "tutma") {
        // Yumruk attığı kolu havada/ileri uzanmış halde tutar
        elHavada = yumusat(sinirla(t / 0.45, 0, 1));
    } else if (faz === "firlatma") {
        elHavada = 1 - hizliCikis(t);
    }

    if (kolTarafi === "sol") {
        P.lax = lerp(0, 118, elHavada);
        P.laz = lerp(0, 24, elHavada);
    } else {
        P.rax = lerp(0, 118, elHavada);
        P.raz = lerp(0, 24, elHavada);
    }

    return P;
}
```
