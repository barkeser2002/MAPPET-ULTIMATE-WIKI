# codemandeath.js — adim() (satır 194)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](adim.md)

```javascript
    if (h.adim % Math.max(1, Math.round(HAPIS_CFG.kayitTick / HAPIS_CFG.kilitKontrolTick)) === 0) {
        sSet(p, S_KALAN, Math.ceil(h.kalanMs));
    }
 
    h.adim++;
    dongu(c, oyuncu, kimlik);
}
```
