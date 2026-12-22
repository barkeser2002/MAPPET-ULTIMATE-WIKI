# Hata avı H17: Ek hasar ya hiç gelmiyor ya sunucuyu çökertiyor

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kendini-tetikleyen-hasar-2.md)

**Düzey:** orta · **Konu:** [hasarı yakalama](../../rehberler/hasar/hasari-yakalama.md) · **Önceki:** [O7](../orta/hasar-kalkani.md)

## Hatalı kod

```javascript
// entity_damaged tetikleyicisi: oyuncu vurunca 2 ek hasar
function main(c)
{
    var hedef = c.getSubject();
    var vuran = c.getObject();

    if (!vuran || !vuran.isPlayer()) return;

    hedef.damageAs(vuran, 2);
}
```

## Belirti

Elmas kılıçla vurunca ek hasar hiç işlemiyor. Yumrukla vurunca ise oyun takılıyor; sunucu günlüğünde `StackOverflowError` çıkıyor, bazen sunucu kapanıyor.

## İpucu

İki soru sor. `damageAs` da bir hasardır; o hasar olunca hangi tetikleyici çalışır? Yeni vurulmuş bir varlığa hemen ikinci kez vurursan Minecraft ne yapar?

## Neden

Vurulan varlık yarım saniye boyunca, aldığı hasardan **büyük olmayan** yeni hasarları yok sayar.

- Kılıç 7 vurur. İçeriden gelen 2, 7'den küçüktür ve yok sayılır. Ek hasar hiç gelmez.
- Yumruk 1 vurur. İçeriden gelen 2 daha büyüktür, işlenir ve tetikleyiciyi yeniden çalıştırır. O da yine 2 vurur, o da tetikler. Can, tetikleyici bittikten sonra azaldığı için hedef bir türlü ölmez; zincir çağrı yığını taşana kadar sürer.

Fonksiyon kendini çağırmıyor gibi görünür, ama olay üzerinden kendine geri döner.
