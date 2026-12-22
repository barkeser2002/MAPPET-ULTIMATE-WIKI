# Rehber: Nabız kontrolü: ölen döngüyü yeniden başlatma

[← Zamanlama ve döngüler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](nabiz-kontrolu-2.md)

Döngü bir hata, sunucu yeniden başlaması ya da menünün kapanması yüzünden ölebilir. Durum "oynuyor" kalır ama hiçbir şey ilerlemez. Çözüm: döngü her turda bir zaman damgası bıraksın; dışarıdan bakan kod damga eskiyse döngüyü yeniden başlatsın.

```javascript
var LOOP = 2;   // döngü aralığı (tick)

function gnum(key)
{
    var v = mappet.get(key);

    return (v === null || v === undefined) ? 0 : Number(v);
}

function ensureLoop(c, p, s)
{
    if (s.ph !== "play") return;

    var name = String(p.getName());
    var now = p.getWorld().getTotalTime();

    // döngü 2 turdan uzun süredir damga bırakmadıysa ölmüştür
    if (now - gnum("tt.beat." + name) > LOOP * 2)
    {
        c.setValue("ttName", name);
        mappet.set("tt.beat." + name, now);
        c.scheduleScript("tick", LOOP);
    }
}

function tick(c)
{
    var p = oyuncuBul(c);

    if (!p) return;

    mappet.set("tt.beat." + String(p.getName()), p.getWorld().getTotalTime());

    // ... oyunu bir adım ilerlet

    c.scheduleScript("tick", LOOP - 1);     // içeriden n yazınca n + 1 tick bekler
}
```

`ensureLoop` her tuş basışında (`handler`) ve menü her açıldığında (`main`) çağrılır. Döngü yaşıyorsa hiçbir şey yapmaz; öldüyse tek bir yenisini başlatır. Böylece hem ölü döngü dirilir hem çifte döngü oluşmaz.

Ayrıntılar:

- Damga `mappet.set` ile geçici bellekte tutulur, state'te değil. Sunucu yeniden başlayınca silinir ve döngü doğal olarak "ölü" görünür, bkz. [geçici bellek](../veri-saklama/gecici-bellek.md).
- Zaman kaynağı `getTotalTime()` olmalı. `getTime()` gün döngüsüdür; `/time set` komutu onu geri alır ve karşılaştırmayı bozar.
