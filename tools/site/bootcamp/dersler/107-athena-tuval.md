# Tuvalle mini oyun
slug: athena-tuval
seviye: zor
bolum: Athena UI
sure: 15
simge: bucket
ozet: Arka plansız bir tuvalde balık tutma oyunu: yanan tuşa bas, yetişemezsen ip kopar.
hedef: Süreli bir mini oyun kuracak, kazanmayı ve kaybetmeyi tek kapıdan çıkaracak, oyuncuyu ekranda asla kilitli bırakmayacaksın.

Balık oltaya geldi! Ekranda dört tuş kapağı beliriyor, biri yanıyor. Yetişip ona basarsan sıradaki yanar. Dördü de biterse balık senin, geç kalırsan ip kopar.

Oyunu R tuşu açacak. **Tuş atama** dersindeki kısayolun aynısı: R'ye basılınca `main` çalışır.

## Tuş kapakları
ortam: {"athena": true, "tuslar": [{"tus": "R", "fonksiyon": "main"}], "kontrol": [["tus", "R", "Olta at"]]}
bravo: Arka plan gitti, olta sahnesi göründü. İlk tuş yanıyor, sırasını bekliyor.

`ui.key("W", x, y)` tuş kapağı çizer. `.wh(30, 30)` boyudur, `.value(1)` onu **yakar**, `.value(0)` söndürür.

`background(false)` koyu paneli kaldırır, arkadan oyun görünür. Yazılar okunsun diye altına yarı saydam siyah bir kutu koyduk: `#99000000`. Baştaki `99` saydamlıktır.

> Tuzak: `key` yalnız bir **resimdir**, ona basılmaz. Klavyeden de haber gelmez: tuval açıkken klavyede W'ye basman scripte ulaşmaz, Mappet'in kısayol tuşları da susar. Kısayol oyunu açar, içeride oyuncu **düğmelere** tıklar.

Bu yüzden altta dört düğme hazır. Üstteki dört kapağı sen çizeceksin.

```gorev
1. `background(false)` ile koyu paneli kaldır.
2. `sira` dizisindeki her harf için bir kapak çiz: id'si `tus0`, `tus1`..., boyu 30 x 30, x'i `28 + i * 38`, y'si 10.
3. Yalnız ilk kapak yansın.

Hazır çözüm her kapağın altına bir de ince `iz` çizgisi koyar. Senin koyman gerekmiyor, sonraki yapma adımında hazır gelecek.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var sira = ["W", "D", "A", "S"];
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130);

    ui.rect(10, 4, 180, 52).color("#99000000");

    // Dört tuş kapağı

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    p.openAthenaUI(ui);
}

function handler(c)
{
    var id = String(c.getValue("id"));

    if (id)
    {
        c.getSubject().sendActionBar("Bastığın: " + id);
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var sira = ["W", "D", "A", "S"];
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false);

    ui.rect(10, 4, 180, 52).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i).value(i === 0 ? 1 : 0);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    p.openAthenaUI(ui);
}

function handler(c)
{
    var id = String(c.getValue("id"));

    if (id)
    {
        c.getSubject().sendActionBar("Bastığın: " + id);
    }
}
```

```baska
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var sira = ["W", "D", "A", "S"];
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false);

    ui.rect(10, 4, 180, 52).color("#99000000");

    sira.forEach(function (harf, i)
    {
        var kapak = ui.key(harf, 28 + i * 38, 10).wh(30, 30).id("tus" + i);

        if (i === 0)
        {
            kapak.value(1);
        }
    });

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    p.openAthenaUI(ui);
}

function handler(c)
{
    var id = String(c.getValue("id"));

    if (id)
    {
        c.getSubject().sendActionBar("Bastığın: " + id);
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var sira = ["W", "D", "A", "S"];
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false);

    ui.rect(10, 4, 180, 52).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i).value(1);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    p.openAthenaUI(ui);
}

function handler(c)
{
    var id = String(c.getValue("id"));

    if (id)
    {
        c.getSubject().sendActionBar("Bastığın: " + id);
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var sira = ["W", "D", "A", "S"];
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false);

    ui.rect(10, 4, 180, 52).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28, 10).wh(30, 30).id("tus" + i).value(i === 0 ? 1 : 0);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    p.openAthenaUI(ui);
}

function handler(c)
{
    var id = String(c.getValue("id"));

    if (id)
    {
        c.getSubject().sendActionBar("Bastığın: " + id);
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var sira = ["W", "D", "A", "S"];
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false);

    ui.rect(10, 4, 180, 52).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key("sira[i]", 28 + i * 38, 10).wh(30, 30).id("tus" + i).value(i === 0 ? 1 : 0);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    p.openAthenaUI(ui);
}

function handler(c)
{
    var id = String(c.getValue("id"));

    if (id)
    {
        c.getSubject().sendActionBar("Bastığın: " + id);
    }
}
```

```ipucu
Döngüde tek satır: `ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i).value(i === 0 ? 1 : 0);` Sondaki kısa soru yalnız sıfırıncıya 1 verir.
```

```denetim
function kapaklar(d) { return d.acikTuval().turden("key"); }
dene("Dört kapak sırayla dizili", function (d) { d.calistir(); var l = kapaklar(d), h = l.map(function (n) { return n.tus; }).join(" "); d.olsun(h === "W D A S", "Kapaklarda \"W D A S\" yazmalıydı, " + (h ? "\"" + h + "\" var." : "hiç kapak yok.")); l.forEach(function (n, i) { d.olsun(n.id === "tus" + i, (i + 1) + ". kapağın id'si \"" + (n.id || "") + "\", tus" + i + " olmalıydı."); d.olsun(Math.abs(n.x - 28 - i * 38) < 3 && n.w === 30 && n.h === 30, "tus" + i + " x = " + n.x + " noktasında ve " + n.w + " x " + n.h + ". x = " + (28 + i * 38) + " ve 30 x 30 olmalıydı."); }); });
dene("Yalnız ilki yanıyor", function (d) { d.calistir(); var y = kapaklar(d).filter(function (n) { return n.deger > 0; }).map(function (n) { return n.id; }).join(", "); d.olsun(y === "tus0", "Yanan kapak yalnız tus0 olmalıydı, " + (y ? "yananlar: " + y + "." : "hiçbiri yanmıyor.")); });
dene("Arkadan oyun görünüyor", function (d) { d.calistir(); d.olsun(!d.acikTuval().arka, "Koyu panel hâlâ duruyor. createAthenaUI zincirine background(false) eklenmeli."); });
```

## Bu tuval hep dursa?
bravo: Tuval bir ekrandır, HUD değildir. Açan, kapatmayı da düşünür.

Arka planı kalkınca tuval, köşede duran bir göstergeye benzedi. Aklına şu gelebilir: "Can çubuğumu da böyle yapar, hep açık bırakırım."

Bu ekran neden kalıcı gösterge olamaz?

```secenek
- [ ] 200 öğe sınırına takılır :: Can çubuğu birkaç kutudur, sınıra yaklaşmaz bile.
- [x] Açıkken oyuncu yürüyemez :: Arkası görünse de o bir ekrandır, fareyi ve klavyeyi tutar. Yürürken duracak bilgi için HUD var.
- [ ] Yazısı sonradan değişmez :: Değişir: `text`, `color` ve `value` açık tuvali yeniler.
- [ ] Bir süre sonra kendiliğinden kapanır :: Süresi yoktur. Oyuncu ya da script kapatana kadar durur, asıl tehlike de bu.
```

## Doğru tuş yeşil yansın
ortam: {"athena": true, "defterGoster": true, "tuslar": [{"tus": "R", "fonksiyon": "main"}], "kontrol": [["tus", "R", "Olta at"]]}
bravo: İz yeşil, sıradaki yandı, sonunda balık geldi. Oyunun kalbi atıyor.

Artık sıra her seferinde rastgele. Oyunun hali `OYUN` kutusunda, oyuncunun adıyla durur: `sira` dört harf, `no` kaçıncıda olduğun.

Her iş bir fonksiyonda: `ciz` tuvali kurar, `siradaki` doğru kapağı yakar, `bitir` oyunu kapatır. **Kazanmak da kaybetmek de `bitir`den geçer.**

```gorev
1. `siradaki`: dört tuş da bittiyse `bitir(p, true)`. Bitmediyse yalnız `oyun.no` numaralı kapağı yak, ötekileri söndür.
2. `handler`: basılan harf `oyun.sira[oyun.no]` değilse `bitir(p, false)`.
3. Doğruysa o tuşun izini (`iz0`, `iz1`...) `green` yap, `no`yu bir artır, `siradaki`yi çağır.
```

```baslangic
var TUSLAR = ["W", "A", "S", "D"];
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var oyun = { sira: karistir(), no: 0 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false);

    ui.rect(10, 4, 180, 52).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(p, oyun)
{
    // Dördü bittiyse kazandı, bitmediyse sıradaki kapak yansın
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (String(c.getValue("kind")) !== "button" || !oyun)
    {
        return;
    }

    // Yanlış tuş mu, doğru tuş mu?
}

function bitir(p, kazandi)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    if (kazandi)
    {
        p.getStates().add("balik", 1);
    }

    p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");
}
```

```cozum
var TUSLAR = ["W", "A", "S", "D"];
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var oyun = { sira: karistir(), no: 0 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false);

    ui.rect(10, 4, 180, 52).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        bitir(p, true);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (String(c.getValue("kind")) !== "button" || !oyun)
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, false);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(p, oyun);
}

function bitir(p, kazandi)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    if (kazandi)
    {
        p.getStates().add("balik", 1);
    }

    p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");
}
```

```baska
var TUSLAR = ["W", "A", "S", "D"];
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var oyun = { sira: karistir(), no: 0 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false);

    ui.rect(10, 4, 180, 52).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        bitir(p, true);
        return;
    }

    if (oyun.no > 0)
    {
        p.getAthenaUI().value("tus" + (oyun.no - 1), 0);
    }

    p.getAthenaUI().value("tus" + oyun.no, 1);
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (String(c.getValue("kind")) !== "button" || !oyun)
    {
        return;
    }

    if (String(c.getValue("id")) === oyun.sira[oyun.no])
    {
        p.getAthenaUI().color("iz" + oyun.no, "green");
        oyun.no++;
        siradaki(p, oyun);
    }
    else
    {
        bitir(p, false);
    }
}

function bitir(p, kazandi)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    if (kazandi)
    {
        p.getStates().add("balik", 1);
    }

    p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");
}
```

```yanlis
var TUSLAR = ["W", "A", "S", "D"];
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var oyun = { sira: karistir(), no: 0 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false);

    ui.rect(10, 4, 180, 52).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        bitir(p, true);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (String(c.getValue("kind")) !== "button" || !oyun)
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, false);
        return;
    }

    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    p.getAthenaUI().color("iz" + oyun.no, "green");
    siradaki(p, oyun);
}

function bitir(p, kazandi)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    if (kazandi)
    {
        p.getStates().add("balik", 1);
    }

    p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");
}
```

```yanlis
var TUSLAR = ["W", "A", "S", "D"];
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var oyun = { sira: karistir(), no: 0 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false);

    ui.rect(10, 4, 180, 52).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        bitir(p, true);
        return;
    }

    var ui = p.getAthenaUI();

    ui.value("tus" + oyun.no, 1);
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (String(c.getValue("kind")) !== "button" || !oyun)
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, false);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(p, oyun);
}

function bitir(p, kazandi)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    if (kazandi)
    {
        p.getStates().add("balik", 1);
    }

    p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");
}
```

```yanlis
var TUSLAR = ["W", "A", "S", "D"];
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var oyun = { sira: karistir(), no: 0 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false);

    ui.rect(10, 4, 180, 52).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(p, oyun)
{
    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (String(c.getValue("kind")) !== "button" || !oyun)
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, false);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(p, oyun);
}

function bitir(p, kazandi)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    if (kazandi)
    {
        p.getStates().add("balik", 1);
    }

    p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");
}
```

```yanlis
var TUSLAR = ["W", "A", "S", "D"];
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var oyun = { sira: karistir(), no: 0 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false);

    ui.rect(10, 4, 180, 52).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        bitir(p, true);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (String(c.getValue("kind")) !== "button" || !oyun)
    {
        return;
    }

    if (TUSLAR.indexOf(String(c.getValue("id"))) < 0)
    {
        bitir(p, false);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(p, oyun);
}

function bitir(p, kazandi)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    if (kazandi)
    {
        p.getStates().add("balik", 1);
    }

    p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");
}
```

