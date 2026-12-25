# Örnek: Tek scriptle sunucu kurulumu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](tek-scriptle-kurulum-2.md) · [sonraki](tek-scriptle-kurulum-4.md)

```javascript
function sohbet(c)
{
    if (c.getValue("message") == c.getValue("komut"))
    {
        c.cancel();
        c.getSubject().openUI(mappet.getUI("market"));
    }
}

function market(c)
{
    if (c.getSubject().getUIContext().getLast() == "al")
    {
        c.getSubject().send("Satın aldın");
    }
}
```

## Ayarlar

- `.timer(40)`: karşılama yazısından sonra beklenen süre; 20 tik bir saniyedir.
- `>= 5`: ödül için gereken seviye. Değiştirirsen alttaki "Seviye 5 olunca" yazısını da düzelt.
- `{altin: 10}`: `odul` fonksiyonuna giden veri. Bu örnek ödülü yalnız yazıyla bildirir, gerçekten altın vermez. Yazıdaki puan hep seviye 5 için hesaplanır (55); oyuncunun gerçek seviyesini istiyorsan `"{seviye: 5}"` yerine state'ten okuduğun sayıyı yaz.
- `komut: "!market"`: menüyü açan sohbet yazısı.

Kodu değiştirince `kurulum` scriptini yeniden çalıştır; değişen parçalar eskisinin yerine geçer.
