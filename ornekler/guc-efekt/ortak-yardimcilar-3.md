# Ortak yardımcılar

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](ortak-yardimcilar-2.md) · [sonraki](ortak-yardimcilar-4.md)

```javascript
// Noktanın yakınındaki zeminin üst yüzeyi; bulamazsa verilen y
function zeminBul(w, x, y, z)
{
    for (var i = 2; i > -12; i--)
    {
        if (doluMu(w, x, y + i - 1, z) && !doluMu(w, x, y + i, z)) return Math.floor(y + i);
    }

    return y;
}
```

## Hedef seçme

```javascript
// Vurulabilir mi: canlı, kullanan değil, yaratıcı ya da izleyici modda değil
function hedefMi(e, p)
{
    if (!e || !e.isLivingBase() || e.isSame(p) || e.getHp() <= 0) return false;
    if (!e.isPlayer()) return true;

    return e.getGameMode() !== 1 && e.getGameMode() !== 3;
}

// m noktasının r blok çevresindeki hedefler (JavaScript dizisi)
function canlilar(w, m, r, p)
{
    var liste = w.getEntities(m.x, m.y, m.z, r), sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        if (hedefMi(liste.get(i), p)) sonuc.push(liste.get(i));
    }

    return sonuc;
}
```
