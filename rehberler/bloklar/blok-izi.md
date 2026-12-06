# Rehber: Geçici blok izi

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](blok-izi-2.md)

Oyuncunun arkasında renkli bir iz bırakıp birkaç saniye sonra eski blokları geri koyan script, geçici blok değişikliğinin dikkat isteyen bütün yanlarını gösterir.

Her değişen blok için bir kayıt tutulur: konum, özgün blok ve bitiş zamanı.

```javascript
function izBirak(world, iz, x, y, z, blok, omurTick, simdi)
{
    var eski = world.getBlock(x, y, z);

    iz.push({ x: x, y: y, z: z, id: String(eski.getBlockId()), meta: eski.getMeta(), bitis: simdi + omurTick });
    world.setBlock(blok, x, y, z);
}

function suresiDolanlariTopla(world, iz, simdi)
{
    while (iz.length > 0 && iz[0].bitis <= simdi)
    {
        var k = iz.shift();

        world.setBlock(mappet.createBlockState(k.id, k.meta), k.x, k.y, k.z);
    }
}
```

Döngü her tick oyuncunun ayağının altındaki bloğa bakar, konum değiştiyse iz bırakır ve süresi dolanları toplar. Zaman için dünya saatini kullan (`world.getTotalTime()`), duvar saatini değil; sunucu takılırsa süreler de onunla birlikte kayar.

Sahiplenme: iki oyuncunun izi aynı bloktan geçerse ikincisi birincinin iz bloğunu "özgün" diye kaydeder ve iz kalıcı olur. Çözüm ortak bir tablodur; anahtar boyut ve konumdur.

```javascript
function anahtar(boyut, x, y, z) { return boyut + ":" + x + ":" + y + ":" + z; }

var sahipler = mappet.get("iz_sahipler");       // java.util.HashMap

if (sahipler.get(anahtar(boyut, x, y, z)) != null) return;      // zaten iz var, dokunma

sahipler.put(anahtar(boyut, x, y, z), ad);
```

Tablonun kurulumu için bkz. [geçici bellek](../veri-saklama/gecici-bellek.md).

Kırılma koruması: iz bloğu kırılırsa oyuncu blok kazanır ve geri koyma bozulur. Script `block_break` tetikleyicisine bağlı bir işlevle kırmayı iptal eder:
