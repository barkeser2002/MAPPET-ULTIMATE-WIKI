# Rehber: Gerçek zamanlı oyun döngüsü

[← Mini oyunlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](gercek-zamanli-dongu-2.md)

Kendi kendine ilerleyen oyunlarda (düşen parça, hareket eden top) girdi beklenmez; bir döngü belirli aralıkla oyunu bir adım ilerletir. Döngünün dört sorunu vardır: iki kez başlamamalı, menü kapanınca durmalı, ağı boğmamalı ve hata verince oyuncuyu kilitlememeli.

Tek döngü garantisi: döngü her turda zamanı bir "nabız" anahtarına yazar. Başlatma işlevi nabza bakar; yakın zamanda atmışsa döngü zaten çalışıyordur.

```javascript
var LOOP = 2;       // tick

function donguyuSagla(c, p, s)
{
    if (s.ph !== "play") return;

    var ad = String(p.getName());
    var simdi = p.getWorld().getTotalTime();
    var son = Number(mappet.get("oyun.beat." + ad)) || 0;

    if (simdi - son > LOOP * 2)             // iki turdur atmıyor: ölmüş, yeniden başlat
    {
        c.setValue("oyunAd", ad);
        mappet.set("oyun.beat." + ad, simdi);
        c.scheduleScript("tick", LOOP);
    }
}
```

Bu işlev oyun her açıldığında ve duraklatmadan her çıkıldığında çağrılır; kaç kez çağrılırsa çağrılsın döngü tek kalır, bkz. [nabız kontrolü](../zamanlama/nabiz-kontrolu.md).

Tur işlevi:
