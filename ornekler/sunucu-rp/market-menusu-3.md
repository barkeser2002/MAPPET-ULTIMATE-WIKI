# Örnek: Market menüsü

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](market-menusu-2.md) · [sonraki](market-menusu-4.md)

## Kod (devam)

```javascript
function al(p, u, adet)
{
    var st = p.getStates(), tutar = u.al * adet;

    if (u.al < 1) return "§cBu ürün satılık değil.";
    if (st.getNumber(PARA) < tutar) return "§cParan yetmiyor. Gereken: " + tutar + " TL";

    var esya = mappet.createItem(u.id, adet, u.meta);

    if (esya.isEmpty()) return "§cÜrün oluşturulamadı.";

    st.setNumber(PARA, st.getNumber(PARA) - tutar);
    p.giveItem(esya, true, true);               // envanter doluysa yere düşer

    return "§a" + adet + " " + u.ad + " aldın (-" + tutar + " TL).";
}

function sat(p, u, adet)
{
    if (u.sat < 1) return "§cMarket bu ürünü almıyor.";
    if (adet < 1 || say(p, u) < adet) return "§cÜzerinde yeterince yok.";
    if (!dus(p, u, adet)) return "§cEşya alınamadı.";

    var st = p.getStates(), tutar = u.sat * adet;

    st.setNumber(PARA, st.getNumber(PARA) + tutar);

    return "§a" + adet + " " + u.ad + " sattın (+" + tutar + " TL).";
}

// Özel verili (adlı, büyülü) eşyalar satılmaz: oyuncu değerli eşyasını yanlışlıkla satmasın
function uyar(s, u)
{
    return s && !s.isEmpty() && String(s.getItem().getId()) === u.id && s.getMeta() === u.meta && !s.hasData();
}

function say(p, u)
{
    var inv = p.getInventory(), t = 0;

    for (var i = 0; i < 36; i++) if (uyar(inv.getStack(i), u)) t += inv.getStack(i).getCount();

    return t;
}
```
