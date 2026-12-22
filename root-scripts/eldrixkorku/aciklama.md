# eldrixkorku.js — aciklama() (satır 2916)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function aciklama(tab, d)
{
    if (tab === "ekran") return uiMetin(SAHNE_ACIK[d.sahne] || "");
    if (tab === "etki") return uiMetin(bulAd(ETKILER, d.etki).acik);
    if (tab === "gosteri") return uiMetin(showBul(d.show).acik);

    return "";
}
```