```ipucu
Sıra önemli: önce izi boya, sonra `oyun.no++`, en son `siradaki(p, oyun)`. Önce artırırsan bir sonraki tuşun izini boyarsın.
```

```denetim
function oyunu(d) { var o = d.al("OYUN")[d.ben.ad]; d.olsun(o, "OYUN kutusunda oyuncunun kaydı yok."); return o; }
function yanan(d) { return d.acikTuval().turden("key").filter(function (n) { return n.deger > 0; }).map(function (n) { return n.id; }).join(", "); }
dene("Doğru tuş izini yeşil yapıyor", function (d) { d.calistir(); var o = oyunu(d); d.olsun(yanan(d) === "tus0", "Oyun açılınca yalnız tus0 yanmalıydı, " + (yanan(d) ? "yananlar: " + yanan(d) + "." : "hiçbir kapak yanmıyor.")); d.tuvalBas(o.sira[0]); var t = d.acikTuval(); d.olsun(t.bul("iz0").renk === "green", "İlk tuşa doğru basıldı ama iz0 yeşil değil" + (t.bul("iz1").renk === "green" ? ", iz1 yeşil oldu. İzi boyadıktan sonra no'yu artır." : ".")); d.olsun(yanan(d) === "tus1", "Sıra ikinci tuşa geçti. Yalnız tus1 yanmalıydı, " + (yanan(d) ? "yananlar: " + yanan(d) + "." : "hiçbiri yanmıyor.")); });
dene("Dördü bitince balık geliyor", function (d) { d.calistir(); var s = oyunu(d).sira.slice(); s.forEach(function (h) { d.tuvalBas(h); }); d.olsun(!d.tuval(), "Dört tuşa da doğru basıldı ama tuval açık kaldı."); d.olsun(d.ekranda("Yakaladın") && d.oyuncu.getStates().getNumber("balik") === 1, "\"Yakaladın!\" yazmalı ve defterde balik 1 olmalıydı, balik " + d.oyuncu.getStates().getNumber("balik") + "."); });
dene("Yanlış tuş ipi koparıyor", function (d) { d.calistir(); var o = oyunu(d), y = ["W", "A", "S", "D"].filter(function (h) { return h !== o.sira[0]; })[0]; d.tuvalBas(y); d.olsun(!d.tuval() && d.ekranda("İp koptu"), "Yanan tuş " + o.sira[0] + " iken " + y + " tuşuna basıldı, oyun sürüyor. İp kopmalıydı."); d.olsun(d.oyuncu.getStates().getNumber("balik") === 0, "Yanlış basana da balık verildi."); });
```

## Kilitli kalma!
ortam: {"athena": true, "defterGoster": true, "tuslar": [{"tus": "R", "fonksiyon": "main"}], "kontrol": [["tus", "R", "Olta at"]]}
bravo: Bu ekrandan üç çıkış var: kazanmak, kaybetmek ve sürenin dolması. Kimse içeride kalmaz.

Oyuncu tam ip koparken Esc'e basıp kaçmasın diye `closable(false)` ekledik. Çalıştır, sonra Esc'e bas. Çıkamıyorsun! (Köşedeki **Esc kapalı: oyunu baştan kur** düğmesi bu sayfanın acil çıkışıdır, gerçek oyunda yoktur.) Tuşlara basmayan oyuncu burada **sonsuza kadar** kalır.

> Tuzak: `closable(false)` yazdığın an kapatmak senin işindir. Unutursan oyuncu ekranda kilitli kalır.

Çözüm süre. İpi sekiz küçük parça (`ip0`...`ip7`) çizdik. Her `ADIM` tickte sondaki parça sönecek, son parça da bitince ip kopacak.

Bir şeyi daha düşün: tuşa vaktinde bastın, yeni ip başladı. **Eski ipin zamanlayıcısı hâlâ kurulu.** Uyanınca bakmalı: bu oyun hâlâ sürüyor mu, `no` hâlâ benim tuşum mu? Değilse sessizce bırakır.

```gorev
1. `ipKisalt`: `ADIM` tick sonra uyan. İp eskiyse `return`. `kalan` 1 ise `bitir(p, false)`. Değilse `ip` + (`kalan` - 1) parçasını `panel` rengine boya, `kalan - 1` ile kendini yeniden kur.
2. `handler`: oyuncunun `OYUN` kaydı yoksa tuvali kapat. Script yeniden yüklenince kayıt silinir, ekran açık kalır.
```

```baslangic
var TUSLAR = ["W", "A", "S", "D"];
var ADIM = 5;      // ipin bir parçası kaç tickte biter
var PARCA = 8;
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var oyun = { sira: karistir(), no: 0 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(c, p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false).closable(false);

    ui.rect(10, 4, 180, 64).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.rect(13 + k * 22, 56, 20, 5).id("ip" + k).color("amber");
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(c, p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        bitir(p, true);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.color("ip" + k, "amber");
    }

    ipKisalt(c, p, oyun, oyun.no, PARCA);
}

function ipKisalt(c, p, oyun, no, kalan)
{
    // ADIM tick sonra uyan, bir parça söndür
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (!oyun)
    {
        return;
    }

    if (String(c.getValue("kind")) !== "button")
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, false);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(c, p, oyun);
}

function bitir(p, kazandi)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    if (kazandi)
    {
        p.getStates().add("balik", 1);
    }

    p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");
}
```

```cozum
var TUSLAR = ["W", "A", "S", "D"];
var ADIM = 5;      // ipin bir parçası kaç tickte biter
var PARCA = 8;
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var oyun = { sira: karistir(), no: 0 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(c, p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false).closable(false);

    ui.rect(10, 4, 180, 64).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.rect(13 + k * 22, 56, 20, 5).id("ip" + k).color("amber");
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(c, p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        bitir(p, true);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.color("ip" + k, "amber");
    }

    ipKisalt(c, p, oyun, oyun.no, PARCA);
}

function ipKisalt(c, p, oyun, no, kalan)
{
    c.scheduleScript(ADIM, function (c2)
    {
        // Tuşa basıldıysa ya da oyun bittiyse bu ip eskidir
        if (OYUN[p.getName()] !== oyun || oyun.no !== no)
        {
            return;
        }

        if (kalan === 1)
        {
            bitir(p, false);
            return;
        }

        p.getAthenaUI().color("ip" + (kalan - 1), "panel");
        ipKisalt(c2, p, oyun, no, kalan - 1);
    });
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (!oyun)
    {
        p.closeAthenaUI();
        return;
    }

    if (String(c.getValue("kind")) !== "button")
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, false);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(c, p, oyun);
}

function bitir(p, kazandi)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    if (kazandi)
    {
        p.getStates().add("balik", 1);
    }

    p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");
}
```

