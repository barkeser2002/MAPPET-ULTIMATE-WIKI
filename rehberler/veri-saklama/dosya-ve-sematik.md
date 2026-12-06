# Rehber: Dosyaya yazma ve şematik

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](dosya-ve-sematik-2.md)

State'e sığmayacak kadar büyük veri (blok bölgesi) için iki yol var.

Mappet şematiği: bir bölgeyi bellekte kopyalar, dosyaya kaydeder ve başka yere yapıştırır. `amasyalilokasyon.js` "bölge kopyala / yapıştır" menüsünü bununla yapar.

```javascript
// kopyala: oyuncunun çevresindeki küp
function kopyala(world, p, n, ad)
{
    var pos = p.getPosition();
    var x = Math.floor(pos.x), y = Math.floor(pos.y), z = Math.floor(pos.z);
    var schem = world.createSchematic();

    schem.loadFromWorld(x - n, y - n, z - n, x + n, y + n, z + n).saveToFile(ad);
}

// yapıştır: oyuncunun durduğu yere
function yapistir(world, p, ad, havayiDaKoy)
{
    var pos = p.getPosition();
    var schem = world.createSchematic();

    schem.loadFromFile(ad).place(Math.floor(pos.x), Math.floor(pos.y), Math.floor(pos.z),
        true, havayiDaKoy);   // üzerine yaz, hava bloklarını da koy
}
```

- `createSchematic()` dünyadan alınır ([IScriptWorld](../../api/IScriptWorld/index.md), [IMappetSchematic](../../api/IMappetSchematic/index.md)).
- `loadFromWorld` iki köşe alır, `saveToFile(ad)` şematiği Mappet'in klasörüne yazar.
- `place(x, y, z, üzerineYaz, havayıKoy)`: son iki argüman mevcut blokların değiştirilip değiştirilmeyeceğini ve şematikteki hava bloklarının da yerleştirilip yerleştirilmeyeceğini belirler.

Büyük bölgeyi tek tick'te kopyalamak sunucuyu takar. Script menüde yarıçapı sorar ve en çok 50 blok kabul eder; daha büyük işler için işi tick'lere böl, bkz. [kır ve onar](../bloklar/kir-ve-onar.md).

Şematiğin yanında tutulan ek bilgiyi script hem [geçici belleğe](gecici-bellek.md) hem ayrı bir JSON dosyasına yazar; dosya için Java sınıflarını çağırır:
