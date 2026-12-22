# Örnek: Güdümlü küreler

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](gudumlu-kureler-3.md) · [sonraki](gudumlu-kureler-5.md)

```javascript
// Hız yönünü hedefe doğru biraz kaydırır, sonra uzunluğunu yeniden 1 yapar
function yonel(k, h)
{
    var uz = uzaklik(h, k.m) || 1, d = AYAR.donus;
    var x = k.v.x + ((h.x - k.m.x) / uz - k.v.x) * d;
    var y = k.v.y + ((h.y - k.m.y) / uz - k.v.y) * d;
    var z = k.v.z + ((h.z - k.m.z) / uz - k.v.z) * d;
    var boy = Math.sqrt(x * x + y * y + z * z) || 1;

    k.v = { x: x / boy, y: y / boy, z: z / boy };
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `goz`, `govde`, `ileri`, `uzaklik`, `hedefMi`, `canlilar`, `yoldakiler`, `doluMu`, `engel`, `fx`, `toz`, `nokta`, `cizgi`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- Güdümün tamamı `yonel` işlevidir: şimdiki yön ile hedefe giden yön karıştırılır. `donus` küçükken küre geniş kavis çizer, büyükken hedefe kilitlenir.
- Üç küre için üç ayrı döngü yerine tek döngü bir diziyi gezer; hem daha hafiftir hem de kürelerin adımı kaymaz.
- Küreler birlikte değil 11 tick arayla kalkar. Minecraft hasar alan canlıyı 10 tick korur; üçü aynı anda çarpsaydı tek hedefe yalnızca bir kürenin hasarı işlerdi.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Şifa sürümü: `hedefMi` yerine oyuncuları seç, çarpınca `setHp` ile can ver.
- Canı en az olan hedefe öncelik ver: sıralamayı `getHp()` değerine göre yap.
- Vuruş sonrası küreyi bitirme, en yakın ikinci hedefe yönelt ([zincir şimşek](zincir-simsek.md) mantığı).
