# MercanRey1.js — scan() (satır 570)

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](scan.md)

```javascript
        if (rows[0].tags.indexOf("spine") >= 0 || rows[0].tags.indexOf("gm3") >= 0)
        {
            bestDecision = "once baglama/yok olma penceresini kapat";
        }
        else if (rows[0].tags.indexOf("black_dimension") >= 0 || rows[0].tags.indexOf("abyss") >= 0)
        {
            bestDecision = "boyut kapisini hesapla ve merkezden cik";
        }
        else if (averageRisk >= 78)
        {
            bestDecision = "en yuksek riski mat aklina al";
        }
        else
        {
            bestDecision = "bilgi topla, olasiligi daralt";
        }
    }

    return {
        rows: rows,
        averageRisk: averageRisk,
        bestDecision: bestDecision,
        actionBar: "Perspectiva: " + rows.length + " degisken | risk " + averageRisk + "% | " + bestDecision
    };
}
```
