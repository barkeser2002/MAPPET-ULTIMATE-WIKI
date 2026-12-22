# Blok oku ve yaz
slug: blok-oku-ve-yaz
seviye: orta
bolum: Dünya ve bloklar
sure: 5
simge: diamond_pickaxe
ozet: Oyuncunun altındaki bloğu öğren, sonra iç içe iki döngüyle platform kur.
hedef: Dünyadaki tek bir bloğu okuyup değiştirecek, sonra bir alanı döngüyle dolduracaksın.

Minecraft dünyası dev bir ızgaradır. Her bloğun üç sayılık bir adresi vardır: **x** doğu ile batı, **y** yükseklik, **z** güney ile kuzey. Script bu ızgaraya iki emirle dokunur:

```javascript
var w = c.getWorld();

w.getBlock(x, y, z)               // oradaki blok
w.setBlock(blok, x, y, z)         // oraya blok koy
```

Blok adresleri **tam sayıdır**. Oyuncu ise 12,7 gibi kesirli bir yerde durur. Bugünün en önemli satırı bu ikisinin arasındaki köprü.

## Neyin üstünde duruyorum
bravo: Math.floor aşağı yuvarlar, eksi tarafta da doğru bloğu verir.

Kesirli sayıyı olduğu gibi verirsen Mappet virgülden sonrasını **atar**. Artı tarafta sorun yok: 12,7 içindeki blok 12'dir. Eksi tarafta ise yanlış: -2,5 noktası **-3** numaralı bloktadır ama kesir atılınca -2 kalır.

`Math.floor` hep **aşağı** iner, -2,5'i -3 yapar. Bu yüzden koordinatlar her zaman ondan geçer.

```gorev
Oyuncunun ayağının **altındaki** bloğun kimliğini yaz. Üç koordinatı da `Math.floor` ile yuvarla.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        w = c.getWorld(),
        pos = p.getPosition();

    var blok = w.getBlock(pos.x, pos.y, pos.z);

    p.send("Altındaki blok: " + blok.getBlockId());
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        w = c.getWorld(),
        pos = p.getPosition();

    var blok = w.getBlock(Math.floor(pos.x), Math.floor(pos.y) - 1, Math.floor(pos.z));

    p.send("Altındaki blok: " + blok.getBlockId());
}
```

```ipucu
Oyuncunun kendi yeri havadır. Altı bir blok aşağısı: `Math.floor(pos.y) - 1`
```

```yanlis
function main(c)
{
    var p = c.getSubject(), pos = p.getPosition();

    p.send("Altındaki blok: " + c.getWorld().getBlock(pos.x, pos.y - 1, pos.z).getBlockId());
}
```

```denetim
dene("Çimenin üstünde çimen yazıyor", function (d) { d.calistir(); d.olsun(d.gordu("minecraft:grass"), "Çimenin üstünde dururken \"" + d.sonMesaj() + "\" yazdı."); });
dene("Eksi koordinatta da doğru blok", function (d) {
  d.ben.x = -2.5; d.ben.z = -1.5; d.calistir();
  d.olsun(d.gordu("minecraft:gold_block"), "Oyuncu x: -2.5, z: -1.5 noktasında altın bloğun üstünde ama \"" + d.sonMesaj() + "\" yazdı. Koordinatları Math.floor ile yuvarla.");
}, { bloklar: [["gold_block", -3, 63, -2]] });
```

## Platform kur
bravo: Dıştaki döngü satırları, içteki sütunları gezdi. 9 blok, iki satır for.

Yazılacak bloğu önce `mappet.createBlockState` ile hazırlarsın:

```javascript
var altin = mappet.createBlockState("minecraft:gold_block", 0);
```

Bir alanı doldurmak için **iç içe iki döngü** gerekir. Dıştaki x'i, içteki z'yi gezer; içteki döngü dıştakinin **her adımında** baştan döner. Oyuncunun çevresini almak için `-1`den `1`e kadar gideriz.

```gorev
Oyuncunun altına 3'e 3 altın platform döşe. Şu an yalnızca bir sıra döşeniyor.
```

```baslangic
function main(c)
{
    var w = c.getWorld(),
        pos = c.getSubject().getPosition(),
        x = Math.floor(pos.x),
        y = Math.floor(pos.y) - 1,
        z = Math.floor(pos.z);

    var altin = mappet.createBlockState("minecraft:gold_block", 0);

    for (var dx = -1; dx <= 1; dx++)
    {
        w.setBlock(altin, x + dx, y, z);
    }
}
```

```cozum
function main(c)
{
    var w = c.getWorld(),
        pos = c.getSubject().getPosition(),
        x = Math.floor(pos.x),
        y = Math.floor(pos.y) - 1,
        z = Math.floor(pos.z);

    var altin = mappet.createBlockState("minecraft:gold_block", 0);

    for (var dx = -1; dx <= 1; dx++)
    {
        for (var dz = -1; dz <= 1; dz++)
        {
            w.setBlock(altin, x + dx, y, z + dz);
        }
    }
}
```

```ipucu
`setBlock` satırını ikinci bir döngünün içine al: `for (var dz = -1; dz <= 1; dz++)`
```

```ipucu
İçteki döngünün sayacı z'ye eklenir: `z + dz`
```

```denetim
dene("Dokuz blok da altın", function (d) {
  d.calistir(); var n = 0;
  for (var x = -1; x <= 1; x++) for (var z = -1; z <= 1; z++) if (d.blok(x, 63, z) === "gold_block") n++;
  d.olsun(n === 9, "3'e 3 alanda " + n + " altın blok var, 9 olmalı.");
});
dene("Alan taşmıyor", function (d) { d.calistir(); d.olsun(d.olay("blok").length === 9, d.olay("blok").length + " blok değişti, tam 9 olmalıydı."); });
```

## Yalnız kenarlar
bravo: Şartla desen çizdin. Dama tahtası, çerçeve, zikzak: hepsi bu döngünün içindeki bir if.

Aynı iki döngü her deseni çizer. Farkı **içerideki şart** yapar. Kenarda olmak ne demek? `dx` ya da `dz` en uçta demek: 2 ya da -2.

`Math.abs` eksiyi atar: `Math.abs(-2)` da `Math.abs(2)` de 2 verir. Böylece dört kenarı iki soruyla yakalarsın.

```gorev
5'e 5 alanın yalnızca **kenarlarına** taş tuğla koy, içine dokunma.
```

```baslangic
function main(c)
{
    var w = c.getWorld(),
        pos = c.getSubject().getPosition(),
        x = Math.floor(pos.x),
        y = Math.floor(pos.y) - 1,
        z = Math.floor(pos.z);

    var tugla = mappet.createBlockState("minecraft:stonebrick", 0);

    for (var dx = -2; dx <= 2; dx++)
    {
        for (var dz = -2; dz <= 2; dz++)
        {
            w.setBlock(tugla, x + dx, y, z + dz);
        }
    }
}
```

```cozum
function main(c)
{
    var w = c.getWorld(),
        pos = c.getSubject().getPosition(),
        x = Math.floor(pos.x),
        y = Math.floor(pos.y) - 1,
        z = Math.floor(pos.z);

    var tugla = mappet.createBlockState("minecraft:stonebrick", 0);

    for (var dx = -2; dx <= 2; dx++)
    {
        for (var dz = -2; dz <= 2; dz++)
        {
            if (Math.abs(dx) === 2 || Math.abs(dz) === 2)
            {
                w.setBlock(tugla, x + dx, y, z + dz);
            }
        }
    }
}
```

```ipucu
`||` "ya da" demektir. İki sorudan **biri** doğruysa kenardasın.
```

```ipucu
`if (Math.abs(dx) === 2 || Math.abs(dz) === 2)`
```

```denetim
dene("Kenarlar tuğla", function (d) {
  d.calistir(); var n = 0;
  for (var x = -2; x <= 2; x++) for (var z = -2; z <= 2; z++) if ((Math.abs(x) === 2 || Math.abs(z) === 2) && d.blok(x, 63, z) === "stonebrick") n++;
  d.olsun(n === 16, "Kenarda 16 blok olmalı, " + n + " tuğla var.");
});
dene("İçi çimen kaldı", function (d) {
  d.calistir(); var n = 0;
  for (var x = -1; x <= 1; x++) for (var z = -1; z <= 1; z++) if (d.blok(x, 63, z) !== "grass") n++;
  d.olsun(n === 0, "İçerideki " + n + " blok değişmiş.");
});
```

## Son

- Koordinat hep `Math.floor` ile yuvarlanır.
- Bir alan iç içe iki döngü, bir kutu üç döngü ister.
- Deseni döngü değil, içindeki şart çizer.

Düz bir kutuyu doldurmanın kısa yolu da var: `w.fill(blok, x1, y1, z1, x2, y2, z2)`. Ama yazdığın her blok sunucuya iştir; 100'e 100'lük bir alanı tek seferde değiştirmek oyunu takar. Çözümü zor seviyede. Blok adları: [kopya kâğıdı](kopya-kagidi/blok-ve-esya-adlari.md).
