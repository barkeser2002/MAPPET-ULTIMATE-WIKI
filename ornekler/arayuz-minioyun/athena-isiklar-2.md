# Örnek: Athena ışıkları söndür

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](athena-isiklar.md) · [sonraki](athena-isiklar-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (!p.hasAthenaUI()) { p.send("§cBu oyun Athena UI 1.6.0 ister."); return; }

    var ui = mappet.createAthenaUI(c, "handler").id("isiklar").title("Işıkları söndür").size(N * 34 + 110, N * 30 + 16), i;

    for (i = 0; i < N * N; i++)
    {
        var x = 10 + (i % N) * 34, y = 8 + Math.floor(i / N) * 30;

        ui.button("h_" + i, "", x, y, 30, 18);
        ui.rect(x, y + 20, 30, 5).id("l_" + i).color("panel");       // lambanın kendisi: rengi değişir
    }

    var sag = N * 34 + 16;

    ui.label("hamle", "Hamle: 0", sag, 12);
    ui.label("rekor", "", sag, 28).color("dim");
    ui.label("durum", "", sag, 44).color("green");
    ui.button("yeni", "Yeni oyun", sag, N * 30 - 34, 84, 18).primary();
    ui.button("kapat", "Kapat", sag, N * 30 - 12, 84, 18);

    if (p.openAthenaUI(ui)) yeniOyun(p);
}

// Basılan hücre ve sağ, sol, üst, alt komşuları
function etkilenen(i)
{
    var x = i % N, y = Math.floor(i / N), s = [i];

    if (x > 0) s.push(i - 1);
    if (x < N - 1) s.push(i + 1);
    if (y > 0) s.push(i - N);
    if (y < N - 1) s.push(i + N);

    return s;
}

function bas(tahta, i)
{
    var e = etkilenen(i);

    for (var k = 0; k < e.length; k++) tahta[e[k]] = 1 - tahta[e[k]];

    return e;
}

function yananSayisi(tahta)
{
    var n = 0;

    for (var i = 0; i < tahta.length; i++) n += tahta[i];

    return n;
}
```