```baska
var TUSLAR = ["W", "A", "S", "D"];
var ADIM = 5;      // ipin bir parçası kaç tickte biter
var PARCA = 8;
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var oyun = { sira: karistir(), no: 0 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(c, p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false).closable(false);

    ui.rect(10, 4, 180, 64).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.rect(13 + k * 22, 56, 20, 5).id("ip" + k).color("amber");
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(c, p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        bitir(p, true);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.color("ip" + k, "amber");
    }

    ipKisalt(c, p, oyun, oyun.no, PARCA);
}

function ipKisalt(c, p, oyun, no, kalan)
{
    c.scheduleScript(ADIM, function (c2)
    {
        // Tuşa basıldıysa ya da oyun bittiyse bu ip eskidir
        if (OYUN[p.getName()] === oyun && oyun.no === no)
        {
            if (kalan > 1)
            {
                p.getAthenaUI().color("ip" + (kalan - 1), "panel");
                ipKisalt(c2, p, oyun, no, kalan - 1);
            }
            else
            {
                bitir(p, false);
            }
        }
    });
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (!oyun)
    {
        p.closeAthenaUI();
        return;
    }

    if (String(c.getValue("kind")) !== "button")
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, false);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(c, p, oyun);
}

function bitir(p, kazandi)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    if (kazandi)
    {
        p.getStates().add("balik", 1);
    }

    p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");
}
```

```yanlis
var TUSLAR = ["W", "A", "S", "D"];
var ADIM = 5;      // ipin bir parçası kaç tickte biter
var PARCA = 8;
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var oyun = { sira: karistir(), no: 0 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(c, p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false).closable(false);

    ui.rect(10, 4, 180, 64).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.rect(13 + k * 22, 56, 20, 5).id("ip" + k).color("amber");
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(c, p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        bitir(p, true);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.color("ip" + k, "amber");
    }

    ipKisalt(c, p, oyun, oyun.no, PARCA);
}

function ipKisalt(c, p, oyun, no, kalan)
{
    c.scheduleScript(ADIM, function (c2)
    {
        // Tuşa basıldıysa ya da oyun bittiyse bu ip eskidir
        if (OYUN[p.getName()] !== oyun || oyun.no !== no)
        {
            return;
        }

        if (kalan === 1)
        {
            delete OYUN[p.getName()];
            p.sendTitle("§cİp koptu");
            return;
        }

        p.getAthenaUI().color("ip" + (kalan - 1), "panel");
        ipKisalt(c2, p, oyun, no, kalan - 1);
    });
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (!oyun)
    {
        p.closeAthenaUI();
        return;
    }

    if (String(c.getValue("kind")) !== "button")
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, false);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(c, p, oyun);
}

function bitir(p, kazandi)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    if (kazandi)
    {
        p.getStates().add("balik", 1);
    }

    p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");
}
```

```yanlis
var TUSLAR = ["W", "A", "S", "D"];
var ADIM = 5;      // ipin bir parçası kaç tickte biter
var PARCA = 8;
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var oyun = { sira: karistir(), no: 0 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(c, p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false).closable(false);

    ui.rect(10, 4, 180, 64).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.rect(13 + k * 22, 56, 20, 5).id("ip" + k).color("amber");
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(c, p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        bitir(p, true);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.color("ip" + k, "amber");
    }

    ipKisalt(c, p, oyun, oyun.no, PARCA);
}

function ipKisalt(c, p, oyun, no, kalan)
{
    c.scheduleScript(ADIM, function (c2)
    {
        // Tuşa basıldıysa ya da oyun bittiyse bu ip eskidir
        if (OYUN[p.getName()] !== oyun)
        {
            return;
        }

        if (kalan === 1)
        {
            bitir(p, false);
            return;
        }

        p.getAthenaUI().color("ip" + (kalan - 1), "panel");
        ipKisalt(c2, p, oyun, no, kalan - 1);
    });
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (!oyun)
    {
        p.closeAthenaUI();
        return;
    }

    if (String(c.getValue("kind")) !== "button")
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, false);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(c, p, oyun);
}

function bitir(p, kazandi)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    if (kazandi)
    {
        p.getStates().add("balik", 1);
    }

    p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");
}
```

```yanlis
var TUSLAR = ["W", "A", "S", "D"];
var ADIM = 5;      // ipin bir parçası kaç tickte biter
var PARCA = 8;
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var oyun = { sira: karistir(), no: 0 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(c, p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false).closable(false);

    ui.rect(10, 4, 180, 64).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.rect(13 + k * 22, 56, 20, 5).id("ip" + k).color("amber");
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(c, p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        bitir(p, true);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.color("ip" + k, "amber");
    }

    ipKisalt(c, p, oyun, oyun.no, PARCA);
}

function ipKisalt(c, p, oyun, no, kalan)
{
    c.scheduleScript(ADIM * kalan, function (c2)
    {
        // Tuşa basıldıysa ya da oyun bittiyse bu ip eskidir
        if (OYUN[p.getName()] !== oyun || oyun.no !== no)
        {
            return;
        }

        if (kalan === 1)
        {
            bitir(p, false);
            return;
        }

        p.getAthenaUI().color("ip" + (kalan - 1), "panel");
        ipKisalt(c2, p, oyun, no, kalan - 1);
    });
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (!oyun)
    {
        p.closeAthenaUI();
        return;
    }

    if (String(c.getValue("kind")) !== "button")
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, false);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(c, p, oyun);
}

function bitir(p, kazandi)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    if (kazandi)
    {
        p.getStates().add("balik", 1);
    }

    p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");
}
```

