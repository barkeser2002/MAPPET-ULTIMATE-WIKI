# Kendi özel eşyan
slug: ozel-esya
seviye: orta
bolum: Eşya ve envanter
sure: 5
simge: nether_star
ozet: Adı, açıklaması ve gizli etiketi olan bir anahtar yap; sahtesini ayırt et.
hedef: Sunucuna özgü bir anahtar yapacak ve oyuncunun örste yaptığı sahtesini tanıyacaksın.

Zindanın kapısını "Zindan Anahtarı" adlı bir eşya açsın istiyorsun. Eşyanın adına bakarsan oyuncu örste herhangi bir çubuğun adını "Zindan Anahtarı" yapar ve içeri girer.

Çözüm eşyanın içine **oyuncunun göremediği ve yazamadığı** bir etiket koymaktır. Minecraft'ta eşyanın içindeki bu gizli bilgilere **NBT** denir. İsim ve açıklama da orada durur.

## Adını ve açıklamasını yaz
bravo: Mor kutulu eşya senin. Üzerine gelince açıklamasını da görürsün.

```javascript
var e = mappet.createItem("minecraft:tripwire_hook", 1);

e.setDisplayName("§6Zindan Anahtarı");
e.addLore("§7Paslı ve ağır.");
```

Sıra önemli: `addLore`, içinde hiç bilgi olmayan eşyada **sessizce hiçbir şey yapmaz**. Önce `setDisplayName` çağırırsan eşyanın NBT'si açılmış olur.

```gorev
Anahtara altın renkli bir ad ve iki satır açıklama ver. Aşağıdaki kodda açıklama neden görünmüyor?
```

```baslangic
function anahtarYap()
{
    var e = mappet.createItem("minecraft:tripwire_hook", 1);

    e.addLore("§7Paslı ve ağır.");
    e.setDisplayName("Zindan Anahtarı");

    return e;
}

function main(c)
{
    c.getSubject().giveItem(anahtarYap());
}
```

```cozum
function anahtarYap()
{
    var e = mappet.createItem("minecraft:tripwire_hook", 1);

    e.setDisplayName("§6Zindan Anahtarı");
    e.addLore("§7Paslı ve ağır.");
    e.addLore("§8Bir kapıyı açar.");

    return e;
}

function main(c)
{
    c.getSubject().giveItem(anahtarYap());
}
```

```ipucu
`setDisplayName` satırını `addLore` satırının üstüne taşı.
```

```ipucu
Altın rengin kodu `§6`. İkinci açıklama satırı için `addLore` emrini bir daha çağır.
```

```denetim
dene("Adı altın renkli", function (d) {
  var e = d.fonk("anahtarYap");
  d.olsun(e.getDisplayName().indexOf("§6") === 0 && /zindan anahtari/.test(sade(e.getDisplayName())), "Eşyanın adı \"" + e.getDisplayName() + "\". §6 ile başlamalı.");
});
dene("İki satır açıklama var", function (d) {
  var n = d.fonk("anahtarYap").getLoreList().size();
  d.olsun(n >= 2, "Eşyada " + n + " açıklama satırı var. addLore, addan sonra çağrılmalı.");
});
```

## Gizli etiketi koy
bravo: Bu etiketi oyunda kimse örsle yazamaz. Anahtarın kimliği artık bu.

NBT, eşyanın içindeki bir tablodur. Okumak, değiştirmek ve **geri koymak** gerekir:

```javascript
var nbt = e.getData();              // tabloyu al
nbt.setString("anahtar", "zindan"); // içine yaz
e.setData(nbt);                     // eşyaya geri koy
```

Son satırı unutmak en sık hatadır. NBT'si olmayan eşyada `getData()` **kopya** verir; geri koymazsan yazdığın kaybolur. Bu, state defterindeki "oku, değiştir, geri yaz" kuralının aynısı.

```gorev
Anahtarın içine `anahtar` adıyla `zindan` yazısını koy.
```

```baslangic
function anahtarYap()
{
    var e = mappet.createItem("minecraft:tripwire_hook", 1),
        nbt = e.getData();

    nbt.setString("anahtar", "zindan");
    e.setDisplayName("§6Zindan Anahtarı");

    return e;
}

function main(c)
{
    var p = c.getSubject(),
        e = anahtarYap();

    p.giveItem(e);
    p.send("Etiket: " + e.getData().getString("anahtar"));
}
```

```cozum
function anahtarYap()
{
    var e = mappet.createItem("minecraft:tripwire_hook", 1),
        nbt = e.getData();

    nbt.setString("anahtar", "zindan");
    e.setData(nbt);
    e.setDisplayName("§6Zindan Anahtarı");

    return e;
}

function main(c)
{
    var p = c.getSubject(),
        e = anahtarYap();

    p.giveItem(e);
    p.send("Etiket: " + e.getData().getString("anahtar"));
}
```

