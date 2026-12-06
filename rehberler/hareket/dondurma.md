# Rehber: Dondurma: konum ve bakış kilidi

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](dondurma-2.md)

Bir varlığı olduğu yere çivilemenin yolu kilittir. Mappet kilitli varlığı her tick kontrol eder, kaymışsa geri koyar ve hızını sıfırlar.

```javascript
function dondur(hedef)
{
    var pos = hedef.getPosition();
    var rot = hedef.getRotations();      // x: pitch, y: yaw, z: kafa yaw

    hedef.lockPosition(pos.x, pos.y, pos.z);
    hedef.lockRotation(rot.y, rot.x, rot.z);     // sıra: yaw, pitch, kafa yaw
}

function coz(hedef)
{
    hedef.unlockPosition();
    hedef.unlockRotation();
}
```

Tuzak: `lockRotation` üç değer alır ve sırası `setRotations` ile aynı değildir. `setRotations(pitch, yaw, kafaYaw)`, `lockRotation(yaw, pitch, kafaYaw)`. İki değerle çağıran scriptler (`lockRotation(yaw, pitch)`) hata verir.

Süreli dondurma: kilitle, çözmeyi zamanla.

```javascript
function main(c)
{
    var hedef = c.getSubject();

    dondur(hedef);
    c.scheduleScript("cozZamanli", 60);     // 3 saniye
}

function cozZamanli(c)
{
    coz(c.getSubject());
}
```

Kilit varlığın kalıcı verisine yazılır. Yani oyuncu çıkıp girse de, sunucu yeniden başlasa da kilit sürer. Bu yüzden:

- Çözmeyi zamanlayan script yeniden başlatmada kaybolur, kilit kalır. Girişte (`player_login` tetikleyicisi) "bu oyuncu hâlâ kilitli olmalı mı" diye bak ve gerekmiyorsa çöz.
- Yöneticiler için her zaman bir "çöz" scripti bulundur: `/mp script exec <oyuncu> coz`.
- `isPositionLocked()` ve `isRotationLocked()` durumu sorar.

`DeicideUnFreeze.js` çözmeden sonra oyuncunun takılı kalması sorununa karşı kilidi sıfır değerlerle bir kez yazıp yeniden açar:

```javascript
target.unlockPosition();
target.unlockRotation();
target.lockPosition(0, 0, 0);
target.lockRotation(0, 0, 0);
target.unlockPosition();
target.unlockRotation();
```
