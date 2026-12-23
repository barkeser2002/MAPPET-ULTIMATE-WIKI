# Işın izleme
slug: isin-izle
seviye: zor
bolum: Dünya işleri
sure: 15
simge: arrow
ozet: Gözden çıkan ışınla bakılan bloğu, yüzünü ve varlığı bul; sonra oyuncuyu duvara çeken bir kanca yap.
hedef: Oyuncunun nereye baktığını bulacak, boş sonucu ayıracak ve kancalı bir ok yazacaksın.

Kancalı ok fırlatmak istiyorsun: oyuncu nereye **bakıyorsa** kanca oraya saplansın. Bunun için scriptin bir soruyu cevaplaması gerekir: "Gözünden dümdüz bir çizgi çeksem ilk neye çarpar?"

Lazerli metre böyle çalışır. Düğmesine basarsın, ışık ilk engelde durur, cihaz orayı söyler. Mappet'teki adı **ray trace**, yani ışın izleme.

## Nereye bakıyorsun?
ortam: {"yaw": 1, "tetik": "sagtik", "elde": "blaze_rod", "doldur": [["stonebrick", -2, 64, 8, 2, 67, 8]], "varliklar": [["zombie", 4.5, 6.5]]}
bravo: Aynı ışın üç ayrı cevap verdi ve sen üçünü de karşıladın.

`p.rayTrace(32)` gözünden 32 blokluk bir ışın çıkarır ve bir **sonuç** verir. Sonuca üç soru sorarsın:

- `iz.isBlock()`: bloğa çarptı. Yeri `iz.getBlock()` içindedir.
- `iz.isEntity()`: varlığa çarptı. Kendisi `iz.getEntity()` içindedir.
- `iz.isMissed()`: menzil bitti, hiçbir şeye çarpmadı.

Aradaki varlıklar önemli değilse `rayTraceBlock` kullanırsın: o yalnız blokları görür, zombinin içinden geçip arkasındaki duvarı söyler.

```gorev
Script yalnız bloğu yazıyor. Varlıkta `Varlık: minecraft:zombie` gibi kimliğini, boşlukta `Menzilde bir şey yok.` yaz.
```

```adimlar
1. Ekranda sağ tıkla: ışın yeşil çizilir ve blok yazılır. Fareyi sürükleyip göğe ve zombiye de bak.
2. `if` bloğunun altına `else if (iz.isEntity())` ekle, içinde `iz.getEntity().getEntityId()` yaz.
3. En sona `else` ekle ve boşluk mesajını yaz.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        iz = p.rayTrace(32);

    if (iz.isBlock())
    {
        var v = iz.getBlock();

        p.send("Blok: " + c.getWorld().getBlock(v.x, v.y, v.z).getBlockId());
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        iz = p.rayTrace(32);

    if (iz.isBlock())
    {
        var v = iz.getBlock();

        p.send("Blok: " + c.getWorld().getBlock(v.x, v.y, v.z).getBlockId());
    }
    else if (iz.isEntity())
    {
        p.send("Varlık: " + iz.getEntity().getEntityId());
    }
    else
    {
        p.send("Menzilde bir şey yok.");
    }
}
```

```ipucu
Varlık dalı: `else if (iz.isEntity()) { p.send("Varlık: " + iz.getEntity().getEntityId()); }`
```

```ipucu
Üçüncü durum için koşul gerekmez, `else` yeter: blok değilse ve varlık değilse ışın boşa gitmiştir.
```

```denetim
dene("Duvara bakınca blok", function (d) { d.bak(0.5, 65.5, 8); d.calistir(); d.olsun(d.gordu("blok: minecraft:stonebrick"), "Duvara bakınca \"Blok: minecraft:stonebrick\" yazmalı."); });
dene("Zombiye bakınca varlık", function (d) { d.bak(4.5, 65, 6.5); d.calistir(); d.olsun(d.gordu("varlik: minecraft:zombie"), "Zombiye bakınca \"Varlık: minecraft:zombie\" yazmalı, sohbette \"" + (d.sohbet()[0] || "") + "\" yazıyor."); });
dene("Göğe bakınca boş", function (d) { d.bak(0.5, 90, 4); d.calistir(); d.olsun(d.gordu("bir sey yok"), "Göğe bakınca \"Menzilde bir şey yok.\" yazmalı, sohbette \"" + (d.sohbet()[0] || "") + "\" yazıyor."); });
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        iz = p.rayTrace(32);

    if (iz.isBlock())
    {
        var v = iz.getBlock();

        p.send("Blok: " + c.getWorld().getBlock(v.x, v.y, v.z).getBlockId());
    }
    else
    {
        p.send("Varlık: " + iz.getEntity().getEntityId());
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        iz = p.rayTrace(32);

    if (!iz)
    {
        p.send("Menzilde bir şey yok.");
        return;
    }

    if (iz.isEntity())
    {
        p.send("Varlık: " + iz.getEntity().getEntityId());
        return;
    }

    var v = iz.getBlock();

    p.send("Blok: " + c.getWorld().getBlock(v.x, v.y, v.z).getBlockId());
}
```

```baska
function main(c)
{
    var p = c.getSubject(),
        iz = p.rayTrace(32);

    if (iz.isMissed())
    {
        p.send("Menzilde bir şey yok.");
        return;
    }

    if (iz.isEntity())
    {
        p.send("Varlık: " + iz.getEntity().getEntityId());
        return;
    }

    var v = iz.getBlock();

    p.send("Blok: " + c.getWorld().getBlock(v.x, v.y, v.z).getBlockId());
}
```

## Boş ışın da bir yer söyler
ortam: {"tetik": "sagtik", "elde": "blaze_rod", "pitch": -35, "doldur": [["stonebrick", -2, 64, 8, 2, 67, 8]], "varliklar": [["zombie", 4.5, 6.5]]}
bravo: Script artık yalnız gerçek bir bloğa dokunuyor.

Buradaki tuzak sinsidir, çünkü hata vermez. Işın hiçbir şeye çarpmasa bile `getBlock()` bir yer döndürür: menzilin sonundaki **hava bloğu**. Kancan gökyüzüne saplanır, altının havada belirir.

Varlığa çarpan ışında da `getBlock()` doludur: varlığın durduğu hava bloğu. Bir durumda ise tamamen boştur: ışın başladığı bloktan hiç çıkmadıysa `null` gelir ve script hata verir.

Üçünün de çaresi aynı: bloğu okumadan önce `isBlock()` diye sor.

```gorev
Asa, bakılan bloğu altına çeviriyor. Yalnız gerçekten bir **bloğa** bakılıyorsa çevirsin. Boşlukta ve zombide `Bir bloğa bak.` yazsın, hiçbir blok koymasın.
```

```adimlar
1. Sağ tıkla: göğe bakıyorsun ama havada altın belirdi.
2. `getBlock()` satırının üstüne `isBlock()` denetimi koy.
3. Blok değilse mesajı yaz ve `return` et.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        iz = p.rayTrace(12),
        altin = mappet.createBlockState("minecraft:gold_block", 0);

    var v = iz.getBlock();

    c.getWorld().setBlock(altin, v.x, v.y, v.z);
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        iz = p.rayTrace(12),
        altin = mappet.createBlockState("minecraft:gold_block", 0);

    if (!iz.isBlock())
    {
        p.send("§7Bir bloğa bak.");
        return;
    }

    var v = iz.getBlock();

    c.getWorld().setBlock(altin, v.x, v.y, v.z);
}
```

```ipucu
`if (!iz.isBlock()) { p.send("§7Bir bloğa bak."); return; }`
```

```ipucu
`isMissed()` tek başına yetmez: zombiye çarpan ışın "boş" değildir ama ortada blok da yoktur.
```

```denetim
dene("Duvar altın oluyor", function (d) { d.bak(0.5, 65.5, 8); d.calistir(); d.olsun(d.blok(0, 65, 8) === "gold_block", "Bakılan taş altına dönmeli, orada " + d.blok(0, 65, 8) + " var."); });
dene("Boşlukta blok konmuyor", function (d) { d.bak(0.5, 80, 6); d.calistir(); d.olsun(d.olay("blok").length === 0, "Göğe bakılırken havaya blok kondu. Işın boşa gitse de getBlock bir yer döndürür."); d.olsun(d.gordu("bir bloga bak"), "\"Bir bloğa bak.\" yazmalı."); });
dene("Zombinin içine blok konmuyor", function (d) { d.bak(4.5, 65, 6.5); d.calistir(); d.olsun(d.olay("blok").length === 0, "Zombiye bakılırken onun durduğu yere blok kondu. isBlock ile sor."); d.olsun(d.gordu("bir bloga bak"), "Zombide de \"Bir bloğa bak.\" yazmalı."); });
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        iz = p.rayTrace(12),
        altin = mappet.createBlockState("minecraft:gold_block", 0),
        v = iz.getBlock();

    if (v === null)
    {
        p.send("§7Bir bloğa bak.");
        return;
    }

    c.getWorld().setBlock(altin, v.x, v.y, v.z);
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        iz = p.rayTrace(12),
        altin = mappet.createBlockState("minecraft:gold_block", 0);

    if (iz.isMissed())
    {
        p.send("§7Bir bloğa bak.");
        return;
    }

    var v = iz.getBlock();

    c.getWorld().setBlock(altin, v.x, v.y, v.z);
}
```

## Hangi yüz?
ortam: {"tetik": "sagtik", "elde": "glowstone", "doldur": [["stonebrick", -2, 64, 7, 2, 67, 7]]}
bravo: Işık taşı her zaman baktığın yüzün önünde duruyor. Kancanın saplanacağı yer de tam orası.

Kanca bloğun **içine** değil, sana bakan **yüzüne** saplanmalı. Mappet sana yüzün adını vermez. Onu vuruş noktasından bulursun.

`iz.getHitPosition()` ışının değdiği ondalıklı noktadır ve tam bloğun yüzeyindedir. Bu noktayı doğrudan `Math.floor` ile yuvarlarsan bazen bloğun içine, bazen önüne düşersin; hangi yöne baktığına göre değişir. Çözüm: noktadan göze doğru **bir parmak geri gel**, sonra yuvarla.

```javascript
Math.floor(n.x - yon.x * 0.01)
```

Çıkan yer yüzün önündeki boş bloktur. `onu.y`, bloğun `y` değerinden büyükse üst yüze, küçükse alt yüze bakıyorsundur.

```gorev
`onundeki` fonksiyonunu düzelt: noktadan göze doğru `0.01` geri gelsin. Sonra `Yüz: üst`, `Yüz: alt` ya da `Yüz: yan` yaz.
```

```adimlar
1. Sağ tıkla: ışık taşı duvarın önüne değil, duvarın içine kondu.
2. `onundeki` içinde üç satırdan da `yon.x * 0.01`, `yon.y * 0.01`, `yon.z * 0.01` çıkar.
3. `main` sonunda `o.y` ile `v.y` değerini karşılaştır, yüzü yaz.
```

```baslangic
function onundeki(p, iz)
{
    var n = iz.getHitPosition(),
        yon = p.getLook();

    return {
        x: Math.floor(n.x),
        y: Math.floor(n.y),
        z: Math.floor(n.z)
    };
}

function main(c)
{
    var p = c.getSubject(),
        iz = p.rayTraceBlock(16),
        isik = mappet.createBlockState("minecraft:glowstone", 0);

    if (!iz.isBlock()) return;

    var v = iz.getBlock(),
        o = onundeki(p, iz);

    c.getWorld().setBlock(isik, o.x, o.y, o.z);
}
```

```cozum
function onundeki(p, iz)
{
    var n = iz.getHitPosition(),
        yon = p.getLook();

    return {
        x: Math.floor(n.x - yon.x * 0.01),
        y: Math.floor(n.y - yon.y * 0.01),
        z: Math.floor(n.z - yon.z * 0.01)
    };
}

function main(c)
{
    var p = c.getSubject(),
        iz = p.rayTraceBlock(16),
        isik = mappet.createBlockState("minecraft:glowstone", 0);

    if (!iz.isBlock()) return;

    var v = iz.getBlock(),
        o = onundeki(p, iz),
        yuz = "yan";

    if (o.y > v.y) yuz = "üst";
    if (o.y < v.y) yuz = "alt";

    c.getWorld().setBlock(isik, o.x, o.y, o.z);
    p.send("Yüz: " + yuz);
}
```

```ipucu
`x: Math.floor(n.x - yon.x * 0.01),` satırının aynısı y ve z için de gerekir.
```

```ipucu
Yüz: `var yuz = "yan";` ile başla. `o.y > v.y` ise `"üst"`, `o.y < v.y` ise `"alt"` yap.
```

```denetim
dene("Duvarın önüne konuyor", function (d) { d.bak(0.5, 65.5, 7); d.calistir(); d.olsun(d.blok(0, 65, 7) === "stonebrick", "Işık taşı duvardaki taşın yerine geçti. Vuruş noktasından göze doğru 0.01 geri gel."); d.olsun(d.blok(0, 65, 6) === "glowstone", "Işık taşı duvarın sana bakan yüzünün önünde olmalı."); d.olsun(d.gordu("yuz: yan"), "Duvarın önünden bakınca \"Yüz: yan\" yazmalı."); });
dene("Öteki yandan da doğru", function (d) { d.bak(0.5, 65.5, 8); d.calistir(); d.olsun(d.blok(0, 65, 8) === "glowstone" && d.blok(0, 65, 7) === "stonebrick", "Duvara arkadan bakınca ışık taşı arka yüzün önüne konmalı."); }, { konum: [0.5, 14.5] });
dene("Yere bakınca üstüne konuyor", function (d) { d.bak(0.5, 64, 3.5); d.calistir(); d.olsun(d.blok(0, 63, 3) === "grass", "Çimen bloğunun yerine ışık taşı geçti. Geri gelme y için de gerekli."); d.olsun(d.blok(0, 64, 3) === "glowstone", "Yere bakınca ışık taşı yerin üstüne konmalı."); d.olsun(d.gordu("yuz: ust"), "Yere bakınca \"Yüz: üst\" yazmalı."); });
dene("Tavana ve yan duvara da konuyor", function (d) {
  d.bak(0.5, 68, 1.5); d.calistir(); d.olsun(d.blok(0, 68, 1) === "stonebrick" && d.blok(0, 67, 1) === "glowstone", "Tavana bakınca ışık taşı tavanın altına konmalıydı."); d.olsun(d.gordu("yuz: alt"), "Tavana bakınca \"Yüz: alt\" yazmalı, \"" + d.sonMesaj() + "\" yazdı.");
  d.temizle(); d.bak(4, 65.5, 1.5); d.calistir(); d.olsun(d.blok(4, 65, 1) === "stonebrick" && d.blok(3, 65, 1) === "glowstone", "Doğudaki duvara bakınca ışık taşı duvarın önüne, x 3'e konmalıydı. Geri gelme x için de gerekli."); d.olsun(d.gordu("yuz: yan"), "Yan duvara bakınca \"Yüz: yan\" yazmalı, \"" + d.sonMesaj() + "\" yazdı.");
}, { doldur: [["stonebrick", -1, 68, 0, 1, 68, 2], ["stonebrick", 4, 64, 0, 4, 67, 3]] });
```

```yanlis
function onundeki(p, iz)
{
    var v = iz.getBlock();

    return { x: v.x, y: v.y + 1, z: v.z };
}

function main(c)
{
    var p = c.getSubject(),
        iz = p.rayTraceBlock(16),
        isik = mappet.createBlockState("minecraft:glowstone", 0);

    if (!iz.isBlock()) return;

    var o = onundeki(p, iz);

    c.getWorld().setBlock(isik, o.x, o.y, o.z);
    p.send("Yüz: üst");
}
```

```yanlis
function onundeki(p, iz)
{
    var n = iz.getHitPosition(),
        yon = p.getLook();

    return {
        x: Math.floor(n.x + yon.x * 0.01),
        y: Math.floor(n.y + yon.y * 0.01),
        z: Math.floor(n.z + yon.z * 0.01)
    };
}

function main(c)
{
    var p = c.getSubject(),
        iz = p.rayTraceBlock(16),
        isik = mappet.createBlockState("minecraft:glowstone", 0);

    if (!iz.isBlock()) return;

    var v = iz.getBlock(),
        o = onundeki(p, iz),
        yuz = o.y > v.y ? "üst" : o.y < v.y ? "alt" : "yan";

    c.getWorld().setBlock(isik, o.x, o.y, o.z);
    p.send("Yüz: " + yuz);
}
```

```baska
function onundeki(p, iz)
{
    var n = iz.getHitPosition(),
        yon = p.getLook(),
        geri = 0.05;

    return { x: Math.floor(n.x - yon.x * geri), y: Math.floor(n.y - yon.y * geri), z: Math.floor(n.z - yon.z * geri) };
}

function main(c)
{
    var p = c.getSubject(),
        iz = p.rayTraceBlock(16);

    if (!iz.isBlock()) return;

    var fark = onundeki(p, iz).y - iz.getBlock().y,
        o = onundeki(p, iz);

    c.getWorld().setBlock(mappet.createBlockState("minecraft:glowstone", 0), o.x, o.y, o.z);
    p.send("Yüz: " + (fark > 0 ? "üst" : fark < 0 ? "alt" : "yan"));
}
```

## Işın neden çimende durabilir?

Ormanda kancanı ağaca fırlattın, oysa script "minecraft:tallgrass" diyor. Uzun çimenin içinden yürüyüp geçebiliyorsun. Işın neden orada durdu?

```secenek
- [x] Işın, seçebildiğin her blokta durur. :: Doğru. Oyunda nişan alınca çerçevesi çıkan her blok ışını keser: çimen, çiçek, meşale, levha. İçinden yürünebilmesi önemli değildir.
- [ ] Çimenin çarpışma kutusu vardır. :: Yok, olsaydı içinden geçemezdin. rayTrace çarpışma kutusuna değil seçim kutusuna bakar.
- [ ] Çimen varlık sayılır. :: Çimen bir bloktur. Bu yüzden isBlock() doğru der ve seni daha çok şaşırtır.
```

## Kendi ışının
ortam: {"tetik": "sagtik", "elde": "blaze_rod", "doldur": [["stonebrick", -2, 64, 9, 2, 68, 9], ["grass", -2, 64, 4, 2, 64, 4], ["tallgrass", -2, 65, 4, 2, 65, 4, 1]]}
bravo: Işının çimenin arasından geçip duvara vardı. Kuralı artık sen koyuyorsun.

Neyin ışını keseceğine sen karar vermek istiyorsan ışını kendin yürütürsün. Gözden başla, bakış yönünde **çeyrek blok** ilerle, durduğun bloğa sor: "İçinden geçilir mi?"

`getLook()` bir blok uzunluğunda bir ok verir. Onu `u` ile çarpınca gözden `u` blok ötedeki noktayı bulursun. `hasCollision(dunya, x, y, z)` bloğun çarpışma kutusu varsa `true` döner: taşta var, çimende ve havada yok.

Bu yolun bir hediyesi daha var. Çarpmadan **bir önceki** adım, yüzün önündeki boş bloktur; geri gelme hesabına gerek kalmaz.

```gorev
`bakilanBlok` havadan başka her şeyde duruyor, çimene takılıyor. Yalnız çarpışma kutusu olan blokta dursun. Hiçbir şey yoksa `main` hata vermesin, `Menzilde duvar yok.` yazsın.
```

```adimlar
1. Sağ tıkla: cevap `minecraft:tallgrass`. Duvar ise arkada.
2. `if` koşulunu `dunya.getBlock(x, y, z).hasCollision(dunya, x, y, z)` yap.
3. `main` içinde `b` boşsa mesajı yaz ve `return` et.
```

```baslangic
function bakilanBlok(c, p, menzil)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        dunya = c.getWorld(),
        onu = null;

    for (var u = 0; u < menzil; u += 0.25)
    {
        var x = Math.floor(k.x + yon.x * u),
            y = Math.floor(k.y + p.getEyeHeight() + yon.y * u),
            z = Math.floor(k.z + yon.z * u);

        if (!dunya.getBlock(x, y, z).isAir())
        {
            return { x: x, y: y, z: z, onu: onu };
        }

        onu = { x: x, y: y, z: z };
    }

    return null;
}

function main(c)
{
    var p = c.getSubject(),
        b = bakilanBlok(c, p, 24);

    p.send(c.getWorld().getBlock(b.x, b.y, b.z).getBlockId() + ", z = " + b.z);
}
```

```cozum
function bakilanBlok(c, p, menzil)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        dunya = c.getWorld(),
        onu = null;

    for (var u = 0; u < menzil; u += 0.25)
    {
        var x = Math.floor(k.x + yon.x * u),
            y = Math.floor(k.y + p.getEyeHeight() + yon.y * u),
            z = Math.floor(k.z + yon.z * u);

        if (dunya.getBlock(x, y, z).hasCollision(dunya, x, y, z))
        {
            return { x: x, y: y, z: z, onu: onu };
        }

        onu = { x: x, y: y, z: z };
    }

    return null;
}

function main(c)
{
    var p = c.getSubject(),
        b = bakilanBlok(c, p, 24);

    if (!b)
    {
        p.send("Menzilde duvar yok.");
        return;
    }

    p.send(c.getWorld().getBlock(b.x, b.y, b.z).getBlockId() + ", z = " + b.z);
}
```

```ipucu
Koşul: `if (dunya.getBlock(x, y, z).hasCollision(dunya, x, y, z))`
```

```ipucu
Fonksiyon bir şey bulamazsa `null` döndürüyor. `null` içinden `x` okunamaz: önce `if (!b)` diye bak.
```

```denetim
dene("Çimenin arkasını buluyor", function (d) { d.bak(0.5, 65.6, 9); d.calistir(); d.olsun(!d.gordu("tallgrass"), "Işın hâlâ çimende duruyor. isAir yerine hasCollision ile sor."); d.olsun(d.gordu("minecraft:stonebrick, z = 9"), "Çimenin arkasındaki duvar bulunmalı: \"minecraft:stonebrick, z = 9\"."); });
dene("Boşlukta hata yok", function (d) { d.bak(0.5, 95, 4); d.calistir(); d.olsun(d.gordu("duvar yok"), "Göğe bakınca \"Menzilde duvar yok.\" yazmalı."); });
dene("Yer de bir engel", function (d) { d.bak(0.5, 64, 2.5); d.calistir(); d.olsun(d.gordu("minecraft:grass, z = 2"), "Ayağının önüne bakınca çimen bloğunu (minecraft:grass) bulmalı, sohbette \"" + (d.sohbet()[0] || "") + "\" yazıyor."); });
```

```yanlis
function bakilanBlok(c, p, menzil)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        dunya = c.getWorld(),
        onu = null;

    for (var u = 0; u < menzil; u += 0.25)
    {
        var x = Math.floor(k.x + yon.x * u),
            y = Math.floor(k.y + p.getEyeHeight() + yon.y * u),
            z = Math.floor(k.z + yon.z * u);

        if (dunya.getBlock(x, y, z).hasCollision(dunya, x, y, z))
        {
            return { x: x, y: y, z: z, onu: onu };
        }

        onu = { x: x, y: y, z: z };
    }

    return null;
}

function main(c)
{
    var p = c.getSubject(),
        b = bakilanBlok(c, p, 24);

    p.send(c.getWorld().getBlock(b.x, b.y, b.z).getBlockId() + ", z = " + b.z);
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        iz = p.rayTraceBlock(24);

    if (!iz.isBlock())
    {
        p.send("Menzilde duvar yok.");
        return;
    }

    var b = iz.getBlock();

    p.send(c.getWorld().getBlock(b.x, b.y, b.z).getBlockId() + ", z = " + b.z);
}
```

Bedelini bil: 24 blokluk bir ışın 96 kez `getBlock` çağırır. Tek tıklamada sorun değil. Her tick, her oyuncu için çalıştıracaksan menzili kıs ya da seyrek çalıştır.

## Kancalı ok
ortam: {"tetik": "sagtik", "elde": "arrow", "pitch": -14, "doldur": [["stonebrick", -2, 64, 12, 2, 71, 12], ["grass", -2, 64, 4, 2, 64, 4], ["tallgrass", -2, 65, 4, 2, 65, 4, 1]]}
bravo: Kanca saplandı, ip gerildi, sen duvardasın. Işın, yüz ve hareket tek güçte birleşti.

Işının nereye varacağını biliyorsun. Geriye oyuncuyu oraya çekmek kaldı. `setMotion` oyuncuya bir **itiş** verir; tek itiş yolda söner, o yüzden her tick yeniden verirsin.

İki kural var:

- İtiş uzaklık kadar olmamalı. Fark 12 blokken `setMotion(dx, dy, dz)` yazarsan oyuncu tek tickte 12 blok uçar ve duvarın içinden geçer. Farkı uzaklığa böl, sonra `HIZ` ile çarp: yön kalır, hız hep aynı olur.
- Çekiş bir gün bitmeli. Oyuncu bir köşeye takılırsa hedefe hiç varamaz. `kalan` sayacı bunun içindir.

```gorev
`cek` fonksiyonunu tamamla: oyuncuyu `h` noktasına her tick `HIZ` ile çeksin. 1,2 bloktan yakınsa ya da `kalan` bittiyse dursun.
```

```adimlar
1. `cek` içinde oyuncunun yerinden `h` noktasına farkı (`dx`, `dy`, `dz`) ve uzaklığı hesapla.
2. `uzak < 1.2` ya da `kalan <= 0` ise `return` et.
3. `p.setMotion(dx / uzak * HIZ, ...)` ile itiş ver, `ip(c, p, h)` ile ipi çiz.
4. `c.scheduleScript(0, ...)` içinde `kalan - 1` ile yeniden çağır.
```

```baslangic
var MENZIL = 24,
    HIZ = 0.8,
    EN_COK = 60;

function bakilanBlok(c, p, menzil)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        dunya = c.getWorld(),
        onu = null;

    for (var u = 0; u < menzil; u += 0.25)
    {
        var x = Math.floor(k.x + yon.x * u),
            y = Math.floor(k.y + p.getEyeHeight() + yon.y * u),
            z = Math.floor(k.z + yon.z * u);

        if (dunya.getBlock(x, y, z).hasCollision(dunya, x, y, z))
        {
            return { x: x, y: y, z: z, onu: onu };
        }

        onu = { x: x, y: y, z: z };
    }

    return null;
}

function ip(c, p, h)
{
    var k = p.getPosition(),
        tur = mappet.getParticleType("crit");

    for (var i = 0; i <= 20; i++)
    {
        var o = i / 20;

        c.getWorld().spawnParticles(tur, true, k.x + (h.x - k.x) * o, k.y + 1 + (h.y - k.y) * o, k.z + (h.z - k.z) * o, 1, 0, 0, 0, 0);
    }
}

function cek(c, p, h, kalan)
{
    ip(c, p, h);
}

function main(c)
{
    var p = c.getSubject(),
        blok = bakilanBlok(c, p, MENZIL);

    if (!blok || !blok.onu)
    {
        p.send("§7Kanca boşa gitti.");
        return;
    }

    cek(c, p, { x: blok.onu.x + 0.5, y: blok.onu.y, z: blok.onu.z + 0.5 }, EN_COK);
}
```

```cozum
var MENZIL = 24,
    HIZ = 0.8,
    EN_COK = 60;

function bakilanBlok(c, p, menzil)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        dunya = c.getWorld(),
        onu = null;

    for (var u = 0; u < menzil; u += 0.25)
    {
        var x = Math.floor(k.x + yon.x * u),
            y = Math.floor(k.y + p.getEyeHeight() + yon.y * u),
            z = Math.floor(k.z + yon.z * u);

        if (dunya.getBlock(x, y, z).hasCollision(dunya, x, y, z))
        {
            return { x: x, y: y, z: z, onu: onu };
        }

        onu = { x: x, y: y, z: z };
    }

    return null;
}

function ip(c, p, h)
{
    var k = p.getPosition(),
        tur = mappet.getParticleType("crit");

    for (var i = 0; i <= 20; i++)
    {
        var o = i / 20;

        c.getWorld().spawnParticles(tur, true, k.x + (h.x - k.x) * o, k.y + 1 + (h.y - k.y) * o, k.z + (h.z - k.z) * o, 1, 0, 0, 0, 0);
    }
}

function cek(c, p, h, kalan)
{
    var k = p.getPosition(),
        dx = h.x - k.x,
        dy = h.y - k.y,
        dz = h.z - k.z,
        uzak = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (uzak < 1.2 || kalan <= 0) return;

    p.setMotion(dx / uzak * HIZ, dy / uzak * HIZ, dz / uzak * HIZ);
    ip(c, p, h);

    c.scheduleScript(0, function (c2) { cek(c2, p, h, kalan - 1); });
}

function main(c)
{
    var p = c.getSubject(),
        blok = bakilanBlok(c, p, MENZIL);

    if (!blok || !blok.onu)
    {
        p.send("§7Kanca boşa gitti.");
        return;
    }

    cek(c, p, { x: blok.onu.x + 0.5, y: blok.onu.y, z: blok.onu.z + 0.5 }, EN_COK);
}
```

```ipucu
Uzaklık: `Math.sqrt(dx * dx + dy * dy + dz * dz)`. İtiş: `p.setMotion(dx / uzak * HIZ, dy / uzak * HIZ, dz / uzak * HIZ);`
```

```ipucu
Sonraki tick: `c.scheduleScript(0, function (c2) { cek(c2, p, h, kalan - 1); });`
```

```denetim
dene("Oyuncu duvara varıyor", function (d) { d.bak(0.5, 68.5, 12); d.calistir(); var en = 99; for (var i = 0; i < 60; i++) { d.bekle(1); en = Math.min(en, Math.hypot(d.ben.x - 0.5, d.ben.y - 68, d.ben.z - 11.5)); } d.olsun(en < 1.6, "Oyuncu kancanın önüne varmadı; en yakın " + en.toFixed(1) + " blok kaldı. Her tick yeniden itiş ver."); });
dene("Duvarın içinden geçmiyor", function (d) { d.bak(0.5, 68.5, 12); d.calistir(); var enHiz = 0, once = d.ben.z; for (var i = 0; i < 60; i++) { d.bekle(1); enHiz = Math.max(enHiz, Math.abs(d.ben.z - once)); once = d.ben.z; } d.olsun(d.ben.z < 12, "Oyuncu duvarın öteki yanına geçti. Farkı uzaklığa böl, sonra HIZ ile çarp."); d.olsun(enHiz <= 1, "Oyuncu bir tickte " + enHiz.toFixed(1) + " blok uçtu. Hız HIZ kadar olmalı."); });
dene("Takılan oyuncu bırakılıyor", function (d) { d.bak(0.5, 68.5, 12); d.calistir(); for (var i = 0; i < 130; i++) { d.bekle(1); d.ben.x = 0.5; d.ben.y = 64; d.ben.z = 3; } d.olsun(d.ortam.kuyruk.length === 0, "Oyuncu bir yere takıldı ve altı saniye sonra hâlâ çekiliyor. kalan sayacı bitince dur."); });
dene("Boşa giden kanca", function (d) { d.bak(0.5, 95, 6); d.calistir(); d.bekle(5); d.olsun(d.gordu("bosa gitti") && Math.abs(d.ben.z - 0.5) < 0.1, "Göğe atılan kanca oyuncuyu çekmemeli."); });
dene("Yana da aynı hızla çekiyor", function (d) { d.bak(12, 68.5, 8.5); d.calistir(); var en = 99, x = d.ben.x, z = d.ben.z, enHiz = 0; for (var i = 0; i < 60; i++) { d.bekle(1); enHiz = Math.max(enHiz, Math.hypot(d.ben.x - x, d.ben.z - z)); x = d.ben.x; z = d.ben.z; en = Math.min(en, Math.hypot(x - 11.5, d.ben.y - 68, z - 8.5)); } d.olsun(en < 1.6, "Doğudaki duvara atılan kanca oyuncuyu yanına götürmedi; en yakın " + en.toFixed(1) + " blok kaldı. x, y ve z farklarının üçü de gerekli."); d.olsun(enHiz <= 1, "Oyuncu bir tickte " + enHiz.toFixed(1) + " blok uçtu. Farkları uzaklığa böl, sonra HIZ ile çarp."); d.olsun(d.cagri("setMotion") < 45, "Oyuncu kancaya vardıktan sonra da çekilmeye devam etti. 1.2 bloktan yakınsa dur."); }, { doldur: [["stonebrick", 12, 64, 6, 12, 71, 11]] });
dene("Çekiş adım adım", function (d) { d.bak(0.5, 68.5, 12); var z = d.ben.z; d.calistir(); d.bekle(2); d.olsun(Math.abs(d.ben.z - z) < 4, "Oyuncu iki tickte " + Math.abs(d.ben.z - z).toFixed(1) + " blok gitti, yani ışınlandı. setPosition kullanma: her tick p.setMotion ile HIZ kadar it."); d.olsun(d.cagri("setMotion") > 0, "Oyuncu itilmiyor. Çekiş için p.setMotion(x, y, z) çağır."); });
```

```yanlis
var MENZIL = 24,
    HIZ = 0.8,
    EN_COK = 60;

function bakilanBlok(c, p, menzil)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        dunya = c.getWorld(),
        onu = null;

    for (var u = 0; u < menzil; u += 0.25)
    {
        var x = Math.floor(k.x + yon.x * u),
            y = Math.floor(k.y + p.getEyeHeight() + yon.y * u),
            z = Math.floor(k.z + yon.z * u);

        if (dunya.getBlock(x, y, z).hasCollision(dunya, x, y, z))
        {
            return { x: x, y: y, z: z, onu: onu };
        }

        onu = { x: x, y: y, z: z };
    }

    return null;
}

function ip(c, p, h)
{
    var k = p.getPosition(),
        tur = mappet.getParticleType("crit");

    for (var i = 0; i <= 20; i++)
    {
        var o = i / 20;

        c.getWorld().spawnParticles(tur, true, k.x + (h.x - k.x) * o, k.y + 1 + (h.y - k.y) * o, k.z + (h.z - k.z) * o, 1, 0, 0, 0, 0);
    }
}

function cek(c, p, h, kalan)
{
    var k = p.getPosition(),
        dx = h.x - k.x,
        dy = h.y - k.y,
        dz = h.z - k.z,
        uzak = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (uzak < 1.2 || kalan <= 0) return;

    p.setMotion(dx, dy, dz);
    ip(c, p, h);

    c.scheduleScript(0, function (c2) { cek(c2, p, h, kalan - 1); });
}

function main(c)
{
    var p = c.getSubject(),
        blok = bakilanBlok(c, p, MENZIL);

    if (!blok || !blok.onu)
    {
        p.send("§7Kanca boşa gitti.");
        return;
    }

    cek(c, p, { x: blok.onu.x + 0.5, y: blok.onu.y, z: blok.onu.z + 0.5 }, EN_COK);
}
```

```yanlis
var MENZIL = 24,
    HIZ = 0.8,
    EN_COK = 60;

function bakilanBlok(c, p, menzil)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        dunya = c.getWorld(),
        onu = null;

    for (var u = 0; u < menzil; u += 0.25)
    {
        var x = Math.floor(k.x + yon.x * u),
            y = Math.floor(k.y + p.getEyeHeight() + yon.y * u),
            z = Math.floor(k.z + yon.z * u);

        if (dunya.getBlock(x, y, z).hasCollision(dunya, x, y, z))
        {
            return { x: x, y: y, z: z, onu: onu };
        }

        onu = { x: x, y: y, z: z };
    }

    return null;
}

function ip(c, p, h)
{
    var k = p.getPosition(),
        tur = mappet.getParticleType("crit");

    for (var i = 0; i <= 20; i++)
    {
        var o = i / 20;

        c.getWorld().spawnParticles(tur, true, k.x + (h.x - k.x) * o, k.y + 1 + (h.y - k.y) * o, k.z + (h.z - k.z) * o, 1, 0, 0, 0, 0);
    }
}

function cek(c, p, h, kalan)
{
    var k = p.getPosition(),
        dx = h.x - k.x,
        dy = h.y - k.y,
        dz = h.z - k.z,
        uzak = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (uzak < 1.2) return;

    p.setMotion(dx / uzak * HIZ, dy / uzak * HIZ, dz / uzak * HIZ);
    ip(c, p, h);

    c.scheduleScript(0, function (c2) { cek(c2, p, h, kalan - 1); });
}

function main(c)
{
    var p = c.getSubject(),
        blok = bakilanBlok(c, p, MENZIL);

    if (!blok || !blok.onu)
    {
        p.send("§7Kanca boşa gitti.");
        return;
    }

    cek(c, p, { x: blok.onu.x + 0.5, y: blok.onu.y, z: blok.onu.z + 0.5 }, EN_COK);
}
```

```yanlis
var MENZIL = 24,
    HIZ = 0.8,
    EN_COK = 60;

function bakilanBlok(c, p, menzil)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        dunya = c.getWorld(),
        onu = null;

    for (var u = 0; u < menzil; u += 0.25)
    {
        var x = Math.floor(k.x + yon.x * u),
            y = Math.floor(k.y + p.getEyeHeight() + yon.y * u),
            z = Math.floor(k.z + yon.z * u);

        if (dunya.getBlock(x, y, z).hasCollision(dunya, x, y, z))
        {
            return { x: x, y: y, z: z, onu: onu };
        }

        onu = { x: x, y: y, z: z };
    }

    return null;
}

function ip(c, p, h)
{
    var k = p.getPosition(),
        tur = mappet.getParticleType("crit");

    for (var i = 0; i <= 20; i++)
    {
        var o = i / 20;

        c.getWorld().spawnParticles(tur, true, k.x + (h.x - k.x) * o, k.y + 1 + (h.y - k.y) * o, k.z + (h.z - k.z) * o, 1, 0, 0, 0, 0);
    }
}

function cek(c, p, h, kalan)
{
    var k = p.getPosition(),
        dx = h.x - k.x,
        dy = h.y - k.y,
        dz = h.z - k.z,
        uzak = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (uzak < 1.2 || kalan <= 0) return;

    p.setMotion(dx / uzak * HIZ, dy / uzak * HIZ, dz / uzak * HIZ);
    ip(c, p, h);
}

function main(c)
{
    var p = c.getSubject(),
        blok = bakilanBlok(c, p, MENZIL);

    if (!blok || !blok.onu)
    {
        p.send("§7Kanca boşa gitti.");
        return;
    }

    cek(c, p, { x: blok.onu.x + 0.5, y: blok.onu.y, z: blok.onu.z + 0.5 }, EN_COK);
}
```

```baska
var MENZIL = 24,
    HIZ = 0.8,
    EN_COK = 60;

function bakilanBlok(c, p, menzil)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        dunya = c.getWorld(),
        onu = null;

    for (var u = 0; u < menzil; u += 0.25)
    {
        var x = Math.floor(k.x + yon.x * u),
            y = Math.floor(k.y + p.getEyeHeight() + yon.y * u),
            z = Math.floor(k.z + yon.z * u);

        if (dunya.getBlock(x, y, z).hasCollision(dunya, x, y, z))
        {
            return { x: x, y: y, z: z, onu: onu };
        }

        onu = { x: x, y: y, z: z };
    }

    return null;
}

function ip(c, p, h)
{
    var k = p.getPosition(),
        tur = mappet.getParticleType("crit");

    for (var i = 0; i <= 20; i++)
    {
        var o = i / 20;

        c.getWorld().spawnParticles(tur, true, k.x + (h.x - k.x) * o, k.y + 1 + (h.y - k.y) * o, k.z + (h.z - k.z) * o, 1, 0, 0, 0, 0);
    }
}

function cek(c, p, h, kalan)
{
    var k = p.getPosition(),
        uzak = Math.sqrt(Math.pow(h.x - k.x, 2) + Math.pow(h.y - k.y, 2) + Math.pow(h.z - k.z, 2));

    if (uzak >= 1.2 && kalan > 0)
    {
        var o = HIZ / uzak;

        p.setMotion((h.x - k.x) * o, (h.y - k.y) * o, (h.z - k.z) * o);
        ip(c, p, h);
        c.scheduleScript(1, function (c2) { cek(c2, p, h, kalan - 2); });
    }
}

function main(c)
{
    var p = c.getSubject(),
        blok = bakilanBlok(c, p, MENZIL);

    if (!blok || !blok.onu)
    {
        p.send("§7Kanca boşa gitti.");
        return;
    }

    cek(c, p, { x: blok.onu.x + 0.5, y: blok.onu.y, z: blok.onu.z + 0.5 }, EN_COK);
}
```

## Zor hali: nişan tam tutmasa da
ortam: {"tetik": "sagtik", "elde": "arrow", "doldur": [["stonebrick", -5, 64, 7, -4, 67, 7]], "varliklar": [["zombie", 1.6, 9.5], ["cow", -0.1, 5], ["skeleton", -4.5, 9.5]]}
bravo: Tam isabet şart değil, ama duvar arkası da kaçamak değil. İyi hissettiren nişan budur.

Hareketli bir zombiye tam nişan almak zordur. Oyunlar burada yardım eder: ışın çizgi değil, **huni** gibi düşünülür. Huninin içinde nişana en yakın olan seçilir.

"Nişana yakın" uzaklık değil **açı** demektir. Bakış yönün ile hedefe giden yön arasındaki açı ne kadar küçükse o kadar yakınsın. `aci(p, e)` bunu derece olarak hesaplıyor; içindeki matematiği ezberlemen gerekmez.

Son denetim görüş çizgisi. Dünyanın kendi ışını vardır: `dunya.rayTraceBlock(x1, y1, z1, x2, y2, z2)`. Gözden hedefin göğsüne çekersin; ışın boşa giderse arada duvar yoktur.

```gorev
`gorunuyor` ışınla baksın. `hedefBul`, `ACI` dereceden küçük açısı olan ve görünen varlıklardan **açısı en küçük** olanı seçsin.
```

```adimlar
1. `gorunuyor` içinde gözden (`k.y + p.getEyeHeight()`) hedefin göğsüne (`h.y + 1`) `rayTraceBlock` çek, `isMissed()` döndür.
2. `hedefBul` içinde `enAz = ACI` ile başla.
3. Döngüde açıyı hesapla; `enAz` değerinden küçükse **ve** görünüyorsa seç, `enAz` değerini güncelle.
```

```baslangic
var MENZIL = 20,
    ACI = 15;

function aci(p, e)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        h = e.getPosition(),
        dx = h.x - k.x,
        dy = h.y + 1 - k.y - p.getEyeHeight(),
        dz = h.z - k.z,
        uzak = Math.sqrt(dx * dx + dy * dy + dz * dz),
        ortak = (dx * yon.x + dy * yon.y + dz * yon.z) / uzak;

    return Math.acos(Math.max(-1, Math.min(1, ortak))) * 180 / Math.PI;
}

function gorunuyor(c, p, e)
{
    var k = p.getPosition(),
        h = e.getPosition();

    return true;
}

function hedefBul(c, p)
{
    var k = p.getPosition(),
        liste = c.getWorld().getEntities(k.x, k.y, k.z, MENZIL);

    var secilen = null;

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (e.isSame(p) || !e.isLivingBase()) continue;

        secilen = e;
    }

    return secilen;
}

function main(c)
{
    var p = c.getSubject(),
        e = hedefBul(c, p);

    if (!e)
    {
        p.send("§7Hedef yok.");
        return;
    }

    var k = p.getPosition(),
        h = e.getPosition();

    p.send("Kanca: " + e.getEntityId());
    e.setMotion((k.x - h.x) * 0.2, 0.4, (k.z - h.z) * 0.2);
}
```

```cozum
var MENZIL = 20,
    ACI = 15;

function aci(p, e)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        h = e.getPosition(),
        dx = h.x - k.x,
        dy = h.y + 1 - k.y - p.getEyeHeight(),
        dz = h.z - k.z,
        uzak = Math.sqrt(dx * dx + dy * dy + dz * dz),
        ortak = (dx * yon.x + dy * yon.y + dz * yon.z) / uzak;

    return Math.acos(Math.max(-1, Math.min(1, ortak))) * 180 / Math.PI;
}

function gorunuyor(c, p, e)
{
    var k = p.getPosition(),
        h = e.getPosition();

    return c.getWorld().rayTraceBlock(k.x, k.y + p.getEyeHeight(), k.z, h.x, h.y + 1, h.z).isMissed();
}

function hedefBul(c, p)
{
    var k = p.getPosition(),
        liste = c.getWorld().getEntities(k.x, k.y, k.z, MENZIL);

    var secilen = null,
        enAz = ACI;

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (e.isSame(p) || !e.isLivingBase()) continue;

        var a = aci(p, e);

        if (a < enAz && gorunuyor(c, p, e))
        {
            enAz = a;
            secilen = e;
        }
    }

    return secilen;
}

function main(c)
{
    var p = c.getSubject(),
        e = hedefBul(c, p);

    if (!e)
    {
        p.send("§7Hedef yok.");
        return;
    }

    var k = p.getPosition(),
        h = e.getPosition();

    p.send("Kanca: " + e.getEntityId());
    e.setMotion((k.x - h.x) * 0.2, 0.4, (k.z - h.z) * 0.2);
}
```