```yanlis
var TUSLAR = ["W", "A", "S", "D"];
var ADIM = 5;      // ipin bir parçası kaç tickte biter
var PARCA = 8;
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var oyun = { sira: karistir(), no: 0 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(c, p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false).closable(false);

    ui.rect(10, 4, 180, 64).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.rect(13 + k * 22, 56, 20, 5).id("ip" + k).color("amber");
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(c, p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        bitir(p, true);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.color("ip" + k, "amber");
    }

    ipKisalt(c, p, oyun, oyun.no, PARCA);
}

function ipKisalt(c, p, oyun, no, kalan)
{
    c.scheduleScript(ADIM, function (c2)
    {
        // Tuşa basıldıysa ya da oyun bittiyse bu ip eskidir
        if (OYUN[p.getName()] !== oyun || oyun.no !== no)
        {
            return;
        }

        if (kalan === 1)
        {
            bitir(p, false);
            return;
        }

        p.getAthenaUI().color("ip" + (kalan - 1), "panel");
        ipKisalt(c2, p, oyun, no, kalan - 1);
    });
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (!oyun)
    {
        return;
    }

    if (String(c.getValue("kind")) !== "button")
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, false);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(c, p, oyun);
}

function bitir(p, kazandi)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    if (kazandi)
    {
        p.getStates().add("balik", 1);
    }

    p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");
}
```

```ipucu
Gövde `c.scheduleScript(ADIM, function (c2) { ... });` İlk soru: `if (OYUN[p.getName()] !== oyun || oyun.no !== no) return;`. En sonda `ipKisalt(c2, p, oyun, no, kalan - 1);` ile kendini yeniden kurar.
```

```denetim
function oyunu(d) { var o = d.al("OYUN")[d.ben.ad]; d.olsun(o, "OYUN kutusunda oyuncunun kaydı yok."); return o; }
function ip(d) { return d.acikTuval().ogeler.filter(function (n) { return /^ip/.test(n.id || "") && n.renk === "amber"; }).length; }
dene("Hiç basmayan da çıkabiliyor", function (d) { d.calistir(); d.olsun(!d.tuvalKapat(), "Esc bu tuvali kapatabiliyor. closable(false) kalmalıydı."); d.bekle(60); d.olsun(!d.tuval(), "60 tick geçti, ip çoktan kopmalıydı ama tuval açık. Oyuncu ekranda kilitli kaldı."); d.olsun(d.ekranda("İp koptu"), "Süre bitti ama ekranda \"İp koptu\" yazmadı."); });
dene("İp parça parça kısalıyor", function (d) { d.calistir(); d.olsun(ip(d) === 8, "Başta 8 parça da amber olmalıydı, " + ip(d) + " tanesi öyle."); d.bekle(25); d.olsun(d.tuval(), "Oyun 25 tickte bitti. İp 8 parça, her biri en az 5 tick sürmeli."); d.olsun(ip(d) >= 3 && ip(d) <= 5, "25 tick geçti, ipin yarısı sönmeliydi. " + ip(d) + " parça hâlâ amber."); });
dene("Eski ip yeni tuşu koparmıyor", function (d) { d.calistir(); var o = oyunu(d); d.bekle(35); d.tuvalBas(o.sira[0]); d.olsun(ip(d) === 8, "Yeni tuşta ip baştan dolmalıydı, " + ip(d) + " parça var."); d.bekle(21); d.olsun(d.tuval(), "İkinci tuş yanalı 21 tick oldu, ip koptu. İlk tuşun zamanlayıcısı hâlâ sayıyor: no değiştiyse dursun."); d.olsun(ip(d) >= 3, "İkinci tuşun ipi iki kat hızlı kısalıyor. Eski ipin zamanlayıcısı da parça söndürüyor."); });
dene("Kaydı silinen de çıkabiliyor", function (d) { d.calistir(); delete d.al("OYUN")[d.ben.ad]; d.bekle(60); d.tuval() && d.tuvalBas("W"); d.olsun(!d.tuval(), "OYUN kaydı silindi (script yeniden yüklenince böyle olur). Oyuncu tuşa basıyor ama tuval kapanmıyor: kilitli kaldı."); });
dene("Kaydı silinenin ipi hata çıkarmıyor", function (d) { d.calistir(); delete d.al("OYUN")[d.ben.ad]; d.tuval() && d.tuvalBas("W"); d.temizle(); d.bekle(60); d.olsun(!d.ekranda("İp koptu"), "Oyun kaydı silinmişti ama eski ipin zamanlayıcısı saymayı sürdürüp ipi kopardı. OYUN kaydı değiştiyse dursun."); });
```

## Zor hali: ip her turda incelsin
ortam: {"athena": true, "defterGoster": true, "tuslar": [{"tus": "R", "fonksiyon": "main"}], "kontrol": [["tus", "R", "Olta at"]]}
bravo: Kolay başlıyor, sonunda nefes kesiyor. Oyunların "bir tur daha" dedirten sırrı bu.

Bir balık yetmez. Yakalayınca oyun bitmesin, **yeni tur** başlasın ve ip her turda biraz daha çabuk kısalsın. İp kopunca kaç balık tuttuğunu söyle.

Tur numarası `oyun.tur`da, ipin hızı `oyun.adim`da dursun: 1. turda 5 tick, sonra 4, 3, 2. **2'nin altına inmesin.** Yoksa ip, oyuncu tuşu görmeden kopar.

> Tuzak: Kapaktaki harf sonradan değişmez: `text`, `key` için çalışmaz. Yeni turda tuvali yeni sırayla **yeniden aç**, eskisinin yerini alır.

```gorev
1. `yeniTur(c, p, tur)`: oyunu kur, tuvali aç, `siradaki`yi çağır. `main` onu 1 ile çağırsın. İpin bir parçası 1. turda 5 tickte kopsun, sonra 4, 3, 2; 2'nin altına inmesin.
2. Dört tuş bitince `balik`ı 1 artır ve `yeniTur`u `oyun.tur + 1` ile çağır.
3. İp kopunca başlıkta `İp koptu`, altında tutulan balık sayısı yazsın: `3 balık`.
```

