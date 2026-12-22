# Örnek: Athena ışıkları söndür

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](athena-isiklar-2.md) · [sonraki](athena-isiklar-4.md)

## Kod (devam)

```javascript
function yeniOyun(p)
{
    var tahta = [], i;

    for (i = 0; i < N * N; i++) tahta.push(0);

    // Sönük tahtadan rastgele basarak kurulur: bu yüzden her bulmaca çözülebilir
    while (yananSayisi(tahta) < 4) for (i = 0; i < KARISIM; i++) bas(tahta, Math.floor(Math.random() * N * N));

    var ui = p.getAthenaUI(), rekor = p.getStates().getNumber("isiklar_rekor");

    for (i = 0; i < N * N; i++) lamba(ui, tahta, i);

    ui.text("hamle", "Hamle: 0");
    ui.text("rekor", rekor > 0 ? "Rekor: " + rekor : "Rekor: -");
    ui.text("durum", "");
    yaz(String(p.getName()), { tahta: tahta, hamle: 0, bitti: false });
}

function lamba(ui, tahta, i) { ui.color("l_" + i, tahta[i] === 1 ? "amber" : "panel"); }
```
