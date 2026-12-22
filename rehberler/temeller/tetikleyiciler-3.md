# Rehber: Tetikleyiciler ve gönderdikleri değerler

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](tetikleyiciler-2.md)

## Aynı scripti hem tetikleyiciye hem tuşa bağlama

```javascript
function main(c)
{
    var hasar = c.getValue("damage");

    if (hasar && hasar > 0) hasarAlindi(c, hasar);   // entity_damaged
    else elleTetiklendi(c);                          // eşya ya da tuş
}
```

Değer varsa tetikleyiciden, yoksa elle çalıştırılmıştır. `darbeemilimi.js` hasarı böyle biriktirir, `SuperDuyma.js` ve `YaziStiliByPolat.js` aynı ayrımı `message` ile yapar.

`c.setValue("anahtar", deger)` ile kendi değerini de koyabilirsin; zamanlanan devam çağrısı aynı değerleri görür, bkz. [döngü kurma](../zamanlama/dongu-kurma.md).

Kaynak scriptler: `SuperDuyma.js`, `darbeemilimi.js`, [`codemandeath.js`](../../root-scripts/codemandeath/index.md), `nukleerpat.js`, `YaziStiliByPolat.js`
