# JSON ile sakla
slug: json-ile-sakla
seviye: zor
bolum: Kalıcı veri
sure: 5
simge: enchanted_book
ozet: Defterin bir sayfası sayı ya da yazı tutar. JSON ile o sayfaya koca bir nesne sığar.
hedef: Oyuncunun evlerini tek defter sayfasında saklayan, istediği kadar ev ekleyebilen bir sistem kuracaksın.

Defter yalnız iki şey bilir: sayı ve yazı. Peki bir oyuncunun beş evi, her evin üç koordinatı varsa? `ev1_x`, `ev1_y`, `ev1_z`, `ev2_x`... on beş sayfa ve sayması da sana kalır.

Çözüm: nesneyi **yazıya çevir**, tek sayfaya koy, okurken geri çevir.

```javascript
var yazi = JSON.stringify({ x: 10, y: 64 });   // '{"x":10,"y":64}'
var nesne = JSON.parse(yazi);                  // yeniden nesne: nesne.x 10
```

## Nesneyi deftere koy
ortam: {"defterGoster": true}
bravo: Deftere bak: bütün profil tek satırda.

Bu script nesneyi doğrudan `setString`e veriyor. Deftere `[object Object]` yazılıyor ve içindeki her şey kayboluyor. Hata da çıkmıyor.

```gorev
Profili `JSON.stringify` ile yazıya çevirip kaydet. Sonra defterden oku, `JSON.parse` ile geri çevir ve `Seviye: 3, görev: 2` yaz (görev sayısı listenin uzunluğu).
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        s = p.getStates();

    var profil = { seviye: 3, gorevler: ["kurt", "maden"] };

    s.setString("profil", profil);

    var geri = s.getString("profil");

    p.send("Seviye: " + geri.seviye);
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        s = p.getStates();

    var profil = { seviye: 3, gorevler: ["kurt", "maden"] };

    s.setString("profil", JSON.stringify(profil));

    var geri = JSON.parse(s.getString("profil"));

    p.send("Seviye: " + geri.seviye + ", görev: " + geri.gorevler.length);
}
```

```ipucu
Yazarken: `s.setString("profil", JSON.stringify(profil));` Okurken: `JSON.parse(s.getString("profil"))`
```

```denetim
dene("Defterde gerçek JSON var", function (d) { d.calistir(); var y = d.oyuncu.getStates().getString("profil"); d.olsun(y !== "[object Object]", "Defterde \"[object Object]\" yazıyor: nesne yazıya çevrilmemiş."); var n = null; try { n = JSON.parse(y); } catch (e) { } d.olsun(n && n.seviye === 3 && n.gorevler.length === 2, "Defterdeki yazı profile geri çevrilemiyor: \"" + y + "\""); });
dene("Geri okunuyor", function (d) { d.calistir(); d.olsun(d.gordu("seviye: 3, gorev: 2"), "\"" + d.sonMesaj() + "\" yazdı."); });
```

## Ne kaybolur?
Aşağıdaki nesne `JSON.stringify` ile yazıya çevrilip geri çevriliyor. Hangi alan geri **gelmez**?

`{ ad: "Kılıç", guc: 7, efektler: ["hız"], vur: function (p) { ... } }`

```secenek
- [ ] `ad`, çünkü içinde Türkçe harf var. :: Türkçe harfler sorunsuz gider gelir.
- [ ] `efektler`, çünkü bir dizi. :: Diziler ve iç içe nesneler olduğu gibi döner.
- [x] `vur`, çünkü bir fonksiyon. :: Doğru. JSON yalnız veri taşır: sayı, yazı, doğru/yanlış, null, dizi, nesne. Fonksiyonlar, `undefined` ve oyuncu, eşya gibi oyun nesneleri sessizce düşer ya da bozulur. Oyuncu yerine adını, eşya yerine kimliğini sakla.
```

## Oku, değiştir, yaz
ortam: {"taze": "kod", "tetik": "sohbet", "mesaj": "!ev kaydet kamp", "defterGoster": true}
bravo: Tek sayfada sınırsız ev. Sınır koymak da artık tek satır.

JSON sayfasıyla çalışmanın üç adımı vardır ve hepsi aynı anda yapılır: **oku**, **değiştir**, **yaz**. İlk iki adımı yapıp yazmayı unutmak en sık yapılan hatadır; değişiklik yalnız kutuda kalır.

Hazır `evleriOku` fonksiyonuna bak: sayfa yoksa boş nesne `{}` verir. `JSON.parse("")` hata fırlatır, o yüzden önce soruyor.

`pos` bir oyun nesnesidir, `JSON.stringify` onu yazmaz. `evler[ad] = pos` dersen deftere boş ev gider. Sayıları tek tek al: `x: pos.x` gibi.

