# codemanbilgisayar.js — dosyalarAl() (satır 553)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](dosyalarAl.md)

```javascript
            if (f.id === "belge_kimlik" && /^RP KIMLIK KAYDI\n\nAd: [^\n]*\nMeslek: -\nSehir: -\nTelefon: -$/.test(f.icerik)) { deg = true; continue; }
            temiz.push(f);
        }
        if (deg) { arr = temiz; kaydet(k, arr); }
    }
    return arr;
}
```
