# Örnek: Envanter yedeği

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](envanter-yedegi.md) · [sonraki](envanter-yedegi-3.md)

## Kod (devam)

```javascript
// Yedeği siler, kalan listeyi kaydedip döndürür
function sil(p, l, k)
{
    var kalan = l.filter(function (q) { return q !== k; });

    p.getStates().resetMasked(anahtar(k) + "*");
    p.getStates().setString(KAYIT, JSON.stringify(kalan));

    return kalan;
}

function esyalariOku(p, k)
{
    var st = p.getStates(), yazi = "";

    for (var b = 0; st.has(anahtar(k) + b); b++) yazi += String(st.getString(anahtar(k) + b));

    try { return JSON.parse(yazi); }
    catch (e) { return null; }
}

function yedekle(p, sebep)
{
    var inv = p.getInventory(), esyalar = [];

    for (var i = 0; i < inv.size(); i++)
    {
        var e = inv.getStack(i);

        if (!e.isEmpty()) esyalar.push([i, String(e.serialize().stringify())]);
    }

    if (!esyalar.length) return;                           // boş envanteri saklama

    var st = p.getStates(), l = oku(p), son = l[l.length - 1], yazi = JSON.stringify(esyalar);
    var k = { an: Math.max(Date.now(), son ? son.an + 1 : 0), sebep: sebep, yuva: esyalar.length };

    for (var b = 0; b * PARCA < yazi.length; b++) st.setString(anahtar(k) + b, yazi.slice(b * PARCA, (b + 1) * PARCA));

    l.push(k);
    st.setString(KAYIT, JSON.stringify(l));

    var ayni = l.filter(function (q) { return q.sebep === sebep; });

    if (ayni.length > EN_COK[sebep]) sil(p, l, ayni[0]);
}

function olum(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) yedekle(p, "ölüm");             // eşyalar bu olaydan sonra yere düşer
}

// Frequency 6000 = beş dakikada bir
function aralik(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++) yedekle(hepsi.get(i), "düzenli");
}
```
