# eldrixkorku.js — topla() (satır 3359)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](topla.md)

```javascript
        for (i = 0; i < alanlar.length; i++)
        {
            var kid = "y_" + (alanlar[i] === "skin_ad" ? "skin_ad" : alanlar[i]);

            if (data.has(kid)) d[alanlar[i]] = String(data.getString(kid));
        }
    }
}
```