```ipucu
Üç adımdan hangisi eksik? Al, yaz, geri koy.
```

```yanlis
function anahtarYap()
{
    var e = mappet.createItem("minecraft:tripwire_hook", 1),
        nbt = e.getData();

    e.setDisplayName("§6Zindan Anahtarı");
    nbt.setString("anahtar", "zindan");
    e.setData(nbt);

    return e;
}

function main(c) { c.getSubject().giveItem(anahtarYap()); }
```

```denetim
dene("Etiket eşyanın içinde", function (d) {
  var s = d.fonk("anahtarYap").getData().getString("anahtar");
  d.olsun(s === "zindan", "Eşyanın içindeki anahtar bilgisi \"" + s + "\". nbt'yi e.setData(nbt) ile geri koy.");
});
dene("Adı da duruyor", function (d) {
  var a = d.fonk("anahtarYap").getDisplayName();
  d.olsun(/zindan/.test(sade(a)), "Eşyanın adı \"" + a + "\" olmuş. setData bütün NBT'yi değiştirir, ad da onun içindedir: önce setData, sonra setDisplayName.");
});
```

## Sahtesini yakala
ortam: {"tetik": "sagtik", "elde": {"id": "tripwire_hook", "ad": "§6Zindan Anahtarı"}, "esyalar": [null, {"id": "tripwire_hook", "ad": "§6Zindan Anahtarı", "etiket": {"anahtar": "zindan"}}]}
bravo: Adı aynı, etiketi yok: sahte. Kapın artık güvende.

Elindeki anahtar **sahte**: adı aynı ama etiketi yok. Bu script ada baktığı için kapıyı açıyor.

```gorev
`gercekMi(yigin)` ada değil **etikete** baksın. Boş el için de `false` versin.
```

```baslangic
function gercekMi(yigin)
{
    return yigin.getDisplayName() === "§6Zindan Anahtarı";
}

function main(c)
{
    var p = c.getSubject();

    if (!gercekMi(p.getMainItem()))
    {
        p.send("§cBu anahtar sahte.");
        return;
    }

    p.send("§aKapı açıldı.");
}
```

```cozum
function gercekMi(yigin)
{
    if (yigin.isEmpty() || !yigin.hasData()) return false;

    return yigin.getData().getString("anahtar") === "zindan";
}

function main(c)
{
    var p = c.getSubject();

    if (!gercekMi(p.getMainItem()))
    {
        p.send("§cBu anahtar sahte.");
        return;
    }

    p.send("§aKapı açıldı.");
}
```

```baska
function gercekMi(yigin)
{
    return yigin.getData().getString("anahtar") === "zindan";
}

function main(c)
{
    var p = c.getSubject();

    p.send(gercekMi(p.getMainItem()) ? "Kapı açıldı." : "Bu anahtar sahte.");
}
```

```ipucu
Etiketi okumak: `yigin.getData().getString("anahtar")`. Olmayan etiket boş yazı verir.
```

```ipucu
Başına bekçi koy: `if (yigin.isEmpty() || !yigin.hasData()) return false;`
```

```denetim
dene("Sahte anahtar açmıyor", function (d) {
  d.calistir(); d.olsun(d.gordu("sahte") && !d.gordu("kapi acildi"), "Yalnız adı aynı olan eşya kapıyı açtı.");
}, { elde: { id: "tripwire_hook", ad: "§6Zindan Anahtarı" } });
dene("Gerçek anahtar açıyor", function (d) {
  d.calistir(); d.olsun(d.gordu("kapi acildi"), "Etiketi zindan olan anahtar kapıyı açmadı.");
}, { elde: { id: "tripwire_hook", ad: "§6Zindan Anahtarı", etiket: { anahtar: "zindan" } } });
dene("Başka kapının anahtarı ve boş el açmıyor", function (d) {
  d.calistir(); d.olsun(!d.gordu("kapi acildi"), "Etiketi \"kale\" olan anahtar zindanı açtı.");
  d.ben.env._.y[0] = null; d.calistir(); d.olsun(!d.gordu("kapi acildi"), "Boş el kapıyı açtı.");
}, { elde: { id: "tripwire_hook", ad: "§6Zindan Anahtarı", etiket: { anahtar: "kale" } } });
```

## Son

- Ad ve açıklama oyuncu içindir, **etiket** script içindir.
- `getData`, değiştir, `setData`. Ad da NBT'nin içindedir, o yüzden en son verilir.
- Hiçbir zaman eşyanın adına güvenme.

Yaratıcı moddaki oyuncu ve `/give` yetkisi olan herkes NBT de yazabilir; bu etiket sıradan oyuncuya karşıdır. Dahası: [NBT kopya kâğıdı](kopya-kagidi/nbt.md).
