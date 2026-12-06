# Rehber: Eşya oluşturma ve verme

[← Eşya ve envanter](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](esya-olusturma-2.md)

Eşya kimlik, adet ve alt türle üretilir:

```javascript
var elmas = mappet.createItem("minecraft:diamond", 3);
var kirmiziYun = mappet.createItem("minecraft:wool", 16, 14);

p.giveItem(elmas);
```

`giveItem` üç değerle daha kullanışlıdır:

```javascript
p.giveItem(esya, true, true);       // ses çal, envanter doluysa yere düşür
```

Son değer `false` olursa ve envanter doluysa eşya kaybolur. Ödül ve satın alma gibi yerlerde her zaman `true` ver.

Ad ve açıklama:

```javascript
var kilic = mappet.createItem("minecraft:diamond_sword");

kilic.setDisplayName("§6Şafak Kılıcı");
kilic.addLore("§7Yalnızca seçilmişler taşır");
kilic.addLore("§8Hasar: +12");
kilic.setUnbreakable(true);
```

Büyü ve diğer özel veriler eşyanın NBT'sinden gelir. En kısa yol eşyayı tümüyle NBT metninden üretmektir:

```javascript
var nbt = '{id:"minecraft:diamond_sword",Count:1b,Damage:0s,'
        + 'tag:{ench:[{id:16s,lvl:5s}],display:{Name:"§6Şafak Kılıcı"}}}';

var esya = mappet.createItemNBT(nbt);

if (esya === null || esya.isEmpty()) { p.send("§cEşya oluşturulamadı"); return; }

p.giveItem(esya, true, true);
```

NBT'yi elle yazmak yerine oyundan al: eşyayı eline al ve metnini yazdır.

```javascript
p.send(p.getMainItem().serialize().stringify());
```

Çıkan metni scriptte sabit olarak kullan. Kullanıcıdan ya da ayardan gelen metni sarmalayıcıyla dene (`DwayneItem.js`):

```javascript
function esyaOlustur(snbt)
{
    try
    {
        var e = mappet.createItem(mappet.createCompound(snbt));

        return (e === null || e === undefined || e.isEmpty()) ? null : e;
    }
    catch (err) { return null; }
}
```
