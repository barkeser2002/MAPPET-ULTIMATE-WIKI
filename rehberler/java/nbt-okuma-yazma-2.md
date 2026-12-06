# Rehber: NBT okuma ve yazma

[← Java sınıfları ve oyun içi nesneler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](nbt-okuma-yazma.md) · [sonraki](nbt-okuma-yazma-3.md)

Varlığın türünü öğrenme ([`npcherobrinewhitegoku.js`](../../root-scripts/npcherobrinewhitegoku/index.md)): API'de mob türünü veren ayrı bir yöntem olmadığı için kayıttaki `id` alanı okunur.

```javascript
function varlikTuru(e)
{
    var nbt = e.getFullData();

    return nbt ? String(nbt.getString("id")) : "";       // "minecraft:zombie"
}

var DUSMANLAR = ["zombie", "skeleton", "creeper", "spider"];

function dusmanMob(e)
{
    var id = varlikTuru(e);

    return id.indexOf("minecraft:") === 0 && DUSMANLAR.indexOf(id.substring(10)) >= 0;
}
```

Varlık verisini değiştirme: kaydı al, değiştir, geri yaz.

```javascript
var veri = mob.getFullData();

veri.setBoolean("NoAI", true);
veri.setBoolean("Silent", true);
mob.setFullData(veri);
```

Kendi verini varlığa iliştirmek için NBT yerine varlığın state'ini kullan (`varlik.getStates()`); daha basittir ve oyunun kendi alanlarıyla çakışmaz.

Java sınıfına inme: sarmalayıcının `getNBTTagCompound()` yöntemi asıl nesneyi verir. Bazı scriptler morph NBT'sini bu nesne üzerinden, karışık adlı yöntemlerle düzenler (`NPCPolat.js`):

```javascript
var ham = mappet.toNBT(morph).getNBTTagCompound();

ham.func_74778_a("Skin", yol);                 // setString
var skin = String(ham.func_74779_i("Skin"));   // getString
```

Aynı iş sarmalayıcıyla daha okunur ve sürümden bağımsızdır: `nbt.setString("Skin", yol)`. Doğrudan erişim yalnızca sarmalayıcıda olmayan bir işlem gerektiğinde anlamlıdır.

Dikkat edilecekler:
