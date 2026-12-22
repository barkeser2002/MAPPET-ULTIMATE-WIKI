# Sandığa dokun
slug: sandiga-dokun
seviye: orta
bolum: Eşya ve envanter
sure: 13
simge: chest
ozet: Dünyadaki bir sandığın içini oku, rastgele gözlerine ganimet koy, her oyuncuya günde bir kez aç.
hedef: Bir bloğun içindeki eşyalara ulaşacak ve her oyuncuya günde bir kez dolan bir ganimet sandığı yapacaksın.

Zindanın sonuna bir sandık koydun. Oyuncu açınca içi her seferinde başka ganimetle dolsun, ama aynı oyuncu günde ancak bir kez alsın istiyorsun. Bunun için scriptin **sandığın içine** uzanması gerekir.

Bloğun kendisi yalnız "burada bir sandık var" bilgisini taşır; içindekiler orada durmaz. Minecraft bazı blokların yanına ayrı bir kayıt açar: **tile entity**. Bir posta kutusu düşün: kutunun rengi ve yeri blok, içindeki mektuplar tile entity.

## Bu bir kap mı?
ortam: {"tetik": "blok", "tik": [["Sandığa sağ tıkla", 0, 64, 4], ["Levhaya sağ tıkla", 2, 64, 4], ["Taşa sağ tıkla", -2, 64, 4]], "kaplar": [{"id": "chest", "yer": [0, 64, 4], "meta": 2, "ic": {"4": ["bread", 3], "11": "iron_sword"}}, {"id": "standing_sign", "yer": [2, 64, 4], "yazi": ["Depo", "Kapıyı kapat"]}], "bloklar": [["stone", -2, 64, 4]]}
bravo: Üç blok, üç ayrı durum: taşın kaydı yok, levhanın var ama gözü yok, sandığın gözleri var.

Bu dersteki scriptler `block_interact` olayına bağlı: bir oyuncu bir bloğa sağ tıklayınca çalışır. Tıklanan bloğun yeri olayın içinden okunur:

```javascript
var x = c.getValue("x"), y = c.getValue("y"), z = c.getValue("z");
```

Dünyaya iki ayrı soru sorabilirsin:

- `hasTileEntity(x, y, z)`: bu bloğun yanında bir kayıt var mı? Levhada da vardır, yazısı orada durur.
- `hasInventory(x, y, z)`: bu kayıtta **eşya gözleri** var mı? Sandık, fırın, huni ve fırlatıcı "evet" der. Levha "hayır" der. Ender sandığı da "hayır" der, çünkü onun içindekiler blokta değil oyuncuda durur.

`getInventory(x, y, z)` gözleri verir. Kap olmayan yerde ise **boş** (`null`) döner ve bir sonraki satır hata verir.

```gorev
Üç düğmeye de bas: sandıkta çalışan script levhada ve taşta duruyor. Kap olmayan blokta `Burada kap yok.` yazıp dursun.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        dunya = c.getWorld(),
        x = c.getValue("x"),
        y = c.getValue("y"),
        z = c.getValue("z");

    var kap = dunya.getInventory(x, y, z);

    p.send("Bu kapta " + kap.size() + " göz var.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        dunya = c.getWorld(),
        x = c.getValue("x"),
        y = c.getValue("y"),
        z = c.getValue("z");

    if (!dunya.hasInventory(x, y, z))
    {
        p.send("Burada kap yok.");
        return;
    }

    var kap = dunya.getInventory(x, y, z);

    p.send("Bu kapta " + kap.size() + " göz var.");
}
```

```baska
function main(c)
{
    var p = c.getSubject();
    var kap = c.getWorld().getInventory(c.getValue("x"), c.getValue("y"), c.getValue("z"));

    if (kap === null)
    {
        p.send("Burada kap yok.");
        return;
    }

    p.send("Bu kapta " + kap.size() + " göz var.");
}
```

```adimlar
1. **Sandığa sağ tıkla** düğmesine bas: `Bu kapta 27 göz var.` yazar ve sandık açılır.
2. Levhaya tıkla: script `kap.size()` satırında durur, çünkü `kap` boştur.
3. `getInventory` satırından önce `dunya.hasInventory(x, y, z)` sorusunu ekle.
4. Cevap "hayır" ise mesajı yaz ve `return` ile çık.
```

```ipucu
Ünlem "değilse" demektir: `if (!dunya.hasInventory(x, y, z))`
```

```yanlis
function main(c)
{
    var p = c.getSubject(), dunya = c.getWorld();
    var x = c.getValue("x"), y = c.getValue("y"), z = c.getValue("z");

    if (!dunya.hasTileEntity(x, y, z))
    {
        p.send("Burada kap yok.");
        return;
    }

    p.send("Bu kapta " + dunya.getInventory(x, y, z).size() + " göz var.");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (c.getValue("block") !== "minecraft:chest")
    {
        p.send("Burada kap yok.");
        return;
    }

    p.send("Bu kapta 27 göz var.");
}
```

```denetim
dene("Sandıkta göz sayısını yazıyor", function (d) {
  d.blokTikla(0, 64, 4);
  d.olsun(d.gordu("27"), "Sandığa tıklandı, sohbette 27 yok. Son yazı: \"" + d.sonMesaj() + "\"");
});
dene("Levhada ve taşta durmuyor, kap yok diyor", function (d) {
  d.blokTikla(2, 64, 4);
  d.olsun(d.gordu("kap yok"), "Levhaya tıklandı, \"Burada kap yok.\" yazmadı. Levhanın tile entity'si var ama gözü yok: hasInventory sor.");
  d.temizle(); d.blokTikla(-2, 64, 4);
  d.olsun(d.gordu("kap yok"), "Taşa tıklandı, \"Burada kap yok.\" yazmadı.");
});
dene("Huniyi de kap sayıyor", function (d) {
  d.blokTikla(4, 64, 4);
  d.olsun(d.gordu("5") && !d.gordu("yok"), "Hunide 5 göz var, sen \"" + d.sonMesaj() + "\" yazdın. Bloğun adına değil hasInventory cevabına bak.");
}, { kaplar: [{ id: "hopper", yer: [4, 64, 4] }] });
```

## Boş yerde ne olur

Sandık orada olabilir de, olmayabilir de: bir oyuncu kırmış, bir creeper patlatmış, sen koordinatı yanlış yazmış olabilirsin.

```secenek
- [ ] Mappet oraya yeni bir sandık koyar. :: getInventory yalnız okur, dünyayı değiştirmez.
- [ ] 27 boş göz döner. :: Boş göz ancak gerçekten duran bir kapta olur.
- [x] null döner; ona dokunan ilk satır hata verir. :: Doğru. Bu yüzden önce hasInventory sorulur.
- [ ] Oyuncunun kendi envanteri döner. :: O ayrı bir emirdir: p.getInventory().
```

## Gözlere eşya koy
ortam: {"tetik": "blok", "tik": [["Sandığa sağ tıkla", 0, 64, 4]], "kaplar": [{"id": "chest", "yer": [0, 64, 4], "meta": 2}]}
bravo: Script önce çalıştı, sandık sonra açıldı. Oyuncu eşyaları en baştan orada sanır.

Kabın gözleri **0'dan** başlar. Normal bir sandıkta 27 göz vardır, yani son göz 26 numaradır. Bir göze eşya koymak için:

```javascript
kap.setStack(0, mappet.createItem("minecraft:bread", 1));
```

Ortada bir tuzak var. `setStack` bir göze **ekleme** yapmaz, gözün içindekini **değiştirir**. Aynı göze iki eşya koyarsan birincisi iz bırakmadan silinir.

```gorev
Sandığa üç eşya konuyor ama açınca yalnız zümrüt görünüyor. Her eşya kendi gözüne gitsin.
```

```baslangic
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function main(c)
{
    var dunya = c.getWorld(),
        x = c.getValue("x"),
        y = c.getValue("y"),
        z = c.getValue("z");

    if (!dunya.hasInventory(x, y, z)) return;

    var kap = dunya.getInventory(x, y, z);

    for (var i = 0; i < GANIMET.length; i++)
    {
        kap.setStack(0, mappet.createItem(GANIMET[i], 1));
    }
}
```

```cozum
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function main(c)
{
    var dunya = c.getWorld(),
        x = c.getValue("x"),
        y = c.getValue("y"),
        z = c.getValue("z");

    if (!dunya.hasInventory(x, y, z)) return;

    var kap = dunya.getInventory(x, y, z);

    for (var i = 0; i < GANIMET.length; i++)
    {
        kap.setStack(i, mappet.createItem(GANIMET[i], 1));
    }
}
```

```baska
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function main(c)
{
    var kap = c.getWorld().getInventory(c.getValue("x"), c.getValue("y"), c.getValue("z"));

    if (!kap) return;

    kap.setStack(11, mappet.createItem(GANIMET[0], 1));
    kap.setStack(13, mappet.createItem(GANIMET[1], 1));
    kap.setStack(15, mappet.createItem(GANIMET[2], 1));
}
```

```adimlar
1. Çalıştır ve sandığa bak: içinde tek eşya var.
2. Döngüde her turda değişen sayıyı bul: `i`.
3. `setStack`'in ilk değerini `0` yerine `i` yap.
```

```ipucu
Döngü 0, 1, 2 diye sayar. Üç eşya için üç ayrı göz numarası zaten elinde.
```

```yanlis
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function main(c)
{
    var kap = c.getWorld().getInventory(c.getValue("x"), c.getValue("y"), c.getValue("z"));

    for (var i = 0; i < GANIMET.length; i++)
    {
        kap.setStack(27 + i, mappet.createItem(GANIMET[i], 1));
    }
}
```

```yanlis
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function main(c)
{
    for (var i = 0; i < GANIMET.length; i++)
    {
        c.getSubject().giveItem(mappet.createItem(GANIMET[i], 1));
    }
}
```

