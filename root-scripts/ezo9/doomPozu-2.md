# ezo9.js — doomPozu() (satır 411)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](doomPozu.md)

```javascript
        P.hx  = lerp(-8, 5, kg);
    } else if (faz === "solFirlat") {
        // Sol kol keskin ama akıcı bir savurmayla hedefi sola fırlatır
        var kl = easeIn(t);
        P.lax = lerp(82, 112, kl);
        P.lay = lerp(-42, -68, kl);
        P.laz = lerp(18, 28, kl);
        P.bx  = lerp(-6, -12, kl);
        P.by  = lerp(-14, -22, kl);
        P.hx  = lerp(5, -6, kl);
    } else if (faz === "iskeletFirlat") {
        // Sol kol toparlanırken sağ kol akıcı şekilde iskeleti karşıya fırlatır
        var ki = easeIn(t);
        P.lax = lerp(112, 0, ki);
        P.lay = lerp(-68, 0, ki);
        P.laz = lerp(28, 0, ki);
        P.rax = lerp(0, 92, ki);
        P.ray = lerp(0, 14, ki);
        P.raz = lerp(0, 10, ki);
        P.bx  = lerp(-12, 14, ki);
        P.by  = lerp(-22, 8, ki);
        P.hx  = lerp(-6, 6, ki);
    }

    return P;
}
```