```baslangic
var TUSLAR = ["W", "A", "S", "D"];
var ADIM = 5;      // ipin bir parçası kaç tickte biter
var PARCA = 8;
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    var oyun = { sira: karistir(), no: 0 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(c, p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false).closable(false);

    ui.rect(10, 4, 180, 64).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.rect(13 + k * 22, 56, 20, 5).id("ip" + k).color("amber");
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(c, p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        bitir(p, true);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.color("ip" + k, "amber");
    }

    ipKisalt(c, p, oyun, oyun.no, PARCA);
}

function ipKisalt(c, p, oyun, no, kalan)
{
    c.scheduleScript(ADIM, function (c2)
    {
        // Tuşa basıldıysa ya da oyun bittiyse bu ip eskidir
        if (OYUN[p.getName()] !== oyun || oyun.no !== no)
        {
            return;
        }

        if (kalan === 1)
        {
            bitir(p, false);
            return;
        }

        p.getAthenaUI().color("ip" + (kalan - 1), "panel");
        ipKisalt(c2, p, oyun, no, kalan - 1);
    });
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (!oyun)
    {
        p.closeAthenaUI();
        return;
    }

    if (String(c.getValue("kind")) !== "button")
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, false);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(c, p, oyun);
}

function bitir(p, kazandi)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    if (kazandi)
    {
        p.getStates().add("balik", 1);
    }

    p.sendTitle(kazandi ? "§aYakaladın!" : "§cİp koptu");
}
```

```cozum
var TUSLAR = ["W", "A", "S", "D"];
var PARCA = 8;
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    yeniTur(c, p, 1);
}

function yeniTur(c, p, tur)
{
    var oyun = { sira: karistir(), no: 0, tur: tur, adim: Math.max(2, 6 - tur) };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(c, p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false).closable(false);

    ui.rect(10, 4, 180, 64).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.rect(13 + k * 22, 56, 20, 5).id("ip" + k).color("amber");
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(c, p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        p.getStates().add("balik", 1);
        p.sendActionBar("§a" + oyun.tur + ". balık! İp inceliyor...");
        yeniTur(c, p, oyun.tur + 1);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.color("ip" + k, "amber");
    }

    ipKisalt(c, p, oyun, oyun.no, PARCA);
}

function ipKisalt(c, p, oyun, no, kalan)
{
    c.scheduleScript(oyun.adim, function (c2)
    {
        // Tuşa basıldıysa ya da oyun bittiyse bu ip eskidir
        if (OYUN[p.getName()] !== oyun || oyun.no !== no)
        {
            return;
        }

        if (kalan === 1)
        {
            bitir(p, oyun);
            return;
        }

        p.getAthenaUI().color("ip" + (kalan - 1), "panel");
        ipKisalt(c2, p, oyun, no, kalan - 1);
    });
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (!oyun)
    {
        p.closeAthenaUI();
        return;
    }

    if (String(c.getValue("kind")) !== "button")
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, oyun);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(c, p, oyun);
}

function bitir(p, oyun)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    p.sendSubtitle("§f" + (oyun.tur - 1) + " balık");
    p.sendTitle("§cİp koptu");
}
```

```baska
var TUSLAR = ["W", "A", "S", "D"];
var PARCA = 8;
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    yeniTur(c, p, 1);
}

function yeniTur(c, p, tur)
{
    var hiz = [5, 4, 3, 2];
    var oyun = { sira: karistir(), no: 0, tur: tur, adim: hiz[Math.min(tur, hiz.length) - 1] };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(c, p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false).closable(false);

    ui.rect(10, 4, 180, 64).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.rect(13 + k * 22, 56, 20, 5).id("ip" + k).color("amber");
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(c, p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        p.getStates().add("balik", 1);
        p.sendActionBar("§a" + oyun.tur + ". balık! İp inceliyor...");
        yeniTur(c, p, oyun.tur + 1);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.color("ip" + k, "amber");
    }

    ipKisalt(c, p, oyun, oyun.no, PARCA);
}

function ipKisalt(c, p, oyun, no, kalan)
{
    c.scheduleScript(oyun.adim, function (c2)
    {
        // Tuşa basıldıysa ya da oyun bittiyse bu ip eskidir
        if (OYUN[p.getName()] !== oyun || oyun.no !== no)
        {
            return;
        }

        if (kalan === 1)
        {
            bitir(p, oyun);
            return;
        }

        p.getAthenaUI().color("ip" + (kalan - 1), "panel");
        ipKisalt(c2, p, oyun, no, kalan - 1);
    });
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (!oyun)
    {
        p.closeAthenaUI();
        return;
    }

    if (String(c.getValue("kind")) !== "button")
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, oyun);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(c, p, oyun);
}

function bitir(p, oyun)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    p.sendSubtitle("§f" + (oyun.tur - 1) + " balık");
    p.sendTitle("§cİp koptu");
}
```

```yanlis
var TUSLAR = ["W", "A", "S", "D"];
var PARCA = 8;
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    yeniTur(c, p, 1);
}

function yeniTur(c, p, tur)
{
    var oyun = { sira: karistir(), no: 0, tur: tur, adim: 6 - tur };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(c, p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false).closable(false);

    ui.rect(10, 4, 180, 64).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.rect(13 + k * 22, 56, 20, 5).id("ip" + k).color("amber");
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(c, p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        p.getStates().add("balik", 1);
        p.sendActionBar("§a" + oyun.tur + ". balık! İp inceliyor...");
        yeniTur(c, p, oyun.tur + 1);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.color("ip" + k, "amber");
    }

    ipKisalt(c, p, oyun, oyun.no, PARCA);
}

function ipKisalt(c, p, oyun, no, kalan)
{
    c.scheduleScript(oyun.adim, function (c2)
    {
        // Tuşa basıldıysa ya da oyun bittiyse bu ip eskidir
        if (OYUN[p.getName()] !== oyun || oyun.no !== no)
        {
            return;
        }

        if (kalan === 1)
        {
            bitir(p, oyun);
            return;
        }

        p.getAthenaUI().color("ip" + (kalan - 1), "panel");
        ipKisalt(c2, p, oyun, no, kalan - 1);
    });
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (!oyun)
    {
        p.closeAthenaUI();
        return;
    }

    if (String(c.getValue("kind")) !== "button")
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, oyun);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(c, p, oyun);
}

function bitir(p, oyun)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    p.sendSubtitle("§f" + (oyun.tur - 1) + " balık");
    p.sendTitle("§cİp koptu");
}
```