```denetim
dene("Sandıkta üç eşya da var", function (d) {
  d.blokTikla(0, 64, 4);
  var l = d.kap(0, 64, 4);
  d.olsun(l.length === 3, "Sandıkta üç göz dolu olmalıydı, " + l.length + " göz dolu" + (l.length ? ": " + l.map(function (e) { return e.id; }).join(", ") : "") + ". Aynı göze konan ikinci eşya birincisini siler; 26'dan büyük göz ise yoktur.");
  ["bread", "iron_ingot", "emerald"].forEach(function (id) { d.olsun(d.kapta(id, 0, 64, 4) === 1, id + " sandıkta yok."); });
});
dene("Eşyalar oyuncuya değil sandığa gidiyor", function (d) {
  d.blokTikla(0, 64, 4);
  d.olsun(!d.esya("emerald") && d.kapta("emerald", 0, 64, 4) === 1, "Zümrüt sandıkta değil. giveItem oyuncuya verir, sandığa kap.setStack koyar.");
});
```

## Rastgele ama boş bir göz
ortam: {"tetik": "blok", "tik": [["Sandığa sağ tıkla", 0, 64, 4]], "kaplar": [{"id": "chest", "yer": [0, 64, 4], "meta": 2}]}
bravo: Boş gözlerin listesinden seçtiğin için hiçbir eşya kaybolmuyor. Dolu sandıkta da kimsenin eşyasını silmiyorsun.

Doğal bir ganimet sandığında eşyalar dağınık durur. İlk akla gelen, rastgele bir göz numarası seçmektir:

```javascript
var goz = Math.floor(Math.random() * kap.size());
```

Ama rastgele sayı **aynı sayı** da çıkabilir. O zaman ikinci ganimet birincisini siler. Oyuncu bunu sana "bazen iki eşya çıkıyor" diye anlatır ve sen aynısını bir türlü yaşayamazsın.

"Göz doluysa geç" demek de yetmez: o turun eşyası hiç konmaz. Sağlam yol, önce **boş gözleri listelemek**, sonra o listeden seçmektir. Bu, sinemada bilet satarken yalnız boş koltukları göstermeye benzer.

```gorev
`bosGozler` hazır. `ganimetKoy` içinde gözü bu listeden seç. Boş göz kalmadıysa hiçbir şeye dokunma.
```

```baslangic
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function bosGozler(kap)
{
    var bos = [];

    for (var i = 0; i < kap.size(); i++)
    {
        if (kap.getStack(i).isEmpty()) bos.push(i);
    }

    return bos;
}

function ganimetKoy(kap, id)
{
    var goz = Math.floor(Math.random() * kap.size());

    kap.setStack(goz, mappet.createItem(id, 1));
}

function main(c)
{
    var kap = c.getWorld().getInventory(c.getValue("x"), c.getValue("y"), c.getValue("z"));

    if (!kap) return;

    for (var i = 0; i < GANIMET.length; i++) ganimetKoy(kap, GANIMET[i]);
}
```

```cozum
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function bosGozler(kap)
{
    var bos = [];

    for (var i = 0; i < kap.size(); i++)
    {
        if (kap.getStack(i).isEmpty()) bos.push(i);
    }

    return bos;
}

function ganimetKoy(kap, id)
{
    var bos = bosGozler(kap);

    if (bos.length === 0) return;

    var goz = bos[Math.floor(Math.random() * bos.length)];

    kap.setStack(goz, mappet.createItem(id, 1));
}

function main(c)
{
    var kap = c.getWorld().getInventory(c.getValue("x"), c.getValue("y"), c.getValue("z"));

    if (!kap) return;

    for (var i = 0; i < GANIMET.length; i++) ganimetKoy(kap, GANIMET[i]);
}
```

```adimlar
1. `ganimetKoy` içinde `var bos = bosGozler(kap);` yaz.
2. Liste boşsa `return` ile çık.
3. Listeden rastgele bir **sıra** seç: `Math.floor(Math.random() * bos.length)`.
4. O sıradaki göz numarasını al: `bos[...]`. `setStack`'e bunu ver.
```

```ipucu
`bos` göz numaralarının listesidir. Rastgele sayı listenin sırasıdır, göz numarası ise `bos[sira]`.
```

```yanlis
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function ganimetKoy(kap, id)
{
    var goz = Math.floor(Math.random() * kap.size());

    if (!kap.getStack(goz).isEmpty()) return;

    kap.setStack(goz, mappet.createItem(id, 1));
}

function main(c)
{
    var kap = c.getWorld().getInventory(c.getValue("x"), c.getValue("y"), c.getValue("z"));

    for (var i = 0; i < GANIMET.length; i++) ganimetKoy(kap, GANIMET[i]);
}
```

```yanlis
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function bosGozler(kap)
{
    var bos = [];

    for (var i = 0; i < kap.size(); i++) if (kap.getStack(i).isEmpty()) bos.push(i);

    return bos;
}

function ganimetKoy(kap, id)
{
    var bos = bosGozler(kap);

    kap.setStack(Math.floor(Math.random() * bos.length), mappet.createItem(id, 1));
}

function main(c)
{
    var kap = c.getWorld().getInventory(c.getValue("x"), c.getValue("y"), c.getValue("z"));

    for (var i = 0; i < GANIMET.length; i++) ganimetKoy(kap, GANIMET[i]);
}
```

