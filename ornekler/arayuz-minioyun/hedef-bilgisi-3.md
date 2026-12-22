# Örnek: Hedef bilgisi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](hedef-bilgisi-2.md)

## Kod (devam)

```javascript
function bilgi(v)
{
    var can = Math.max(0, v.getHp()), enCok = Math.max(1, v.getMaxHp());
    var oran = Math.min(1, can / enCok), dolu = Math.ceil(oran * UZUNLUK);
    var renk = oran > 0.6 ? "§a" : (oran > 0.3 ? "§e" : "§c");
    var cubuk = renk + new Array(dolu + 1).join("|") + "§8" + new Array(UZUNLUK - dolu + 1).join("|");

    return (v.isPlayer() ? "§b" : "§f") + v.getName() + " " + cubuk + " §7" + Math.ceil(can) + "/" + Math.ceil(enCok);
}
```

## Geliştirme fikirleri

- Yalnızca belirli türleri göstermek.
- NPC'lerde canın yanına grup adını yazmak.

## İlgili sayfalar

- [Rehber: bakılan varlığı bulma](../../rehberler/hedefleme/bakilan-varlik.md)
- [Rehber: kalıcı HUD gösterme](../../rehberler/arayuz/hud.md)
- [Rehber: aç/kapa döngüsü ve jeton](../../rehberler/zamanlama/ac-kapa.md)
