# Hata avı H9: Çözülmeyen kilit

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](bayat-oyuncu-2.md)

**Düzey:** orta · **Konu:** [süreli etki](../../rehberler/zamanlama/sureli-etki.md), [ölüm ve doğma](../../rehberler/hasar/olum-ve-dogma.md)

## Hatalı kod

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var isin = p.rayTrace(20);

    if (!isin || !isin.isEntity() || !isin.getEntity().isPlayer()) return;

    var hedef = isin.getEntity();
    var hp = hedef.getPosition();

    hedef.lockPosition(hp.x, hp.y, hp.z);
    hedef.sendTitle("§b10 saniye donduruldun");

    c.scheduleScript(200, function (e)
    {
        hedef.unlockPosition();
        hedef.sendActionBar("§aÇözüldün.");
    });
}
```

## Belirti

Çoğu zaman çalışıyor. Ama dondurulan oyuncu o 10 saniye içinde oyundan çıkıp girerse sonsuza kadar kilitli kalıyor: "Çözüldün" yazısı hiç gelmiyor, hata da çıkmıyor.

## İpucu

10 saniye sonra `hedef` değişkeni neyi gösteriyor?

## Neden

`hedef`, zamanlama anındaki oyuncu varlığını gösterir. Oyuncu çıkıp girdiğinde (ölüp yeniden doğduğunda da) oyun onun için **yeni** bir varlık nesnesi yaratır; eskisi dünyadan kalkar. Kapanıştaki `hedef` eski nesnedir. Üzerinde çağrılan yöntemler hata vermez ama kimseye ulaşmaz.

Kilit oyuncunun verisiyle birlikte kaydedilir; yeniden giren oyuncu kilitli gelir ve eski nesneye yapılan `unlockPosition` ona dokunmaz.
