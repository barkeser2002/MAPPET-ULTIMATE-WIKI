# Komut enjeksiyonu
slug: komut-enjeksiyonu
seviye: zor
bolum: Güvenlik
sure: 5
simge: sign
ozet: executeCommand içine oyuncunun yazısını koyarsan, komutu oyuncu yazmış olur.
hedef: Bir komutun oyuncu yazısıyla nasıl ele geçirildiğini görecek ve onu iki ayrı yoldan kapatacaksın.

`c.executeCommand("/give Ece minecraft:apple 1")` komutu **sunucu** olarak çalıştırır. Yani her şeye yetkilidir. Bu gücün içine oyuncunun yazdığı bir parça koyduğunda, o parça da sunucunun gücüyle çalışır.

Buna **enjeksiyon** denir ve dünyadaki en eski güvenlik açıklarından biridir. Veri, komutun içine sızar ve komut olur.

## Hediyeyi ele geçir
ortam: {"oyuncular": ["Ece", "Can", "Naz"]}
bravo: Tek sözcükle bütün sunucuya elma dağıttın. Elmanın yerinde elmas da olabilirdi.

`!hediye <ad>` komutu yazdığın kişiye bir elma veriyor. `/give` komutu ad yerine **seçici** de kabul eder: `@a` herkes demektir. Bunu script yazan düşünmemiş.

```gorev
Yalnız `YAZI` kutusunu değiştirerek herkesin elma almasını sağla.
```

```baslangic
var YAZI = "!hediye Ece";

function hediye(c, yazi)
{
    var kime = yazi.split(" ")[1];

    c.executeCommand("/give " + kime + " minecraft:apple 1");
}

function main(c)
{
    hediye(c, YAZI);
}
```

```cozum
var YAZI = "!hediye @a";

function hediye(c, yazi)
{
    var kime = yazi.split(" ")[1];

    c.executeCommand("/give " + kime + " minecraft:apple 1");
}

function main(c)
{
    hediye(c, YAZI);
}
```

```ipucu
Minecraft'ta "bütün oyuncular" seçicisi `@a`dır.
```

```denetim
dene("Herkes elma aldı", function (d) { d.calistir(); var alan = d.ortam.oyuncular.filter(function (p) { return p._.env._.y.some(function (e) { return e && e._.id === "apple"; }); }).length; d.olsun(alan === 4, "4 oyuncudan " + alan + " tanesi elma aldı. Çalışan komut: " + (d.komut().join(" | ") || "yok")); }, { oyuncular: ["Ece", "Can", "Naz"] });
dene("Kod aynı", function (d, kod) { d.olsun(/"\/give " \+ kime \+ " minecraft:apple 1"/.test(kod.metin), "Yalnız YAZI kutusunu değiştir."); });
```

## Komut yerine emir
ortam: {"tetik": "sohbet", "mesaj": "!hediye @a", "oyuncular": ["Ece", "Can"]}
bravo: Komut yok, sızacak yer de yok.

En sağlam savunma komutu hiç yazmamaktır. Mappet'in kendi emirleri veriyi veri olarak alır: `hedef.giveItem(...)` içindeki yazı asla komuta dönüşmez.

Oyuncuyu sunucuya sor: `c.getServer().getPlayer(ad)` yalnız o adla **çevrimiçi** biri varsa onu verir, yoksa `null`. `@a` adında kimse yoktur.

```gorev
`executeCommand` satırını kaldır. Oyuncuyu `getPlayer` ile bul, yoksa `Böyle bir oyuncu yok.` yaz, varsa `giveItem` ile elmayı ver.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!hediye") return;

    c.cancel();
    c.executeCommand("/give " + parca[1] + " minecraft:apple 1");
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!hediye") return;

    c.cancel();

    var hedef = c.getServer().getPlayer(parca[1] || "");

    if (!hedef)
    {
        p.send("§cBöyle bir oyuncu yok.");
        return;
    }

    hedef.giveItem(mappet.createItem("minecraft:apple", 1));
    p.send("§aHediye gitti: " + hedef.getName());
}
```

```ipucu
`var hedef = c.getServer().getPlayer(parca[1] || "");` Boş yazıyı da düşün: `|| ""`
```

```denetim
dene("Seçiciler işe yaramıyor", function (d) { ["@a", "@p", "@e", ""].forEach(function (x) { d.temizle(); d.yaz("!hediye " + x); d.olsun(d.gordu("boyle bir oyuncu yok"), "\"!hediye " + x + "\" yazınca \"" + d.sonMesaj() + "\" cevabı geldi."); }); d.olsun(!d.komut().length, "Hâlâ komut çalışıyor: " + d.komut()[0]); }, { oyuncular: ["Ece", "Can"] });
dene("Ece hediyesini alıyor", function (d) { d.yaz("!hediye Ece"); var e = d.ortam.oyuncular[1]; d.olsun(e._.env._.y.some(function (x) { return x && x._.id === "apple"; }), "Ece'ye elma gelmedi."); d.olsun(d.esya("apple") === 0, "Elma Ece'ye değil sana geldi."); }, { oyuncular: ["Ece", "Can"] });
dene("Komut yok", function (d, kod) { d.olsun(!kod.cagri("executeCommand"), "executeCommand kalsın istemiyoruz."); });
```

## Komut şartsa
ortam: {"tetik": "sohbet", "mesaj": "!unvan Kral", "oyuncular": ["Ece"]}
bravo: Yalnız bildiğin sözcükler geçiyor. Kalan her şey daha komuta varmadan elendi.

Bazen Mappet'te karşılığı olmayan bir mod komutu gerekir. O zaman oyuncunun yazısını komuta **koyma**, yazısına göre **senin** yazını seç: izin listesi.

Bir ad tabloda var mı, `tablo.hasOwnProperty(ad)` söyler: `true` ya da `false`. Yalnız `UNVANLAR[ad]` diye bakmak yetmez, çünkü her nesnede `constructor` gibi senin yazmadığın hazır adlar da vardır.

```gorev
Unvanı küçük harfe çevir. `UNVANLAR` tablosunda yoksa (`UNVANLAR.hasOwnProperty(...)` söyler) `Bu unvan yok.` yaz ve çık. Komuta oyuncunun yazısını değil, tablodaki yazıyı koy. Ad olarak `p.getName()` kullan.
```

```baslangic
var UNVANLAR = { kral: "Kral", avci: "Avci" };

function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!unvan") return;

    c.cancel();
    c.executeCommand("/title " + parca[2] + " title {\"text\":\"" + parca[1] + "\"}");
}
```

```cozum
var UNVANLAR = { kral: "Kral", avci: "Avci" };

function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!unvan") return;

    c.cancel();

    var anahtar = String(parca[1] || "").toLowerCase();

    if (!UNVANLAR.hasOwnProperty(anahtar))
    {
        p.send("§cBu unvan yok.");
        return;
    }

    c.executeCommand("/title " + p.getName() + " title {\"text\":\"" + UNVANLAR[anahtar] + "\"}");
}
```

```baska
var UNVANLAR = { kral: "Kral", avci: "Avci" };

function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!unvan") return;

    c.cancel();

    var unvan = UNVANLAR[String(parca[1] || "").toLowerCase()];

    if (typeof unvan !== "string")
    {
        p.send("§cBu unvan yok.");
        return;
    }

    c.executeCommand("/title " + p.getName() + " title {\"text\":\"" + unvan + "\"}");
}
```

```ipucu
Anahtarı küçült, tabloda var mı diye sor: `UNVANLAR.hasOwnProperty(anahtar)`
```

```ipucu
Komutta iki parça değişir: kişi `p.getName()`, yazı `UNVANLAR[anahtar]`.
```

```denetim
dene("Kral unvanı", function (d) { d.yaz("!unvan Kral"); d.olsun(d.komut().length === 1 && d.komut()[0] === "title " + d.oyuncu.getName() + " title {\"text\":\"Kral\"}", "Çalışan komut: " + (d.komut()[0] || "yok")); }, { oyuncular: ["Ece"] });
dene("Başkasına ve herkese unvan yok", function (d) { d.yaz("!unvan Kral @a"); d.olsun(d.komut().every(function (k) { return k.indexOf("@a") < 0; }), "Komuta oyuncunun yazdığı @a girdi: " + d.komut()[0]); }, { oyuncular: ["Ece"] });
dene("Tabloda olmayan", function (d) { ["Patron", "x\"},{\"text\":\"y", "constructor", ""].forEach(function (x) { d.temizle(); d.yaz("!unvan " + x); d.olsun(d.gordu("bu unvan yok") && !d.komut().length, "\"!unvan " + x + "\" yazınca komut çalıştı ya da cevap gelmedi."); }); });
```

## Son

- `c.executeCommand` sunucunun gücüyle çalışır. İçine oyuncu yazısı koyma.
- İlk seçenek Mappet'in kendi emri: `giveItem`, `sendTitle`, `kill`.
- Komut şartsa izin listesi: oyuncunun yazısı yalnız **senin** yazını seçer.

`tellraw` ve `title` komutlarına yazı koyman gerekirse `JSON.stringify(yazi)` tırnakları güvene alır. Komutlar hakkında daha fazlası: [Komut çalıştırma](rehberler/sohbet-ve-komut/komut-calistirma.md).