```ipucu
Görüş: `return c.getWorld().rayTraceBlock(k.x, k.y + p.getEyeHeight(), k.z, h.x, h.y + 1, h.z).isMissed();`
```

```ipucu
Seçim: `var a = aci(p, e);` sonra `if (a < enAz && gorunuyor(c, p, e)) { enAz = a; secilen = e; }`
```

```denetim
dene("Nişana en yakın olan", function (d) { d.bak(1, 65, 9.5); d.calistir(); d.olsun(d.gordu("kanca: minecraft:zombie"), "İnek daha yakında duruyor ama nişan zombiye daha yakın. Uzaklığa değil açıya bak. Sohbette \"" + (d.sohbet()[0] || "") + "\" yazıyor."); });
dene("Duvar arkası seçilmiyor", function (d) { d.bak(-4.5, 65, 9.5); d.calistir(); d.olsun(!d.gordu("skeleton"), "İskelet duvarın arkasında, görünmüyor; yine de seçildi. gorunuyor ışınla bakmalı."); });
dene("Huninin dışı boş", function (d) { d.bak(12, 65, 0.5); d.calistir(); d.olsun(d.gordu("hedef yok"), "Hedeflerin hiçbiri 15 derecenin içinde değil, \"Hedef yok.\" yazmalı."); });
dene("Hedef çekiliyor", function (d) { d.bak(1, 65, 9.5); var z = d.ortam.varliklar[0]; d.calistir(); d.bekle(10); d.olsun(z._.z < 9, "Seçilen zombi sana doğru gelmeli."); });
```

```yanlis
var MENZIL = 20,
    ACI = 15;

function aci(p, e)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        h = e.getPosition(),
        dx = h.x - k.x,
        dy = h.y + 1 - k.y - p.getEyeHeight(),
        dz = h.z - k.z,
        uzak = Math.sqrt(dx * dx + dy * dy + dz * dz),
        ortak = (dx * yon.x + dy * yon.y + dz * yon.z) / uzak;

    return Math.acos(Math.max(-1, Math.min(1, ortak))) * 180 / Math.PI;
}

function gorunuyor(c, p, e)
{
    var k = p.getPosition(),
        h = e.getPosition();

    return c.getWorld().rayTraceBlock(k.x, k.y + p.getEyeHeight(), k.z, h.x, h.y + 1, h.z).isMissed();
}

function hedefBul(c, p)
{
    var k = p.getPosition(),
        liste = c.getWorld().getEntities(k.x, k.y, k.z, MENZIL);

    var secilen = null,
        enAz = MENZIL;

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (e.isSame(p) || !e.isLivingBase()) continue;

        var h = e.getPosition(),
            uzak = Math.sqrt(Math.pow(h.x - k.x, 2) + Math.pow(h.z - k.z, 2));

        if (aci(p, e) < ACI && uzak < enAz && gorunuyor(c, p, e))
        {
            enAz = uzak;
            secilen = e;
        }
    }

    return secilen;
}

function main(c)
{
    var p = c.getSubject(),
        e = hedefBul(c, p);

    if (!e)
    {
        p.send("§7Hedef yok.");
        return;
    }

    var k = p.getPosition(),
        h = e.getPosition();

    p.send("Kanca: " + e.getEntityId());
    e.setMotion((k.x - h.x) * 0.2, 0.4, (k.z - h.z) * 0.2);
}
```

```yanlis
var MENZIL = 20,
    ACI = 15;

function aci(p, e)
{
    var k = p.getPosition(),
        yon = p.getLook(),
        h = e.getPosition(),
        dx = h.x - k.x,
        dy = h.y + 1 - k.y - p.getEyeHeight(),
        dz = h.z - k.z,
        uzak = Math.sqrt(dx * dx + dy * dy + dz * dz),
        ortak = (dx * yon.x + dy * yon.y + dz * yon.z) / uzak;

    return Math.acos(Math.max(-1, Math.min(1, ortak))) * 180 / Math.PI;
}

function hedefBul(c, p)
{
    var k = p.getPosition(),
        liste = c.getWorld().getEntities(k.x, k.y, k.z, MENZIL);

    var secilen = null,
        enAz = ACI;

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (e.isSame(p) || !e.isLivingBase()) continue;

        var a = aci(p, e);

        if (a < enAz)
        {
            enAz = a;
            secilen = e;
        }
    }

    return secilen;
}

function main(c)
{
    var p = c.getSubject(),
        e = hedefBul(c, p);

    if (!e)
    {
        p.send("§7Hedef yok.");
        return;
    }

    var k = p.getPosition(),
        h = e.getPosition();

    p.send("Kanca: " + e.getEntityId());
    e.setMotion((k.x - h.x) * 0.2, 0.4, (k.z - h.z) * 0.2);
}
```

## Kendi oyununda yap

```liste
- Bir eşyaya sağ tıklayınca `rayTrace(32)` sonucunu yazdır, sonra çimene, suya, meşaleye ve bir NPC'ye bak :: Suyun içinden geçer, çimende ve meşalede durur. Kancanı neye takacağına buna göre karar ver.
- `HIZ` değerini 0.5, 0.8 ve 1.2 ile dene :: Fazlası duvara çarpma hissi verir; oyuncu yüksek hızda sunucuyla uyuşmayıp geri çekilebilir.
- Kancayı yüksek bir duvara at ve bırak :: Çekiş bitince düşme hasarı alınır. Durduğu yere ayak basacak bir çıkıntı düşün.
- Kancaya bekleme süresi koy :: Yoksa oyuncular her yere uçarak gider. Şans kutusunda yazdığın bekleme olduğu gibi işe yarar.
```

## Son

- `isBlock()` demeden `getBlock()` okuma: boş ışın da bir yer söyler.
- Yüz, vuruş noktasından göze doğru bir parmak geri gelince bulunur.
- `rayTrace` seçilen her blokta durur; içinden geçileni atlamak için ışını kendin yürüt.
- İyi nişan yardımı açıya bakar, sonra görüş çizgisini sorar.

Kancayla duvarları aştın. Sıradaki derste oyuncuyu daha uzağa, başka bir **boyuta** götürecek ve sağ salim geri getireceksin.