```gorev
`!ev kaydet <ad>` oyuncunun yerini `evler[ad]` içinde `{ x: …, y: …, z: … }` nesnesi olarak saklasın (sayılar `pos` içinde) ve `Ev kaydedildi: <ad>` yazsın. `!ev <ad>` oraya ışınlasın; ev yoksa `Böyle bir evin yok.` yazsın.
```

```baslangic
function evleriOku(p)
{
    var yazi = p.getStates().getString("evler");

    return yazi ? JSON.parse(yazi) : {};
}

function evleriYaz(p, evler)
{
    p.getStates().setString("evler", JSON.stringify(evler));
}

function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!ev") return;

    c.cancel();

    var evler = evleriOku(p),
        pos = p.getPosition();

    if (parca[1] === "kaydet")
    {
        // parca[2] adıyla kaydet
        return;
    }

    // parca[1] adlı eve ışınla
}
```

```cozum
function evleriOku(p)
{
    var yazi = p.getStates().getString("evler");

    return yazi ? JSON.parse(yazi) : {};
}

function evleriYaz(p, evler)
{
    p.getStates().setString("evler", JSON.stringify(evler));
}

function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!ev") return;

    c.cancel();

    var evler = evleriOku(p),
        pos = p.getPosition();

    if (parca[1] === "kaydet")
    {
        evler[parca[2]] = { x: pos.x, y: pos.y, z: pos.z };
        evleriYaz(p, evler);
        p.send("§aEv kaydedildi: " + parca[2]);
        return;
    }

    var ev = evler[parca[1]];

    if (!ev)
    {
        p.send("§cBöyle bir evin yok.");
        return;
    }

    p.setPosition(ev.x, ev.y, ev.z);
    p.send("§aEve döndün: " + parca[1]);
}
```

```ipucu
Kaydederken üç satır: `evler[parca[2]] = { x: pos.x, y: pos.y, z: pos.z };`, sonra `evleriYaz(p, evler);`, sonra mesaj.
```

```ipucu
Işınlarken: `var ev = evler[parca[1]];` Yoksa mesaj ve `return;`, varsa `p.setPosition(ev.x, ev.y, ev.z);`
```

```denetim
dene("Kaydedip dönüyor", function (d, kod) { d.oyuncu.setPosition(5, 64, 5); d.yaz("!ev kaydet kamp"); d.oyuncu.setPosition(-3, 64, 0); d.yaz("!ev kamp"); var k = d.oyuncu.getPosition(); if (k.x !== 5 && /\]\s*=\s*(pos|p\.getPosition\(\))\s*;/.test(kod.temiz)) d.olsun(false, "Deftere boş ev yazıldı. pos bir oyun nesnesi, JSON.stringify onu yazmaz. Sayıları tek tek koy: { x: pos.x, y: pos.y, z: pos.z }"); d.olsun(k.x === 5 && k.z === 5, "Kamp 5, 5 noktasındaydı, oyuncu " + k.x + ", " + k.z + " noktasında."); });
dene("İkinci ev birinciyi silmiyor", function (d) { d.yaz("!ev kaydet kamp"); d.oyuncu.setPosition(4, 64, 4); d.yaz("!ev kaydet maden"); var e = JSON.parse(d.oyuncu.getStates().getString("evler") || "{}"); d.olsun(e.kamp && e.maden, "İki ev kaydedildi, defterde şunlar var: " + (Object.keys(e).join(", ") || "hiçbiri")); });
dene("Olmayan ev", function (d) { d.yaz("!ev ada"); d.olsun(d.gordu("boyle bir evin yok"), "\"!ev ada\" yazınca \"" + d.sonMesaj() + "\" yazdı."); });
dene("Kaydettiğini söylüyor", function (d) { d.yaz("!ev kaydet kamp"); d.olsun(d.gordu("ev kaydedildi: kamp"), "\"!ev kaydet kamp\" yazınca \"Ev kaydedildi: kamp\" görünmeliydi. Ekranda: " + (d.sonMesaj() || "hiçbir şey")); });
```

## Son

- `JSON.stringify` nesneyi yazıya, `JSON.parse` yazıyı nesneye çevirir.
- Sıra: oku, değiştir, **yaz**. Üçü aynı anda.
- Yalnız veri saklanır. Oyuncunun kendisi değil adı, eşyanın kendisi değil kimliği.

Bir sayfayı sonsuza kadar büyütme. Her okuma ve yazmada bütün yazı baştan çevrilir. Bin kişilik sıralama sunucu defterinde, oyuncunun kendi bilgisi kendi defterinde dursun. Hazır bir örnek: [JSON ile yapılı veri saklama](rehberler/veri-saklama/json-kayit.md).
