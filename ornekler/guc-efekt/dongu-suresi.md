# Döngü süresi: neden bir eksik yazılır

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

`scheduleScript(n, ...)` tetikleyicinin içinden çağrılınca iş n tick sonra çalışır. Zamanlanmış bir işlevin **içinden** çağrılınca ise n + 1 tick sonra çalışır: Mappet, o tick içinde sıraya eklenen işe bir sonraki tick bakmaya başlar ve sayacı o zaman düşürür.

| İçeriden yazılan | Gerçek aralık |
|---|---|
| `scheduleScript(0, ...)` | her tick |
| `scheduleScript(1, ...)` | 2 tick'te bir |
| `scheduleScript(19, ...)` | 20 tick'te bir (1 saniye) |

Bu bölümdeki döngüler bu yüzden bir eksik yazar. Kendini 1 ile zamanlayan bir güç yarı hızda çalışır, 8 saniye yerine 16 saniye sürer. Her tick hız yazması gereken güçlerde (duvarda asılı kalma, okları dondurma) aradaki boş tick'te yerçekimi işler; oyuncu titrer ya da yavaşça iner.

## Kendi sürümünde ölç

Davranış Mappet'in zamanlayıcı kodundan okundu, oyunda ölçülmedi. Emin olmak için:

```javascript
function main(c)
{
    olc(c, c.getWorld().getTotalTime(), 0);
}

function olc(c, once, tur)
{
    var simdi = c.getWorld().getTotalTime();

    c.getSubject().send("Tur " + tur + ": " + (simdi - once) + " tick geçti");

    // 0 yazınca her turda 1, 1 yazınca 2 görmelisin
    if (tur < 5) c.scheduleScript(0, function (ctx) { olc(ctx, simdi, tur + 1); });
}
```

Birinci tur tetikleyiciden başladığı için bir eksik çıkabilir. Döngü kurmanın temeli: [döngü kurma](../../rehberler/zamanlama/dongu-kurma.md).