```denetim
dene("Aynı sayı çıksa da üç eşya da duruyor", function (d) {
  d.sans(0.3); d.blokTikla(0, 64, 4);
  var n = d.kap(0, 64, 4).length;
  d.olsun(n === 3, "Rastgele sayı üç kez aynı çıktı ve sandıkta " + n + " eşya kaldı, 3 olmalıydı. Gözü boş gözlerin listesinden seç.");
});
dene("Dolu gözlere dokunmuyor", function (d) {
  d.sans(0); d.blokTikla(0, 64, 4);
  d.olsun(d.kapta("diamond", 0, 64, 4) === 2, "Sandıkta önceden iki elmas vardı, " + d.kapta("diamond", 0, 64, 4) + " kaldı. Listenin sırası ile göz numarası aynı şey değil: bos[sıra].");
  d.olsun(d.kap(0, 64, 4).length === 5, "2 elmas ve 3 ganimet olmalıydı, dolu göz sayısı " + d.kap(0, 64, 4).length + ".");
}, { kaplar: [{ yer: [0, 64, 4], ic: { 0: "diamond", 1: "diamond" } }] });
dene("Dolu sandıkta hiçbir şey silinmiyor", function (d) {
  d.blokTikla(0, 64, 4);
  d.olsun(d.kapta("diamond", 0, 64, 4) === 9, "Bütün gözler elmasla doluydu, " + d.kapta("diamond", 0, 64, 4) + " elmas kaldı. Boş göz yoksa return ile çık.");
}, { kaplar: [{ id: "dropper", yer: [0, 64, 4], ic: { 0: "diamond", 1: "diamond", 2: "diamond", 3: "diamond", 4: "diamond", 5: "diamond", 6: "diamond", 7: "diamond", 8: "diamond" } }] });
dene("Yüksek sayı çıkınca da boş göz seçiliyor", function (d) {
  d.sans(0.99); d.blokTikla(0, 64, 4); var l = d.kap(0, 64, 4);
  d.olsun(l.length === 3, "Rastgele sayı 0.99 çıktı ve sandıkta " + l.length + " eşya var, 3 olmalıydı. Sayıyı kap.size() ile değil listenin uzunluğuyla çarp: bos.length");
  d.olsun(!l.some(function (e) { return e.goz < 3; }), "Rastgele sayı 0.99 çıktı ama eşyalar yine ilk gözlere kondu. Sıra: Math.floor(Math.random() * bos.length)");
});
```

## Her oyuncuya günde bir kez
ortam: {"tetik": "blok", "tik": [["Sandığa sağ tıkla", 0, 64, 4], ["Öteki sandığa sağ tıkla", 3, 64, 4]], "kaplar": [{"id": "chest", "yer": [0, 64, 4], "meta": 2}, {"id": "chest", "yer": [3, 64, 4], "meta": 2}], "kontrol": ["gun"], "defterGoster": true}
bravo: Defterdeki satır sandığın yerini taşıyor, o yüzden iki sandık birbirine karışmıyor. Süresi dolan satır kendiliğinden siliniyor.

Sandık her tıklamada doluyor. "Bu oyuncu bugün bu sandığı açtı" bilgisini **oyuncunun defterine** yazacağız. Satırın adında sandığın yeri olsun ki her sandığın kaydı ayrı kalsın:

```javascript
var sayfa = "sandik_" + x + "_" + y + "_" + z;

defter.setNumber(sayfa, 1);
defter.setExpiry(sayfa, 86400);   // saniye: bir gün
```

Burada ikinci bir tuzak var: sandığın **içi ortaktır**. Ayşe almadan bıraktıysa kalanlar Burak'a da görünür. Bu yüzden yeni ganimetten önce içini boşaltırız: `kap.clear()`. Bugün açmış olana da sandığı hiç açmayız: `c.cancel()` tıklamayı iptal eder, sandık ekranı gelmez.

```gorev
Bu sandığı bugün açmış oyuncuya `Bu sandığı bugün açtın.` yaz ve `c.cancel()` ile durdur. Açmamışsa bir günlük kaydını yaz, sandığı boşaltıp doldur.
```

```baslangic
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function bosGozler(kap)
{
    var bos = [];

    for (var i = 0; i < kap.size(); i++)
    {
        if (kap.getStack(i).isEmpty()) bos.push(i);
    }

    return bos;
}

function ganimetKoy(kap, id)
{
    var bos = bosGozler(kap);

    if (bos.length === 0) return;

    kap.setStack(bos[Math.floor(Math.random() * bos.length)], mappet.createItem(id, 1));
}

function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates(),
        x = c.getValue("x"),
        y = c.getValue("y"),
        z = c.getValue("z"),
        kap = c.getWorld().getInventory(x, y, z);

    if (!kap) return;

    // Burası eksik: bugün açtı mı?

    for (var i = 0; i < GANIMET.length; i++) ganimetKoy(kap, GANIMET[i]);
}
```

```cozum
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function bosGozler(kap)
{
    var bos = [];

    for (var i = 0; i < kap.size(); i++)
    {
        if (kap.getStack(i).isEmpty()) bos.push(i);
    }

    return bos;
}

function ganimetKoy(kap, id)
{
    var bos = bosGozler(kap);

    if (bos.length === 0) return;

    kap.setStack(bos[Math.floor(Math.random() * bos.length)], mappet.createItem(id, 1));
}

function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates(),
        x = c.getValue("x"),
        y = c.getValue("y"),
        z = c.getValue("z"),
        kap = c.getWorld().getInventory(x, y, z);

    if (!kap) return;

    var sayfa = "sandik_" + x + "_" + y + "_" + z;

    if (defter.has(sayfa))
    {
        p.send("§cBu sandığı bugün açtın.");
        c.cancel();
        return;
    }

    defter.setNumber(sayfa, 1);
    defter.setExpiry(sayfa, 86400);

    kap.clear();

    for (var i = 0; i < GANIMET.length; i++) ganimetKoy(kap, GANIMET[i]);
}
```

