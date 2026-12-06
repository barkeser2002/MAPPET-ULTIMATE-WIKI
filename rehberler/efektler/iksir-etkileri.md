# Rehber: İksir etkileri

[← Efektler: parçacık, ses, iksir](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](iksir-etkileri-2.md)

Etki türü adıyla alınır, sonra varlığa uygulanır:

```javascript
var gece = mappet.getPotion("night_vision");

p.applyPotion(gece, 400, 0, false);      // 20 saniye, seviye I, parçacıksız
```

Değerler: tür, süre (tick), seviye (0 = I, 1 = II), parçacık görünsün mü.

```javascript
if (p.hasPotion(gece)) p.removePotion(gece);

p.clearPotions();       // tüm etkileri siler
```

Sık kullanılan adlar: `speed`, `slowness`, `haste`, `strength`, `jump_boost`, `regeneration`, `resistance`, `fire_resistance`, `water_breathing`, `invisibility`, `blindness`, `night_vision`, `weakness`, `poison`, `wither`, `glowing`, `levitation`, `nausea`, `hunger`, `absorption`.

Yanlış ad `null` döndürür. Türü bir kez alıp sına:

```javascript
function etki(ad)
{
    var t = mappet.getPotion(ad);

    if (t === null) mappet.getLogger().error("Bilinmeyen iksir: " + ad);

    return t;
}
```

Sürekli açık tutma (`amasyalihile.js`): süresiz etki yoktur. Kısa süreli ver ve bitmeden yenile; kapatınca etki birkaç saniyede kendiliğinden biter ya da hemen kaldırılır.

```javascript
function geceGorusu(c)
{
    var p = c.getSubject();

    if (!p || p.getStates().getNumber("gece") !== 1) return;

    p.applyPotion(mappet.getPotion("night_vision"), 400, 0, false);
    c.scheduleScript("geceGorusu", 100);
}
```

Gece görüşünde süreyi 10 saniyenin altına düşürme: süre bitmeye yakınken ekran yanıp söner. Bu yüzden 20 saniye verilip 5 saniyede bir yenileniyor; kalan süre hiç 15 saniyenin altına inmez.

`dashh.js` aynı işi komutla yapar: hücum açılınca `effect @s minecraft:speed 99999 5 true`, kapanınca `effect @s minecraft:speed 0`. API karşılığı:
