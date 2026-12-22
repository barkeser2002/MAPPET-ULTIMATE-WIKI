# Eşyaya ve olaya bağla
slug: esyaya-ve-olaya-baglama
seviye: kolay
bolum: Oyuna bağla
sure: 4
simge: lever
ozet: Sağ tıkla zıplatan çubuk, girişte karşılama, sohbete yazılan komut, saldıranı bildiren uyarı.
hedef: Scriptlerin artık kendiliğinden çalışacak: eşyaya tıklanınca, biri girince, sohbete yazılınca, vurulunca.

Şimdiye kadar scripti hep sen çalıştırdın. Oyuncular bunu yapmaz; onlar eşyaya tıklar, sohbete yazar, kavga eder. Scripti böyle bir ana bağlayan şeye **tetikleyici** denir: "şu olunca bu scripti çalıştır".

Kod aynı kalır. Değişen tek şey, `c.getSubject()` cevabının artık "çalıştıran" değil, **olayı başlatan** kişi olmasıdır.

## Sağ tıkla zıplat
bravo: Elindeki sıradan bir çubuktu, artık güç eşyası.
ortam: {"tetik": "sagtik", "elde": "stick"}

Oyuncunun elinde bir çubuk var ve script çubuğun **sağ tıkına** bağlı. Kodu çalıştırınca bağlanır; sonra oyunun altındaki **Eşyaya sağ tıkla** düğmesiyle istediğin kadar dene.

Oyuncuyu fırlatan yöntemin imzası:

```text
void setMotion(double x, double y, double z)
```

Üç yöndeki hızdır. `y` yukarıdır; 1 güçlü bir sıçrayıştır, 5 göğe yollar.

```gorev
Sağ tıklayınca oyuncu dümdüz yukarı, `1` hızla fırlasın.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.playStaticSound("minecraft:entity.bat.takeoff", 1.0, 1.0);
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.setMotion(0, 1, 0);
    p.playStaticSound("minecraft:entity.bat.takeoff", 1.0, 1.0);
}
```

```ipucu
Yana gitmesin: x ve z sıfır. Yalnızca ortadaki değer 1.
```

```denetim
dene("Oyuncu yukarı fırlıyor", function (d) {
  d.calistir(); d.bekle(4);
  d.olsun(d.ben.y > 65, "Oyuncu yerden kalkmadı.");
}, { elde: "stick" });
dene("Hızı 1: yaklaşık 6 blok yükseliyor", function (d) {
  d.calistir();
  var en = 64;
  for (var i = 0; i < 40; i++) { d.bekle(1); en = Math.max(en, d.ben.y); }
  d.olsun(en > 69 && en < 71.5, "En çok " + Math.round(en - 64) + " blok yükseldi. y hızı 1 olmalı.");
}, { elde: "stick" });
dene("Yana kaymıyor", function (d) {
  d.calistir(); d.bekle(20);
  d.olsun(Math.abs(d.ben.x - 0.5) < 0.01 && Math.abs(d.ben.z - 0.5) < 0.01, "Oyuncu yana da gitti. x ve z sıfır olmalı.");
}, { elde: "stick" });
```

## Gerçek oyunda eşyaya bağlama
Az önceki kodu oyunda gerçek bir çubuğa bağlamak için:

1. Eline bir çubuk al.
2. Tuş ayarlarında Mappet bölümündeki **scriptli eşya düzenleyicisi** tuşuna bas.
3. Sağ tık tetikleyicilerinden `InteractWithAir` (havaya tıklama) içine bir **script** bloğu ekle, script adını yaz.
4. Aynısını `InteractWithBlock` (bloğa) ve `InteractWithEntity` (varlığa) için de yap.

**Soru:** Yalnızca `InteractWithAir`'ı doldurdun. Oyuncu yere bakarken sağ tıklarsa ne olur?

```secenek
- [ ] Script yine çalışır :: Yere bakarken tıkladığın şey hava değil, bloktur. O tetikleyici boş.
- [x] Hiçbir şey olmaz :: Doğru. Yere bakınca InteractWithBlock çalışır. "Bazen çalışıyor, bazen çalışmıyor" denen eşyaların çoğu budur.
- [ ] Hata mesajı çıkar :: Boş tetikleyici hata vermez, sessizce hiçbir şey yapmaz.
```

## Girişte karşıla
bravo: Bu script player_login tetikleyicisine bağlanır.
ortam: {"tetik": "giris", "oyuncular": ["Ece"]}

Eşyaya bağlı olmayan olaylar panelin **Sunucu ayarları** (Server settings) bölümündedir: giriş, sohbet, blok kırma, hasar... Bu adımda script `player_login`, yani "bir oyuncu girdi" olayına bağlı.

İki farklı `send` var, karıştırma:

- `p.send("...")` yalnızca o oyuncuya gider.
- `c.send("...")` sunucudaki **herkese** gider.

```gorev
Biri girince:

1. Ona ekranın ortasında `Hoş geldin!` başlığı çıksın.
2. **Herkes** sohbette `<adı> sunucuya katıldı.` görsün.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.send("Hoş geldin!");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.sendTitle("§6Hoş geldin!");
    c.send("§e" + p.getName() + " §7sunucuya katıldı.");
}
```

```ipucu
Başlık için `p.sendTitle(...)`, herkese yazmak için `c.send(...)`.
```

```ipucu
`c.send(p.getName() + " sunucuya katıldı.");` `katıldı` kelimesinden önce boşluk bırakmayı unutma.
```

```denetim
dene("Giren oyuncu \"Hoş geldin!\" başlığını görüyor", function (d) {
  d.calistir();
  d.olsun(d.baslik().some(function (m) { return sade(m).indexOf("hos geldin") >= 0; }), d.baslik().length ? "Başlıkta \"" + duz(d.baslik()[0]) + "\" yazıyor." : "Ekranın ortasında başlık çıkmadı.");
});
dene("Herkes kimin geldiğini görüyor", function (d) {
  var ece = d.ortam.oyuncular[1];
  d.calistir();
  d.olsun(d.gordu("katildi", ece), "Ece'nin sohbetinde \"katıldı\" mesajı yok. p.send yalnızca giren kişiye gider, c.send kullan.");
  d.olsun(d.gordu(d.ben.ad, ece), "Ece'nin gördüğü mesajda giren oyuncunun adı yok: \"" + d.sonMesaj(ece) + "\"");
}, { oyuncular: ["Ece"] });
dene("Başlık yalnızca girene çıkıyor", function (d) {
  d.calistir();
  d.olsun(d.baslik(d.ortam.oyuncular[1]).length === 0, "Başlık Ece'ye de çıktı.");
}, { oyuncular: ["Ece"] });
```

## Sohbet komutu
bravo: Bizi ilgilendirmeyen mesaja dokunmadık. Sohbet scriptlerinin altın kuralı.
ortam: {"tetik": "sohbet", "mesaj": "!can", "can": 14, "kontrol": ["can"]}

Bazı olaylar yanında **bilgi** getirir. `player_chat` olayı yazılan mesajı getirir. Bilgi `c.getValue("ad")` ile okunur:

```javascript
var mesaj = String(c.getValue("message") || "");
```

`String(...)` yazıya çevirir, `|| ""` bilgi gelmezse boş yazı kullanır.

`c.cancel()` olayı **iptal eder**: mesaj sohbette hiç görünmez. Yalnızca "bu benim işim" dedikten sonra çağır; en başa koyarsan sunucuda kimse konuşamaz.

```gorev
Biri `!can` yazınca mesaj sohbette görünmesin ve yalnızca ona `Canın: 14` yazılsın. Başka mesajlara **hiç dokunma**. Oyunun altındaki kutudan sohbete yazarak dene.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var mesaj = String(c.getValue("message") || "");

    // mesaj "!can" değilse burada bitir

    p.send("§cCanın: §f" + Math.floor(p.getHp()));
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var mesaj = String(c.getValue("message") || "");

    if (mesaj !== "!can") return;

    c.cancel();
    p.send("§cCanın: §f" + Math.floor(p.getHp()));
}
```

```ipucu
"Farklıysa bitir" bir satırdır: `if (mesaj !== "!can") return;`
```

```ipucu
O satırdan **sonra** `c.cancel();` yaz. Önce yazarsan bütün mesajlar kaybolur.
```

```denetim
dene("!can yazan canını görüyor", function (d) {
  d.yaz("!can");
  d.olsun(d.gordu(/canin: ?14/), "!can yazınca " + (d.sonMesaj() ? "\"" + d.sonMesaj() + "\" yazdı." : "cevap gelmedi."));
}, { can: 14 });
dene("Komut sohbette görünmüyor", function (d) {
  d.olsun(d.yaz("!can").iptal, "\"!can\" yazısı sohbette kaldı. c.cancel() çağır.");
});
dene("\"merhaba\" yazan cevap almıyor", function (d) {
  d.yaz("merhaba");
  d.olsun(d.sohbet().length === 0, "merhaba yazınca da \"" + d.sonMesaj() + "\" geldi.");
});
dene("\"merhaba\" sohbette görünmeye devam ediyor", function (d) {
  d.olsun(!d.yaz("merhaba").iptal, "merhaba mesajı iptal edildi; sunucuda kimse konuşamaz. c.cancel() satırını if'in altına al.");
});
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var mesaj = String(c.getValue("message") || "");

    c.cancel();

    if (mesaj !== "!can") return;

    p.send("§cCanın: §f" + Math.floor(p.getHp()));
}
```

## Kim vurdu
bravo: subject hasarı alan, object vuran. Herkes bunu en az bir kez karıştırır.
ortam: {"tetik": "vurus", "kontrol": ["can"]}

`entity_damaged` olayında iki kişi vardır:

- `c.getSubject()` **hasarı alan**
- `c.getObject()` **vuran**. Düşerek ya da yanarak hasar alındıysa vuran yoktur ve cevap boştur.

Hasar oyuncu olmayanlara da gelir: bir inek de hasar alır. Bekçi satırı burada da işe yarar.

```gorev
Hasar alan oyuncuya `Sana vuran: <adı>` yaz. Vuran yoksa hiçbir şey yazma, hata da çıkmasın.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.send("§cSana vuran: §f" + p.getName());
}
```

```cozum
function main(c)
{
    var p = c.getSubject();
    var vuran = c.getObject();

    if (!p || !p.isPlayer()) return;
    if (!vuran) return;

    p.send("§cSana vuran: §f" + vuran.getName());
}
```

```ipucu
Vuranı bir kutuya koy: `var vuran = c.getObject();` Mesajda onun adını kullan.
```

```ipucu
Vuran boş olabilir. Mesajdan önce: `if (!vuran) return;`
```

```denetim
dene("Zombi vurunca adını yazıyor", function (d) {
  d.vurus(d.oyuncu, d.ortam.varlikEkle("zombie", 1.5, 64, 0.5), 3);
  d.olsun(d.gordu("zombie"), "Zombi vurdu, sohbette \"" + (d.sonMesaj() || "hiçbir şey") + "\" yazdı.");
});
dene("Başka bir oyuncu vurunca onun adını yazıyor", function (d) {
  d.vurus(d.oyuncu, d.baskasi("Kaan"), 3);
  d.olsun(d.gordu("kaan"), "Kaan vurdu, sohbette \"" + (d.sonMesaj() || "hiçbir şey") + "\" yazdı.");
});
dene("Düşerek hasar alınca hata çıkmıyor", function (d) {
  d.vurus(d.oyuncu, null, 3);
  d.olsun(d.sohbet().length === 0, "Vuran yokken \"" + d.sonMesaj() + "\" yazdı.");
});
dene("İnek hasar alınca hata çıkmıyor", function (d) { d.vurus(d.ortam.varlikEkle("cow", 3, 64, 3), d.oyuncu, 3); });
```

## Son

| Olay | `getSubject()` | `getObject()` |
| --- | --- | --- |
| Eşyaya sağ tık | Eşyayı kullanan | Varsa tıklanan varlık |
| `player_login`, `player_chat` | Giren, yazan | Yok |
| `entity_damaged` | Hasarı alan | Vuran, varsa |

Hangi tetikleyici hangi bilgiyi getirir: [tetikleyiciler kopya kâğıdı](kopya-kagidi/tetikleyiciler.md).