```adimlar
1. Sandığın yerinden satır adını kur: `sayfa`.
2. `defter.has(sayfa)` doğruysa mesajı yaz, `c.cancel()` çağır, `return` ile çık.
3. Değilse satırı yaz ve süresini bir gün yap.
4. Döngüden önce `kap.clear()` ile içini boşalt.
5. Dene: iki kez tıkla, öteki sandığa tıkla, **Ertesi güne geç** de ve yeniden tıkla.
```

```ipucu
`return` scripti durdurur ama tıklamayı durdurmaz: sandık yine açılır. Açılmasın istiyorsan `c.cancel()` de gerekir.
```

```ipucu
`86400`, bir günün saniyesidir: 24 x 60 x 60.
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates(),
        kap = c.getWorld().getInventory(c.getValue("x"), c.getValue("y"), c.getValue("z"));

    if (!kap) return;

    if (defter.has("sandik"))
    {
        p.send("§cBu sandığı bugün açtın.");
        c.cancel();
        return;
    }

    defter.setNumber("sandik", 1);
    defter.setExpiry("sandik", 86400);
    kap.clear();
    kap.setStack(3, mappet.createItem("minecraft:bread", 1));
    kap.setStack(8, mappet.createItem("minecraft:iron_ingot", 1));
    kap.setStack(20, mappet.createItem("minecraft:emerald", 1));
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        defter = p.getStates(),
        x = c.getValue("x"), y = c.getValue("y"), z = c.getValue("z"),
        kap = c.getWorld().getInventory(x, y, z),
        sayfa = "sandik_" + x + "_" + y + "_" + z;

    if (!kap) return;

    if (defter.has(sayfa))
    {
        p.send("§cBu sandığı bugün açtın.");
        return;
    }

    defter.setNumber(sayfa, 1);
    kap.clear();
    kap.setStack(3, mappet.createItem("minecraft:bread", 1));
    kap.setStack(8, mappet.createItem("minecraft:iron_ingot", 1));
    kap.setStack(20, mappet.createItem("minecraft:emerald", 1));
}
```

```denetim
dene("İkinci tıklamada sandık açılmıyor", function (d) {
  var b = d.blokTikla(0, 64, 4);
  d.olsun(b.acildi && d.kap(0, 64, 4).length === 3, "İlk tıklamada sandık üç eşyayla açılmalıydı; dolu göz: " + d.kap(0, 64, 4).length + ".");
  d.kapBosalt(0, 64, 4); d.temizle(); b = d.blokTikla(0, 64, 4);
  d.olsun(d.gordu("bugun actin"), "İkinci tıklamada \"Bu sandığı bugün açtın.\" yazmadı.");
  d.olsun(!d.kap(0, 64, 4).length, "Aynı oyuncu aynı gün ikinci kez ganimet aldı.");
  d.olsun(!b.acildi, "Mesaj yazıldı ama sandık yine açıldı. return yalnız scripti bitirir, tıklamayı c.cancel() durdurur.");
});
dene("Öteki sandığın kaydı ayrı", function (d) {
  d.blokTikla(0, 64, 4); d.blokTikla(3, 64, 4);
  d.olsun(d.kap(3, 64, 4).length === 3, "Birinci sandık açılınca ikincisi de kapanmış. Satırın adına sandığın x, y ve z değerini kat.");
});
dene("Ertesi gün yeniden doluyor", function (d) {
  d.blokTikla(0, 64, 4); d.kapBosalt(0, 64, 4); d.gunAtla(1); d.bekle(40); d.blokTikla(0, 64, 4);
  d.olsun(d.kap(0, 64, 4).length === 3, "Bir gün geçti ama sandık dolmadı. Satırın süresini defter.setExpiry(sayfa, 86400) ile ver.");
});
dene("Kalan eşyalar sıradaki oyuncuya geçmiyor", function (d) {
  var a = d.baskasi("Ayşe");
  d.blokTikla(0, 64, 4); d.blokTikla(0, 64, 4, a);
  d.olsun(d.kap(0, 64, 4).length === 3, "Sen almadan gittin, sonra Ayşe açtı ve sandıkta " + d.kap(0, 64, 4).length + " eşya gördü. Yenisini koymadan önce kap.clear() çağır.");
});
dene("Yakındaki üst üste sandıklar da ayrı", function (d) {
  d.blokTikla(0, 64, 4); d.blokTikla(0, 64, 7); d.blokTikla(0, 66, 4);
  d.olsun(d.kap(0, 64, 7).length === 3, "Yalnız z değeri başka olan sandık açılmadı. Satırın adına z'yi de kat.");
  d.olsun(d.kap(0, 66, 4).length === 3, "Yalnız y değeri başka olan sandık açılmadı. Satırın adına y'yi de kat.");
}, { kaplar: [{ yer: [0, 64, 4] }, { yer: [0, 64, 7] }, { yer: [0, 66, 4] }] });
```

