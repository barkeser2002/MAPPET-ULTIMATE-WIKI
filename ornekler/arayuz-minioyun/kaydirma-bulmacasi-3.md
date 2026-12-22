# Örnek: Kaydırma bulmacası

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](kaydirma-bulmacasi-2.md) · [sonraki](kaydirma-bulmacasi-4.md)

## Kod (devam)

```javascript
// Çözülmüş tahtadan rastgele geçerli hamlelerle karıştırılır: her tahta çözülebilir kalır
function yeniTahta()
{
    var s = { t: [], hamle: 0, bitti: false, sure: 0, bas: Date.now() }, i, onceki = -1;

    for (i = 0; i < N * N; i++) s.t.push((i + 1) % (N * N));

    for (i = 0; i < N * N * 20; i++)
    {
        var bos = s.t.indexOf(0), k = komsular(bos), sec = k[Math.floor(Math.random() * k.length)];

        if (sec === onceki) continue;        // yaptığını hemen geri alma

        s.t[bos] = s.t[sec];
        s.t[sec] = 0;
        onceki = bos;
    }

    return s;
}

function komsular(i)
{
    var x = i % N, y = Math.floor(i / N), s = [];

    if (x > 0) s.push(i - 1);
    if (x < N - 1) s.push(i + 1);
    if (y > 0) s.push(i - N);
    if (y < N - 1) s.push(i + N);

    return s;
}

function ciz(ctx, s)
{
    for (var i = 0; i < N * N; i++)
    {
        var n = s.t[i], yerinde = n === i + 1;

        ctx.get("t_" + i).label(n === 0 ? "" : String(n)).background(n === 0 ? 0x11151c : (yerinde ? 0x2f8f5b : 0x2f4a8f));
    }

    ctx.get("bilgi").label("Hamle: " + s.hamle);
}
```
