# Rehber: Blok okuma ve koyma

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](blok-okuma-ve-koyma-2.md)

Dünyadaki her blok bir blok durumudur: kimlik (`minecraft:stone`) ve alt tür sayısı (meta).

```javascript
var world = c.getWorld();
var b = world.getBlock(x, y, z);

if (!b.isAir())
{
    var id = b.getBlockId();     // "minecraft:wool"
    var meta = b.getMeta();      // 14 (kırmızı yün)
}
```

Koymak için önce durum üret, sonra yerleştir:

```javascript
var tas = mappet.createBlockState("minecraft:stone", 0);
var hava = mappet.createBlockState("minecraft:air", 0);

world.setBlock(tas, x, y, z);
world.setBlock(hava, x, y + 1, z);       // bloğu silme
world.removeBlock(x, y + 1, z);          // aynı iş, kısa yol
```

Sırası `setBlock(durum, x, y, z)`: önce durum, sonra konum. Yüklenen scriptlerin bazıları `setBlock(x, y, z, "minecraft:stone")` ya da doğrudan metinle çağırıyor; bu biçim yoktur ve hata verir.

Kutu doldurma tek çağrıdır:

```javascript
world.fill(tas, x1, y1, z1, x2, y2, z2);
```

Karşılaştırma:

- `a.isSame(b)`: kimlik ve meta aynı mı.
- `a.isSameBlock(b)`: yalnızca kimlik aynı mı (yünün her rengi "aynı blok" sayılır).
- `world.testForBlock(x, y, z, "minecraft:wool", 14)`: o konumda tam olarak bu blok var mı.

Koordinatlar tam sayı olmalı. Oyuncu konumu ondalıklıdır; önce yuvarla:

```javascript
var pos = p.getPosition();
var bx = Math.floor(pos.x), by = Math.floor(pos.y), bz = Math.floor(pos.z);

var altindaki = world.getBlock(bx, by - 1, bz);
```

`Math.floor` kullan. `Math.round` bloğun ikinci yarısında komşu bloğu verir (10.7 için 11), `parseInt` de eksi koordinatlarda şaşar (-0.3 için 0; doğrusu -1).

Kırılmaması gereken bloklar için liste tut (`havalinis.js`):