## Yalnız işaretli sandık
ortam: {"tetik": "blok", "tik": [["Ganimet sandığına sağ tıkla", 0, 64, 4], ["Oyuncunun sandığına sağ tıkla", 3, 64, 4]], "kaplar": [{"id": "chest", "yer": [0, 64, 4], "meta": 2, "ad": "Ganimet", "veri": {"ganimet": true}}, {"id": "chest", "yer": [3, 64, 4], "meta": 2, "ic": {"0": "diamond", "1": ["gold_ingot", 12], "9": "diamond_sword"}}]}
bravo: Ayşe'nin elmasları yerinde. İşaret sandığın içinde durduğu için sandık kırılınca o da gider.

`block_interact` dünyadaki **bütün** bloklarda çalışır. Yani şu anki script, bir oyuncunun evindeki sandığı da ganimet sandığı sanır ve `kap.clear()` ile içini siler. İkinci düğmeye basıp gör.

Hangi sandığın ganimet sandığı olduğunu sandığın kendisine yazabiliriz. Her tile entity'nin senin için ayrılmış bir not kâğıdı vardır:

```javascript
var not = dunya.getTileEntity(x, y, z).getTileData();

not.setBoolean("ganimet", true);   // yaz
not.getBoolean("ganimet")          // oku; hiç yazılmadıysa false
```

`getTileData` **canlıdır**: yazdığın anda sandıkta kalır, sunucu kapansa da durur. Kardeşi `getData` ise bir **kopya** verir; ona yazdığın `setData` ile geri konmadıkça kaybolur.

```gorev
Soldaki sandığın notunda `ganimet` işareti var. İşareti olmayan sandığa script hiç dokunmasın: ne silsin ne doldursun ne de iptal etsin.
```

```baslangic
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function main(c)
{
    var dunya = c.getWorld(),
        x = c.getValue("x"),
        y = c.getValue("y"),
        z = c.getValue("z"),
        kap = dunya.getInventory(x, y, z);

    if (!kap) return;

    kap.clear();

    for (var i = 0; i < GANIMET.length; i++)
    {
        kap.setStack(10 + i * 3, mappet.createItem(GANIMET[i], 1));
    }
}
```

```cozum
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function main(c)
{
    var dunya = c.getWorld(),
        x = c.getValue("x"),
        y = c.getValue("y"),
        z = c.getValue("z"),
        kap = dunya.getInventory(x, y, z);

    if (!kap) return;
    if (!dunya.getTileEntity(x, y, z).getTileData().getBoolean("ganimet")) return;

    kap.clear();

    for (var i = 0; i < GANIMET.length; i++)
    {
        kap.setStack(10 + i * 3, mappet.createItem(GANIMET[i], 1));
    }
}
```

```baska
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function ganimetMi(dunya, x, y, z)
{
    if (!dunya.hasInventory(x, y, z)) return false;

    return dunya.getTileEntity(x, y, z).getTileData().has("ganimet");
}

function main(c)
{
    var dunya = c.getWorld(), x = c.getValue("x"), y = c.getValue("y"), z = c.getValue("z");

    if (!ganimetMi(dunya, x, y, z)) return;

    var kap = dunya.getInventory(x, y, z);

    kap.clear();

    for (var i = 0; i < GANIMET.length; i++) kap.setStack(i, mappet.createItem(GANIMET[i], 1));
}
```

```adimlar
1. İki düğmeye de bas: oyuncunun sandığındaki elmaslar siliniyor.
2. **Dünyayı sıfırla** düğmesiyle eşyaları geri getir.
3. `kap` denetiminden sonra sandığın notunu oku: `dunya.getTileEntity(x, y, z).getTileData()`.
4. `ganimet` işareti yoksa `return` ile çık. `kap.clear()` bu satırdan sonra kalsın.
```

```ipucu
`if (!not.getBoolean("ganimet")) return;` satırı `kap.clear()` satırının üstünde olmalı.
```

```yanlis
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function main(c)
{
    var dunya = c.getWorld(), x = c.getValue("x"), y = c.getValue("y"), z = c.getValue("z"),
        kap = dunya.getInventory(x, y, z);

    if (!kap) return;

    kap.clear();

    if (!dunya.getTileEntity(x, y, z).getTileData().getBoolean("ganimet")) return;

    for (var i = 0; i < GANIMET.length; i++) kap.setStack(i, mappet.createItem(GANIMET[i], 1));
}
```

```yanlis
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"];

function main(c)
{
    var dunya = c.getWorld(), x = c.getValue("x"), y = c.getValue("y"), z = c.getValue("z"),
        kap = dunya.getInventory(x, y, z);

    if (!kap) return;
    if (!dunya.getTileEntity(x, y, z).getData().getBoolean("ganimet")) return;

    kap.clear();

    for (var i = 0; i < GANIMET.length; i++) kap.setStack(i, mappet.createItem(GANIMET[i], 1));
}
```

