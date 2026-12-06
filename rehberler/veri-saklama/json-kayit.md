# Rehber: JSON ile yapılı veri saklama

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](json-kayit-2.md)

State yalnızca sayı ve dizgi tutar. Liste, nesne, ayar kümesi gibi yapılar JSON dizgisine çevrilip tek anahtara yazılır.

```javascript
var ANAHTAR = "market_v1";

function veriOku(c)
{
    var veri = { slotlar: [] };              // varsayılan
    var ham = "";

    try
    {
        var st = c.getServer().getStates();

        if (st.has(ANAHTAR)) ham = String(st.getString(ANAHTAR));
    }
    catch (e) {}

    if (!ham) return veri;

    try
    {
        var obj = JSON.parse(ham);

        if (obj && obj.slotlar) veri.slotlar = obj.slotlar;
    }
    catch (eP) {}                            // bozuk kayıt: varsayılana dön

    return veri;
}

function veriYaz(c, veri)
{
    try
    {
        c.getServer().getStates().setString(ANAHTAR, JSON.stringify(veri));

        return true;
    }
    catch (e) { return false; }
}
```

Okuma her zaman üç şeye hazırlıklı olmalı: kayıt hiç yok, kayıt bozuk, kayıt eski sürümden kalma ve alanları eksik. [`codemanmarket.js`](../../root-scripts/codemanmarket/index.md) her slotu `slotNormalize` fonksiyonundan geçirir:

```javascript
function bosSlot(i) { return { slot: i + 1, dolu: false, fiyat: 10, stok: 0, id: "" }; }

function slotNormalize(s, i)
{
    var b = bosSlot(i);

    if (!s || typeof s !== "object" || !s.id) return b;

    b.dolu = !!s.dolu;
    b.fiyat = Math.min(999999, Math.max(1, Math.floor(Number(s.fiyat) || 10)));
    b.stok = Math.max(0, Math.floor(Number(s.stok) || 0));
    b.id = String(s.id);

    return b;
}
```

Bu fonksiyon eksik alanı varsayılanla doldurur, sayıları sınırlar ve türleri düzeltir. Sonradan yeni alan eklediğinde eski kayıtlar kendiliğinden uyum sağlar.

İpuçları:
