# Örnek: Parçacık kanat

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](parcacik-kanat.md) · [sonraki](parcacik-kanat-3.md)

```javascript
function kanat(p, tick)
{
    var w = p.getWorld(), pos = p.getPosition();
    var yaw = p.getYaw() * Math.PI / 180;
    var onX = -Math.sin(yaw), onZ = Math.cos(yaw);          // önü
    var sagX = -Math.cos(yaw), sagZ = -Math.sin(yaw);       // sağı

    // kanat açıklığı 24 ile 60 derece arası gidip gelir; koşarken daha hızlı çırpar
    var aci = (42 + 18 * Math.sin(tick * (p.isSprinting() ? 0.35 : 0.15))) * Math.PI / 180;
    var yana = Math.sin(aci), geri = Math.cos(aci);
    var tepe = pos.y + AYAR.omuz - (p.isSneaking() ? 0.25 : 0);

    for (var satir = 0; satir < DESEN.length; satir++)
    {
        for (var sutun = 0; sutun < DESEN[satir].length; sutun++)
        {
            var renk = RENKLER[DESEN[satir].charAt(sutun)];

            if (!renk) continue;

            var u = 0.15 + sutun * AYAR.aralik;             // sırttan uzaklık
            var y = tepe + 0.5 - satir * AYAR.aralik;
            var g = -AYAR.sirt - u * geri * 0.6;            // arkaya kayma

            for (var yon = -1; yon <= 1; yon += 2)          // sol ve sağ kanat
            {
                toz(w, {
                    x: pos.x + onX * g + sagX * u * yana * yon,
                    y: y,
                    z: pos.z + onZ * g + sagZ * u * yana * yon
                }, renk);
            }
        }
    }
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `tekTik`, `acKapa`, `acikOyuncu`, `toz`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