```denetim
dene("İşaretli sandık doluyor", function (d) {
  d.blokTikla(0, 64, 4);
  d.olsun(d.kap(0, 64, 4).length === 3, "İşaretli sandıkta üç eşya olmalıydı, " + d.kap(0, 64, 4).length + " var. İşaret getTileData içinde durur, getData içinde değil.");
});
dene("Oyuncunun sandığına dokunmuyor", function (d) {
  var b = d.blokTikla(3, 64, 4);
  d.olsun(d.kapta("diamond", 3, 64, 4) === 1 && d.kapta("gold_ingot", 3, 64, 4) === 12, "İşareti olmayan sandığın içindeki elmas ve altınlar silindi. Önce işarete bak, sonra kap.clear().");
  d.olsun(!d.kapta("bread", 3, 64, 4), "Oyuncunun sandığına ganimet kondu.");
  d.olsun(b.acildi, "Oyuncu kendi sandığını açamadı. İşaret yoksa c.cancel() çağırma, yalnız return.");
});
dene("Sandık olmayan blokta durmuyor", function (d) { d.blokTikla(0, 63, 0); d.olsun(!d.olay("hata").length, "Çimene tıklanınca script hata verdi. Önce kap var mı diye bak."); });
```

## Zor hali: yüzde beş nadir eşya
ortam: {"tetik": "blok", "tik": [["Sandığa sağ tıkla", 0, 64, 4]], "kaplar": [{"id": "chest", "yer": [0, 64, 4], "meta": 2, "veri": {"ganimet": true}}], "kontrol": ["gun"], "defterGoster": true}
bravo: Yüzde beş, oyuncunun yirmi günde ortalama bir kez göreceği şey demek. Ganimet sandığın tamam.

Bütün parçaları birleştirdik: işaret, günlük kayıt, temizlik, boş göz. Geriye heyecan kaldı. `Math.random()` 0 ile 1 arasında bir sayı verir; bu sayı **0.05'ten küçükse** yüzde beşlik şans tutmuştur.

Nadir eşya da öteki ganimetler gibi **boş** bir göze konmalı. Onu elle seçtiğin bir göze koyarsan bazen bir ganimeti siler.

```gorev
Sandık dolduktan sonra yüzde beş ihtimalle içine bir `minecraft:nether_star` da koy ve oyuncuya `Nadir eşya!` yaz.
```

```baslangic
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"],
    NADIR = "minecraft:nether_star";

function bosGozler(kap)
{
    var bos = [];

    for (var i = 0; i < kap.size(); i++)
    {
        if (kap.getStack(i).isEmpty()) bos.push(i);
    }

    return bos;
}

function ganimetKoy(kap, id)
{
    var bos = bosGozler(kap);

    if (bos.length === 0) return;

    kap.setStack(bos[Math.floor(Math.random() * bos.length)], mappet.createItem(id, 1));
}

function main(c)
{
    var p = c.getSubject(),
        dunya = c.getWorld(),
        defter = p.getStates(),
        x = c.getValue("x"),
        y = c.getValue("y"),
        z = c.getValue("z"),
        kap = dunya.getInventory(x, y, z),
        sayfa = "sandik_" + x + "_" + y + "_" + z;

    if (!kap) return;
    if (!dunya.getTileEntity(x, y, z).getTileData().getBoolean("ganimet")) return;

    if (defter.has(sayfa))
    {
        p.send("§cBu sandığı bugün açtın.");
        c.cancel();
        return;
    }

    defter.setNumber(sayfa, 1);
    defter.setExpiry(sayfa, 86400);
    kap.clear();

    for (var i = 0; i < GANIMET.length; i++) ganimetKoy(kap, GANIMET[i]);
}
```

```cozum
var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"],
    NADIR = "minecraft:nether_star";

function bosGozler(kap)
{
    var bos = [];

    for (var i = 0; i < kap.size(); i++)
    {
        if (kap.getStack(i).isEmpty()) bos.push(i);
    }

    return bos;
}

function ganimetKoy(kap, id)
{
    var bos = bosGozler(kap);

    if (bos.length === 0) return;

    kap.setStack(bos[Math.floor(Math.random() * bos.length)], mappet.createItem(id, 1));
}

function main(c)
{
    var p = c.getSubject(),
        dunya = c.getWorld(),
        defter = p.getStates(),
        x = c.getValue("x"),
        y = c.getValue("y"),
        z = c.getValue("z"),
        kap = dunya.getInventory(x, y, z),
        sayfa = "sandik_" + x + "_" + y + "_" + z;

    if (!kap) return;
    if (!dunya.getTileEntity(x, y, z).getTileData().getBoolean("ganimet")) return;

    if (defter.has(sayfa))
    {
        p.send("§cBu sandığı bugün açtın.");
        c.cancel();
        return;
    }

    defter.setNumber(sayfa, 1);
    defter.setExpiry(sayfa, 86400);
    kap.clear();

    for (var i = 0; i < GANIMET.length; i++) ganimetKoy(kap, GANIMET[i]);

    if (Math.random() < 0.05)
    {
        ganimetKoy(kap, NADIR);
        p.send("§dNadir eşya!");
    }
}
```

```adimlar
1. Döngüden sonra şansı sor: `if (Math.random() < 0.05)`.
2. Tuttuysa `ganimetKoy(kap, NADIR)` çağır. Boş gözü o seçer.
3. Oyuncuya haber ver.
4. Birkaç kez **Ertesi güne geç** deyip aç. Her seferinde çıkmaması normal.
```

```ipucu
Yüzde beş, yüz üzerinden beştir: 5 / 100 = `0.05`.
```

```yanlis
var NADIR = "minecraft:nether_star";

function main(c)
{
    var p = c.getSubject(),
        kap = c.getWorld().getInventory(c.getValue("x"), c.getValue("y"), c.getValue("z"));

    kap.clear();
    kap.setStack(0, mappet.createItem("minecraft:bread", 1));
    kap.setStack(1, mappet.createItem("minecraft:iron_ingot", 1));
    kap.setStack(2, mappet.createItem("minecraft:emerald", 1));

    if (Math.random() < 5)
    {
        kap.setStack(13, mappet.createItem(NADIR, 1));
        p.send("§dNadir eşya!");
    }
}
```

```yanlis
var NADIR = "minecraft:nether_star";

function main(c)
{
    var p = c.getSubject(),
        kap = c.getWorld().getInventory(c.getValue("x"), c.getValue("y"), c.getValue("z"));

    kap.clear();
    kap.setStack(0, mappet.createItem("minecraft:bread", 1));
    kap.setStack(1, mappet.createItem("minecraft:iron_ingot", 1));
    kap.setStack(2, mappet.createItem("minecraft:emerald", 1));

    if (Math.random() < 0.05)
    {
        kap.setStack(0, mappet.createItem(NADIR, 1));
        p.send("§dNadir eşya!");
    }
}
```

```denetim
dene("Şans tutunca nadir eşya da var", function (d) {
  d.sans(0.03); d.blokTikla(0, 64, 4);
  d.olsun(d.kapta("nether_star", 0, 64, 4) === 1, "Rastgele sayı 0.03 çıktı, yani yüzde beşin içinde; sandıkta nether_star yok.");
  d.olsun(d.kap(0, 64, 4).length === 4, "Nadir eşya bir ganimeti silmiş: " + d.kap(0, 64, 4).length + " göz dolu, 4 olmalıydı. Boş göze koy: ganimetKoy(kap, NADIR).");
  d.olsun(d.gordu("nadir"), "Oyuncuya \"Nadir eşya!\" yazılmadı.");
});
dene("Şans tutmayınca yok", function (d) {
  d.sans(0.06); d.blokTikla(0, 64, 4);
  d.olsun(!d.kapta("nether_star", 0, 64, 4), "Rastgele sayı 0.06 çıktı, yani yüzde beşin dışında; nether_star yine de kondu. Karşılaştırma < 0.05 olmalı.");
  d.olsun(d.kap(0, 64, 4).length === 3 && !d.gordu("nadir"), "Şans tutmayınca yalnız üç ganimet olmalı ve mesaj yazılmamalı.");
});
```

## Kendi oyununda yap

Sandığı kendi dünyana kur. Bir sandığı işaretlemek için bir kez çalışacak ikinci bir fonksiyon yeter:

```javascript
function isaretle(c)
{
    var w = c.getWorld(),
        p = c.getSubject().getPosition(),
        x = Math.floor(p.x), y = Math.floor(p.y - 0.5), z = Math.floor(p.z);

    if (!w.hasInventory(x, y, z)) return c.send("Altında sandık yok.");

    w.getTileEntity(x, y, z).getTileData().setBoolean("ganimet", true);
    c.send("Sandık işaretlendi.");
}
```

```liste
- `sandik` adıyla bir script aç, son adımdaki kodu ve `isaretle` fonksiyonunu yapıştır. :: Panel `=` tuşuyla açılır, **Scriptler** bölümünde yeni script oluştur ve kaydet.
- Bir sandık koy, üstüne çık ve `/mp script exec @s sandik isaretle` yaz. :: "Sandık işaretlendi." yazmalı. "Altında sandık yok." yazarsa sandığın tam ortasında durduğundan emin ol.
- **Sunucu ayarları** bölümünde **Blok: oyuncu etkileşime girdi** olayına bir Script tetikleyicisi ekle, scripti `sandik`, fonksiyonu `main` yap. :: Bu olay bütün bloklarda çalışır. Scriptin ilk işi "bu benim sandığım mı" diye sormak olduğu için sorun olmaz.
- Sandığı aç, kapat, yeniden aç. :: İkinci seferde mesaj gelmeli ve sandık açılmamalı.
- Başka bir sandığa da tıkla. :: İşareti olmayan sandık her zamanki gibi açılmalı, içi değişmemeli.
```

## Son

- Bloğun yanındaki kayda **tile entity** denir. Eşya gözleri olanlara `hasInventory` "evet" der.
- `setStack` gözün içindekini değiştirir. Rastgele yerleştirirken boş gözlerin listesinden seç.
- Oyuncuya ait bilgi oyuncunun defterine, sandığa ait bilgi `getTileData` içine yazılır.
- `return` scripti durdurur, `c.cancel()` tıklamanın kendisini.

Sıradaki derste sandığın yanındaki bloklara geçiyoruz: tek bir bloğu okuyup değiştirecek, sonra döngüyle bir alan kuracaksın.
