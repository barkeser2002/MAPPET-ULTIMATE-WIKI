# Rehber: Büyük veriyi saklama

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](buyuk-veri-2.md)

Posta kutusu, dosyalar, çizimler gibi veriler tek bir state değerine sığmayacak kadar büyüyebilir. [`codemanbilgisayar.js`](../../root-scripts/codemanbilgisayar/index.md) uzun metni sabit boyutlu parçalara böler ve parça sayısını ayrı bir anahtarda tutar.

```javascript
var CHUNK = 12000;

function setStr(st, k, v)
{
    var s = String(v || "");
    var eski = st.has(k + "__n") ? Math.floor(st.getNumber(k + "__n")) : 0;

    if (!s)                                            // boş: her şeyi temizle
    {
        if (st.has(k)) st.reset(k);
        if (st.has(k + "__n")) st.reset(k + "__n");

        for (var j = 0; j < eski; j++) st.reset(k + "__" + j);

        return;
    }

    if (s.length <= CHUNK && eski === 0) { st.setString(k, s); return; }      // kısa: tek anahtar

    if (st.has(k)) st.reset(k);

    var n = Math.ceil(s.length / CHUNK);

    for (var i = 0; i < n; i++) st.setString(k + "__" + i, s.substring(i * CHUNK, (i + 1) * CHUNK));

    st.setNumber(k + "__n", n);

    for (var r = n; r < eski; r++) st.reset(k + "__" + r);                    // artan eski parçalar
}

function getStr(st, k)
{
    var n = st.has(k + "__n") ? Math.floor(st.getNumber(k + "__n")) : 0;

    if (n > 0)
    {
        var s = "";

        for (var i = 0; i < n; i++) s += String(st.getString(k + "__" + i));

        return s;
    }

    return st.has(k) ? String(st.getString(k)) : "";
}
```

İki ayrıntı kolay atlanır: veri kısalınca artan eski parçalar silinmeli, yoksa bir sonraki okumada eski içerik yeni içeriğin sonuna eklenir; ve kısa veri tek anahtarda durduğu için eski sürümün kayıtları değiştirilmeden okunabilir.

Bunun üstüne JSON yardımcıları oturur:
