# Rehber: Elde tutma tetikleyicileri

[← Scriptli eşyalar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](tutma.md)

```javascript
// OnHolderTick, sıklık 20: elde tutulurken saniyede bir
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.applyPotion(mappet.getPotion("strength"), 40, 4, false);   // 2 sn, her saniye tazelenir

    var can = Math.ceil(p.getHp());

    p.sendActionBar("§c❤ " + can + " §7| §eGüç kılıcı elde");
}
```

Süre (40 tick) sıklıktan (20 tick) uzun tutulur ki arada boşluk kalmasın. `c.getValue("hand")` eşyanın hangi elde olduğunu söyler; yalnızca ana elde çalışsın istiyorsan `"main"` değilse çık.

## Kullanma tetikleyicileri

`UseStart`, `OnUseTick`, `UseStop` ve `FinishedUsing` yalnızca basılı tutularak kullanılan eşyalarda (yiyecek, iksir, yay, kalkan) çalışır. Arşivde `FinishedUsing` 152 eşyada dolu; 129'u içilince kılık değiştirip beş komut çalıştıran bir şişedir. `duration` değeri kullanımın bitmesine kalan tick sayısıdır; yay gibi eşyalarda basılı tutma süresine göre güç ayarlamak için okunur.

Kaynak scriptler: `BasEgdir.js`, `ZorlaBakis.js`
