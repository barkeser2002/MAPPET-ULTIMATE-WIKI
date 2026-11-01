# MercanRey1.js — readProfile() (satır 478)

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](readProfile.md)

```javascript
        action = "daire kurup kilitleme/patlatma";
    }
    else if (hasTag(tags, "black_dimension") || hasTag(tags, "fantasma_dimension"))
    {
        action = "boyuta cekip disari cikisi kontrol etme";
    }
    else if (hasTag(tags, "telekinesis"))
    {
        action = "telekineziyle havaya alıp bayiltma";
    }

    return {
        id: archetype.id,
        label: archetype.label,
        tags: tags,
        action: action,
        counter: archetype.counter,
        probability: clamp(55 + risk * 0.45, 0, 99),
        risk: clamp(risk, 0, 100),
        gameMode: gameMode,
        hpRatio: hpRatio
    };
}
```
