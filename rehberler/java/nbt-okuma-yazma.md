# Rehber: NBT okuma ve yazma

[← Java sınıfları ve oyun içi nesneler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](nbt-okuma-yazma-2.md)

Oyundaki neredeyse her şeyin (varlık, eşya, morph, blok içeriği) bir NBT kaydı vardır. Mappet NBT ile çalışmak için kendi sarmalayıcısını verir; çoğu işte Java sınıfına inmek gerekmez.

Üretme:

```javascript
var bos = mappet.createCompound();
var metinden = mappet.createCompound('{Ad:"Kılıç",Seviye:3,Renkler:[1,2,3]}');
var nesneden = mappet.createCompoundFromJS({ Ad: "Kılıç", Seviye: 3 });
```

Okuma ve yazma, türe göre adlandırılmış yöntemlerle yapılır:

```javascript
var nbt = mappet.createCompound();

nbt.setString("Ad", "Kılıç");
nbt.setInt("Seviye", 3);
nbt.setBoolean("Parlak", true);

if (nbt.has("Ad")) p.send(nbt.getString("Ad"));

var ic = nbt.getCompound("Ic");        // iç içe kayıt
var liste = nbt.getList("Renkler");    // liste

p.send(nbt.stringify());               // metne çevir
```

`keys()` kayıttaki bütün adları verir. `stringify()` saklamak ve göstermek için, `dumpJSON()` JSON isteyen yerler için kullanılır.

Nereden NBT gelir:

- Eşya: `esya.serialize()` bütün eşya, `esya.getData()` yalnızca etiket verisi, bkz. [eşya kaydetme](../envanter/esya-kaydetme.md).
- Morph: `mappet.toNBT(morph)`, bkz. [morph oluşturma](../morph/morph-olusturma.md).
- Varlık: `varlik.getFullData()` oyunun kaydettiği her şey, `varlik.getEntityData()` modların ek verisi.
- Blok içeriği: `world.getTileEntity(x, y, z).getData()`, bkz. [düşen sandık](../bloklar/dusen-sandik.md).
- Arayüz: `ctx.getData()` bileşen değerleri, bkz. [bileşenler](../arayuz/bilesenler.md).

Varlığın türünü öğrenme (`npcherobrinewhitegoku.js`): API'de mob türünü veren ayrı bir yöntem olmadığı için kayıttaki `id` alanı okunur.
