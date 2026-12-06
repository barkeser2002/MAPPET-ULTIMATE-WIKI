# Proje P2: Yetenek seti

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](yetenek-seti-3.md) · [sonraki](yetenek-seti-5.md)

Üç yetenek için üç eşya şart değil. Sağ tık atılır, eğilerek sağ tık şok dalgası atar; kalkan ikinci bir eşyaya bağlanır. Sol tık bu iş için uygun değildir: `AttackEntity` yalnızca bir varlığa, `HitBlock` yalnızca bir bloğa vurulunca çalışır; boşa sallamayı yakalayan tetikleyici yoktur.

## Adım 4: elde tutarken gösterge

```javascript
function goster(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var simdi = Date.now(), parca = ["§bEnerji " + Math.floor(enerjiOku(p))];

    for (var kod in YETENEK)
    {
        var kalan = kalanMs(p, kod, simdi);

        parca.push(kalan > 0 ? "§7" + YETENEK[kod].ad + " §c" + Math.ceil(kalan / 1000) : "§a" + YETENEK[kod].ad);
    }

    p.sendActionBar(parca.join(" §8| "));
}
```

Gösterge hiçbir şey saklamaz; her çağrıda state'ten ve saatten yeniden hesaplar. Bu yüzden döngüye, jetona ya da temizliğe ihtiyacı yoktur: eşya elden çıkınca tetikleyici durur, gösterge de durur.

## Bağlama

Eşyanın tetikleyicileri:

- `InteractWithAir`, `InteractWithBlock`, `InteractWithEntity`: script bloğu, script `set.js`, fonksiyon `sagTik`.
- `OnHolderTick`: script bloğu, fonksiyon `goster`, sıklık 10.
- İkinci eşyanın üç sağ tık tetikleyicisi: fonksiyon `kalkan`.

Sunucu ayarları: `entity_damaged` tetikleyicisinde [O7](../orta/hasar-kalkani.md)'nin `main` fonksiyonu.

## Denetim listesi

- Enerji bitene kadar atıl: sonuncusu "enerji yetmiyor" demeli ve bekleme süresi başlamamalı.
- Bekleme süresindeyken bas: enerji düşmemeli.
- Eşyayı elden bırak: gösterge yarım saniye içinde kaybolmalı.
- Eğilerek sandığa sağ tıkla: sandık açılmamalı, şok dalgası atılmalı.
