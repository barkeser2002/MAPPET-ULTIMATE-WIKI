# MercanRey4.js — predictMove() (satır 169)

[← MercanRey4.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](predictMove.md)

```javascript
            next: "zihin/irade baskisi kuracak",
            answer: "isteklerini sakla, bakis ve diyalog penceresini kes",
            certainty: 100
        };
    }

    if (hasTag(profile, "telekinesis"))
    {
        return {
            next: "telekineziyle havaya alacak",
            answer: "yatay hareketle kilit merkezini boz",
            certainty: 100
        };
    }

    if (hasTag(profile, "inventory_access"))
    {
        return {
            next: "envanter veya item penceresine bakacak",
            answer: "ozel/kilitli item kuralini kullan, bos elde kal",
            certainty: 100
        };
    }

    if (hpRatio < 0.35)
    {
        return {
            next: "geri cekilip ikinci aciya donecek",
            answer: "geri cekildigi " + direction + " hattini tut",
            certainty: 100
        };
    }

    if (target.isSprinting() || speed > 0.18)
    {
        return {
            next: distance <= 6 ? "ani yakin hamle yapacak" : "mesafeyi kapatacak",
            answer: "ilk temasi bos gecir, ardindan mat alanina cek",
            certainty: 100
        };
    }

    if (isFlying(target))
    {
        return {
            next: "dikey aciyla avantaj arayacak",
            answer: "hava savasi kuralini ve inis noktasini hesapla",
            certainty: 100
        };
    }

    return {
        next: "ilk hamleni bekleyip " + direction + " yonune kirilacak",
        answer: "sahte acik ver, ikinci hamleyi kilitle",
        certainty: 100
    };
}
```
