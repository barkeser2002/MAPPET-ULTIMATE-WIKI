# Örnek: Kazı kazan

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](kazi-kazan-4.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), s = oku(p);

    if (!ctx || ctx.isClosed() || !s || s.bitti) return;

    var son = String(ctx.getLast() || ""), i = Number(son.substring(2));

    if (son.indexOf("k_") !== 0 || s.gorunen[i]) return;

    s.gorunen[i] = 1;
    s.acik++;
    kutu(ctx.get(son), s, i);
    p.playStaticSound("minecraft:block.sand.break", 0.6, 1.5);

    if (s.acik === 9)
    {
        var o = ODUL[s.odul];

        s.bitti = true;                      // önce kaydet, sonra ver: iki kez ödül çıkmaz
        ctx.get("durum").label(o ? "§a" + o.adet + " " + o.ad + " kazandın!" : "§7Bu kart boş");

        if (o)
        {
            yaz(p, s);
            p.giveItem(mappet.createItem(o.esya, o.adet));
            p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1.2);
        }
    }

    yaz(p, s);
}
```

## Geliştirme fikirleri

- Büyük ödülü [herkese duyurmak](../../rehberler/temeller/mesaj-gonderme.md).
- Günlük kart sınırı koymak.

## İlgili sayfalar

- [Rehber: eşyayla ödeme](../../rehberler/envanter/esyayla-odeme.md)
- [Rehber: eşya oluşturma ve verme](../../rehberler/envanter/esya-olusturma.md)
- [Rehber: state temelleri](../../rehberler/veri-saklama/state-temelleri.md)
