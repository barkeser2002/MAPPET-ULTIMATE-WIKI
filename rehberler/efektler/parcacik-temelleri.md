# Rehber: Parçacık temelleri

[← Efektler: parçacık, ses, iksir](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](parcacik-temelleri-2.md)

Parçacık iki adımda çıkar: türü adıyla al, dünyada üret.

```javascript
var tur = mappet.getParticleType("explode");
var pos = c.getSubject().getPosition();

c.getWorld().spawnParticles(tur, true, pos.x, pos.y + 1, pos.z, 50, 0.5, 0.5, 0.5, 0.1);
```

Değerler sırasıyla: tür, uzaktan görünsün mü, x, y, z, adet, x yayılımı, y yayılımı, z yayılımı, hız.

- Uzaktan görünme `true` ise parçacık uzak mesafeden de çizilir. Büyük efektlerde `true`, yakın süslerde `false` yaz.
- Yayılım, parçacıkların merkezden ne kadar uzağa rastgele dağılacağıdır. 0 verirsen hepsi tam noktada çıkar.
- Hız, türüne göre parçacığın saçılma ya da hareket hızıdır. Sabit duran şekiller için 0 ya da 0.01 kullan.

Tür adları `/particle` komutunun ilk değerindeki adlardır ve büyük küçük harfe duyarlıdır. Scriptlerde en çok kullanılanlar: `reddust`, `portal`, `cloud`, `smoke`, `largesmoke`, `explode`, `largeexplode`, `hugeexplosion`, `crit`, `magicCrit`, `flame`, `endRod`, `witchMagic`, `mobSpell`, `happyVillager`, `enchantmenttable`, `sweepAttack`.

Yanlış ad `null` döndürür ve `spawnParticles` hata verir. Yüklenen scriptlerde `endrod`, `redstone`, `enchant` gibi yanlış yazımlar var; doğruları `endRod`, `reddust`, `enchantmenttable`. Bu yüzden sarmalayıcı kullan:

```javascript
function fx(world, ad, x, y, z, adet, dx, dy, dz, hiz)
{
    try
    {
        var tur = mappet.getParticleType(ad);

        if (tur !== null) world.spawnParticles(tur, true, x, y, z, adet, dx, dy, dz, hiz);
    }
    catch (e) {}
}
```

Döngü içinde çok çağrılıyorsa türü bir kez al ve değişkende tut; her seferinde adla aramak gereksizdir.

Yalnızca bir oyuncuya gösterme: başa oyuncuyu ekle.
