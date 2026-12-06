# Kopya kâğıdı: State

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](state.md)

```javascript
function oku(st, anahtar, varsayilan)
{
    var ham = st.getString(anahtar);

    if (!ham) return varsayilan;

    try { return JSON.parse(ham); }
    catch (err) { return varsayilan; }
}

function yaz(st, anahtar, deger)
{
    st.setString(anahtar, JSON.stringify(deger));
}
```

Boş ve bozuk kaydın neden ayrı ele alındığı: [hata avı H10](../calismalar/hata-avi/bos-json.md). Kayıt biçimini sonradan değiştirme: [çalışma İ6](../calismalar/ileri/veri-gocu.md).

Oyun içinden bakmak ve düzeltmek için `/mp state` komutları: [komutlar](komutlar.md).