```yanlis
var TUSLAR = ["W", "A", "S", "D"];
var PARCA = 8;
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    yeniTur(c, p, 1);
}

function yeniTur(c, p, tur)
{
    var oyun = { sira: karistir(), no: 0, tur: tur, adim: 5 };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(c, p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false).closable(false);

    ui.rect(10, 4, 180, 64).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.rect(13 + k * 22, 56, 20, 5).id("ip" + k).color("amber");
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(c, p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        p.getStates().add("balik", 1);
        p.sendActionBar("§a" + oyun.tur + ". balık! İp inceliyor...");
        yeniTur(c, p, oyun.tur + 1);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.color("ip" + k, "amber");
    }

    ipKisalt(c, p, oyun, oyun.no, PARCA);
}

function ipKisalt(c, p, oyun, no, kalan)
{
    c.scheduleScript(oyun.adim, function (c2)
    {
        // Tuşa basıldıysa ya da oyun bittiyse bu ip eskidir
        if (OYUN[p.getName()] !== oyun || oyun.no !== no)
        {
            return;
        }

        if (kalan === 1)
        {
            bitir(p, oyun);
            return;
        }

        p.getAthenaUI().color("ip" + (kalan - 1), "panel");
        ipKisalt(c2, p, oyun, no, kalan - 1);
    });
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (!oyun)
    {
        p.closeAthenaUI();
        return;
    }

    if (String(c.getValue("kind")) !== "button")
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, oyun);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(c, p, oyun);
}

function bitir(p, oyun)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    p.sendSubtitle("§f" + (oyun.tur - 1) + " balık");
    p.sendTitle("§cİp koptu");
}
```

```yanlis
var TUSLAR = ["W", "A", "S", "D"];
var PARCA = 8;
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    yeniTur(c, p, 1);
}

function yeniTur(c, p, tur)
{
    var oyun = { sira: karistir(), no: 0, tur: tur, adim: Math.max(2, 6 - tur) };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(c, p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false).closable(false);

    ui.rect(10, 4, 180, 64).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.rect(13 + k * 22, 56, 20, 5).id("ip" + k).color("amber");
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(c, p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        p.getStates().add("balik", 1);
        p.sendActionBar("§a" + oyun.tur + ". balık! İp inceliyor...");
        oyun.sira = karistir();
        oyun.no = 0;
        oyun.tur++;
        oyun.adim = Math.max(2, 6 - oyun.tur);
        siradaki(c, p, oyun);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.color("ip" + k, "amber");
    }

    ipKisalt(c, p, oyun, oyun.no, PARCA);
}

function ipKisalt(c, p, oyun, no, kalan)
{
    c.scheduleScript(oyun.adim, function (c2)
    {
        // Tuşa basıldıysa ya da oyun bittiyse bu ip eskidir
        if (OYUN[p.getName()] !== oyun || oyun.no !== no)
        {
            return;
        }

        if (kalan === 1)
        {
            bitir(p, oyun);
            return;
        }

        p.getAthenaUI().color("ip" + (kalan - 1), "panel");
        ipKisalt(c2, p, oyun, no, kalan - 1);
    });
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (!oyun)
    {
        p.closeAthenaUI();
        return;
    }

    if (String(c.getValue("kind")) !== "button")
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, oyun);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(c, p, oyun);
}

function bitir(p, oyun)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    p.sendSubtitle("§f" + (oyun.tur - 1) + " balık");
    p.sendTitle("§cİp koptu");
}
```

```yanlis
var TUSLAR = ["W", "A", "S", "D"];
var PARCA = 8;
var OYUN = {};

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu oyun Athena UI ister.");
        return;
    }

    yeniTur(c, p, 1);
}

function yeniTur(c, p, tur)
{
    var oyun = { sira: karistir(), no: 0, tur: tur, adim: Math.max(2, 6 - tur) };

    OYUN[p.getName()] = oyun;
    p.openAthenaUI(ciz(c, oyun.sira));
    siradaki(c, p, oyun);
}

function karistir()
{
    var sira = [];

    while (sira.length < 4)
    {
        sira.push(TUSLAR[Math.floor(Math.random() * TUSLAR.length)]);
    }

    return sira;
}

function ciz(c, sira)
{
    var ui = mappet.createAthenaUI(c, "handler").id("balik").size(200, 130).background(false).closable(false);

    ui.rect(10, 4, 180, 64).color("#99000000");

    for (var i = 0; i < sira.length; i++)
    {
        ui.key(sira[i], 28 + i * 38, 10).wh(30, 30).id("tus" + i);
        ui.rect(28 + i * 38, 44, 30, 4).id("iz" + i);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.rect(13 + k * 22, 56, 20, 5).id("ip" + k).color("amber");
    }

    ui.button("W", "W", 84, 76, 32, 22);
    ui.button("A", "A", 48, 102, 32, 22);
    ui.button("S", "S", 84, 102, 32, 22);
    ui.button("D", "D", 120, 102, 32, 22);

    return ui;
}

function siradaki(c, p, oyun)
{
    if (oyun.no >= oyun.sira.length)
    {
        p.getStates().add("balik", 1);
        p.sendActionBar("§a" + oyun.tur + ". balık! İp inceliyor...");
        yeniTur(c, p, oyun.tur + 1);
        return;
    }

    var ui = p.getAthenaUI();

    for (var i = 0; i < oyun.sira.length; i++)
    {
        ui.value("tus" + i, i === oyun.no ? 1 : 0);
    }

    for (var k = 0; k < PARCA; k++)
    {
        ui.color("ip" + k, "amber");
    }

    ipKisalt(c, p, oyun, oyun.no, PARCA);
}

function ipKisalt(c, p, oyun, no, kalan)
{
    c.scheduleScript(oyun.adim, function (c2)
    {
        // Tuşa basıldıysa ya da oyun bittiyse bu ip eskidir
        if (OYUN[p.getName()] !== oyun || oyun.no !== no)
        {
            return;
        }

        if (kalan === 1)
        {
            bitir(p, oyun);
            return;
        }

        p.getAthenaUI().color("ip" + (kalan - 1), "panel");
        ipKisalt(c2, p, oyun, no, kalan - 1);
    });
}

function handler(c)
{
    var p = c.getSubject(), oyun = OYUN[p.getName()];

    if (!oyun)
    {
        p.closeAthenaUI();
        return;
    }

    if (String(c.getValue("kind")) !== "button")
    {
        return;
    }

    if (String(c.getValue("id")) !== oyun.sira[oyun.no])
    {
        bitir(p, oyun);
        return;
    }

    p.getAthenaUI().color("iz" + oyun.no, "green");
    p.playStaticSound("minecraft:block.note.pling", 1, 1 + oyun.no * 0.2);
    oyun.no++;
    siradaki(c, p, oyun);
}

function bitir(p, oyun)
{
    delete OYUN[p.getName()];
    p.closeAthenaUI();

    p.sendSubtitle("§f" + oyun.tur + " balık");
    p.sendTitle("§cİp koptu");
}
```

```ipucu
`main`deki üç satırı `yeniTur`a taşı, nesneye `tur: tur, adim: Math.max(2, 6 - tur)` ekle. `ipKisalt` artık `ADIM` yerine `oyun.adim` tick bekler. `bitir`e oyunu ver ki kaçıncı turda olduğunu bilsin.
```

```denetim
function oyunu(d) { var o = d.al("OYUN")[d.ben.ad]; d.olsun(o, "OYUN kutusunda oyuncunun kaydı yok. Oyun bitmiş olmalı."); return o; }
function turGec(d) { oyunu(d).sira.slice().forEach(function (h) { d.tuvalBas(h); }); d.olsun(d.tuval(), "Dört tuşa da doğru basıldı ama yeni tur açılmadı."); }
function sure(d, n) { d.calistir(); for (var i = 1; i < n; i++) turGec(d); for (var t = 0; d.tuval() && t < 120; t++) d.bekle(1); return t; }
dene("Yakalayınca yeni tur açılıyor", function (d) { for (var i = 0; i < 6; i++) { d.calistir(); turGec(d); var o = oyunu(d), h = d.acikTuval().turden("key").map(function (n) { return n.tus; }).join(" "); d.olsun(h === o.sira.join(" "), "Yeni sıra " + o.sira.join(" ") + " ama kapaklarda hâlâ " + h + " yazıyor. Tuvali yeni sırayla yeniden aç."); } d.olsun(d.oyuncu.getStates().getNumber("balik") === 6, "6 balık yakalandı, defterde " + d.oyuncu.getStates().getNumber("balik") + " var."); });
dene("İp her turda daha çabuk kopuyor", function (d) { var a = sure(d, 1), b = sure(d, 2), e = sure(d, 3); d.olsun(a > b && b > e, "İp 1. turda " + a + ", 2. turda " + b + ", 3. turda " + e + " tick dayandı. Her tur bir öncekinden kısa olmalıydı."); });
dene("İpin bir alt sınırı var", function (d) { var n = sure(d, 12); d.olsun(n >= 20, "12. turda ip " + n + " tickte koptu. Hiç kimse yetişemez. adim 2'nin altına inmemeli."); });
dene("Sonunda sayı doğru", function (d) { d.calistir(); turGec(d); turGec(d); turGec(d); d.bekle(80); d.olsun(!d.tuval(), "80 tick beklendi, oyun hâlâ açık."); d.olsun(d.ekranda("İp koptu") && d.ekranda("3 balık"), "3 balık tutulup ip koptu. Başlığın altında \"3 balık\" yazmalıydı, " + (d.altbaslik().length ? "\"" + d.altbaslik().pop().replace(/§./g, "") + "\" yazdı." : "hiçbir şey yazmadı.")); });
dene("Yanlış tuş da oyunu bitiriyor", function (d) { d.calistir(); turGec(d); turGec(d); var o = oyunu(d), y = ["W", "A", "S", "D"].filter(function (h) { return h !== o.sira[0]; })[0]; d.tuvalBas(y); d.olsun(!d.tuval() && d.ekranda("İp koptu") && d.ekranda("2 balık"), "İki balıktan sonra yanlış tuşa basıldı. Oyun bitmeli, \"İp koptu\" ve \"2 balık\" yazmalıydı."); });
dene("Parça süresi 5, 4, 3, 2, sonra hep 2", function (d) { [5, 4, 3, 2, 2].forEach(function (a, i) { var t = sure(d, i + 1); d.olsun(t >= a * 8 - 1 && t <= a * 8 + 8, (i + 1) + ". turda ip " + t + " tick dayandı, sekiz parçanın her biri " + a + " tickte kopsaydı " + (a * 8 + 7) + " tick kadar sürerdi. Süreyi 6 - tur ile bul, 2'nin altına indirme."); }); });
dene("Her tur bir balık", function (d) { d.calistir(); for (var i = 1; i <= 3; i++) { turGec(d); var n = d.oyuncu.getStates().getNumber("balik"); d.olsun(n === i, i + ". tur bitti, defterde " + n + " balık var, " + i + " olmalıydı. Her turda yalnız 1 artır."); } });
```

## Kendi oyununda yap

Tuval ister: adanmış sunucu, Mappet 1.3.18 ya da üstü, oyuncuda athena-ui 1.6.0 ya da üstü.

```liste
- **Zor hali** adımındaki scripti `balik` adıyla kaydet, R tuşuna bağla. :: **Sunucu ayarları** bölümünde **Tetikleyici kısayol tuşlarını düzenle...** düğmesi. Script `balik`, fonksiyon `main`.
- Oyunu aç ve hiçbir şeye basma. :: Yaklaşık iki saniye sonra ip kopmalı, fare sana geri dönmeli.
- Oyun açıkken R'ye bas. :: Hiçbir şey olmamalı. Ekran açıkken kısayol tuşları susar.
- Hızı kendi oyuncularına göre ayarla. :: Gerçek sunucuda gecikme vardır. Yetişemiyorlarsa `6 - tur` yerine `8 - tur` dene.
- Balıklara bir değer ver. :: `balik` sayısını **Konu projesi: market** dersindeki gibi altına çevirebilirsin.
```

## Son

- `background(false)` tuvali çerçevesiz yapar ama ekran olmaktan çıkarmaz: oyuncu yürüyemez.
- `key` resimdir, basılan şey `button`dur. Kısayol tuşu tuvali açar, içeride çalışmaz.
- `closable(false)` yazdıysan her yolun sonunda `closeAthenaUI()` olmalı: kazanma, kaybetme, süre, kayıp kayıt.
- Zamanlayıcı uyanınca önce sorar: "Bu iş hâlâ benim mi?"

Arayüz konusu burada bitti: panel, HUD ve tuval artık elinde. Sıradaki derste kodu bir kenara bırakıp aynı işleri **düğümlerle** kuracaksın.
