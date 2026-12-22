# Günlük görev 2: ilerlemeyi say
slug: gorev-ilerlemesi
seviye: orta
bolum: Seviye projesi: günlük görev ve yaşayan köy
sure: 5
simge: diamond_sword
ozet: Yaratık ölünce doğru kişiye, doğru yaratık için, doğru kadar say.
hedef: Ölüm olayını dinleyecek ve yalnızca sayılması gerekeni sayacaksın.

Mappet'te bir yaratık ölünce `entity_death` tetikleyicisi çalışır. Kimin kim olduğunu bilmek işin yarısı:

- `c.getSubject()`: **ölen**
- `c.getObject()`: **öldüren**, varsa

"Varsa" önemli. Uçurumdan düşen zombiyi kimse öldürmemiştir, `getObject()` **boş** gelir. Zombiyi iskelet vurduysa öldüren iskelettir. Yalnızca oyuncunun öldürdükleri sayılacak.

## Kim, kimi öldürdü
ortam: {"tetik": "oldur", "varliklar": [["zombie", 2, 2]]}
bravo: Öldüren yoksa da hata yok, oyuncu değilse de.

```gorev
Oyuncu bir yaratık öldürünce `Zombie öldürdün` yazsın. Öldüren yoksa ya da oyuncu değilse script sessizce bitsin.
```

```baslangic
function main(c)
{
    var olen = c.getSubject(),
        p = c.getSubject();

    p.send("§e" + olen.getName() + " öldürdün");
}
```

```cozum
function main(c)
{
    var olen = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;

    p.send("§e" + olen.getName() + " öldürdün");
}
```

```ipucu
Öldüren `getObject()` ile gelir, `getSubject()` ölendir.
```

```ipucu
Kapıdaki bekçi: `if (!p || !p.isPlayer()) return;`
```

```denetim
dene("Oyuncu öldürünce yazıyor", function (d) { d.oldur("zombie"); d.olsun(d.gordu("zombie oldurdun"), "Zombi öldürünce \"" + d.sonMesaj() + "\" yazdı."); });
dene("Düşerek ölen hata vermiyor", function (d) { d.oldur("zombie", null); d.olsun(!d.sohbet().length, "Kimse öldürmediği halde mesaj geldi."); });
dene("İskeletin öldürdüğü sayılmıyor", function (d) { d.oldur("zombie", d.varlik("skeleton", 3, 3)); d.olsun(!d.sohbet().length, "Zombiyi iskelet vurdu ama mesaj geldi."); });
```

## Yalnız zombiler, yalnız görevdekiler
ortam: {"tetik": "oldur", "varliklar": [["zombie", 2, 2], ["zombie", 3, 0]], "defter": {"gunluk_gun": "2026-1-1", "gunluk_sayi": 2, "gunluk_odul": 0}, "defterGoster": true}
bravo: Yanlış yaratık, görevi olmayan oyuncu: ikisi de kapıdan döndü.

Sayı üç şarta bağlı: yaratık doğru türden mi, oyuncunun görevi var mı, sayı daha dolmamış mı. Sırayla sor, tutmayanı kapıdan çevir.

İlerlemeyi sohbete yazarsan beş satır çöp olur. Aksiyon çubuğu (`sendActionBar`) bunun için yaratılmış: üstüne yazar, iz bırakmaz.

```gorev
Tür `GOREV.tur` değilse ya da defterde `gunluk_gun` yoksa bitir. Yoksa `gunluk_sayi` bir artsın ve aksiyon çubuğunda `Zombi: 3 / 5` yazsın.
```

```baslangic
var GOREV = { tur: "minecraft:zombie", ad: "Zombi", adet: 5 };

function main(c)
{
    var olen = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;

    var defter = p.getStates();

    var sayi = defter.add("gunluk_sayi", 1);
}
```

```cozum
var GOREV = { tur: "minecraft:zombie", ad: "Zombi", adet: 5 };

function main(c)
{
    var olen = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;
    if (olen.getEntityId() !== GOREV.tur) return;

    var defter = p.getStates();

    if (!defter.has("gunluk_gun")) return;

    var sayi = defter.add("gunluk_sayi", 1);

    p.sendActionBar("§e" + GOREV.ad + ": §f" + sayi + " / " + GOREV.adet);
}
```

```ipucu
Yaratığın türü: `olen.getEntityId()`. Adına (`getName`) bakma, isim etiketiyle değişir.
```

```ipucu
`defter.add("gunluk_sayi", 1)` hem artırır hem yeni sayıyı verir.
```

```denetim
dene("Zombi sayılıyor", function (d) { d.oldur("zombie"); d.olsun(d.oyuncu.getStates().getNumber("gunluk_sayi") === 3, "Defterdeki sayı 2'den " + d.oyuncu.getStates().getNumber("gunluk_sayi") + " oldu."); d.olsun(d.aksiyon().some(function (s) { return /zombi: 3 \/ 5/.test(sade(s)); }), "Aksiyon çubuğunda \"Zombi: 3 / 5\" yok."); }, { defter: { gunluk_gun: "2026-1-1", gunluk_sayi: 2, gunluk_odul: 0 } });
dene("İnek sayılmıyor", function (d) { d.oldur("cow"); d.olsun(d.oyuncu.getStates().getNumber("gunluk_sayi") === 2, "İnek öldürünce de sayı arttı."); }, { defter: { gunluk_gun: "2026-1-1", gunluk_sayi: 2, gunluk_odul: 0 } });
dene("Adı değiştirilmiş inek kandırmıyor", function (d) { d.oldur("cow", undefined, "Zombie"); d.olsun(d.oyuncu.getStates().getNumber("gunluk_sayi") === 2, "Adı Zombie yapılan inek sayıldı."); }, { defter: { gunluk_gun: "2026-1-1", gunluk_sayi: 2, gunluk_odul: 0 } });
dene("Görevi olmayana dokunulmuyor", function (d) { d.oldur("zombie"); d.olsun(!d.oyuncu.getStates().has("gunluk_sayi"), "Görevi olmayan oyuncunun defterine sayı yazıldı."); }, { defter: {} });
```

## Tam bitince, bir kez
ortam: {"tetik": "oldur", "varliklar": [["zombie", 2, 2], ["zombie", 3, 0], ["zombie", -1, 3]], "defter": {"gunluk_gun": "2026-1-1", "gunluk_sayi": 3, "gunluk_odul": 0}, "defterGoster": true}
bravo: Eşit olunca bir kez, geçince hiç. Kutlamalar böyle tek kalır.

Beşinci zombiden sonra ne olsun? İki hata sık yapılır:

- Sayı 6, 7, 8 diye sürer: ekranda `8 / 5` yazar.
- "Görev tamam!" yazısı **her** zombide yeniden çıkar.

İlkini kapıda durdur: sayı dolmuşsa hiç artırma. İkincisi kendiliğinden çözülür: "tam şu an oldu" sorusu `>=` değil **`===`** ile sorulur.

```gorev
Sayı zaten `GOREV.adet` olduysa bitir. Artırınca **tam** dolduysa başlıkta `Görev tamam!` göster.
```

```baslangic
var GOREV = { tur: "minecraft:zombie", ad: "Zombi", adet: 5 };

function main(c)
{
    var olen = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;
    if (olen.getEntityId() !== GOREV.tur) return;

    var defter = p.getStates();

    if (!defter.has("gunluk_gun")) return;

    var sayi = defter.add("gunluk_sayi", 1);

    p.sendActionBar("§e" + GOREV.ad + ": §f" + sayi + " / " + GOREV.adet);
}
```

```cozum
var GOREV = { tur: "minecraft:zombie", ad: "Zombi", adet: 5 };

function main(c)
{
    var olen = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;
    if (olen.getEntityId() !== GOREV.tur) return;

    var defter = p.getStates();

    if (!defter.has("gunluk_gun")) return;
    if (defter.getNumber("gunluk_sayi") >= GOREV.adet) return;

    var sayi = defter.add("gunluk_sayi", 1);

    p.sendActionBar("§e" + GOREV.ad + ": §f" + sayi + " / " + GOREV.adet);

    if (sayi === GOREV.adet)
    {
        p.sendTitleDurations(5, 40, 10);
        p.sendTitle("§aGörev tamam!");
        p.playStaticSound("minecraft:entity.player.levelup", 1, 1);
    }
}
```

```ipucu
Yeni bekçi `add` satırından **önce** gelir: `if (defter.getNumber("gunluk_sayi") >= GOREV.adet) return;`
```

```denetim
dene("Beşincide kutlama", function (d) {
  d.oldur("zombie"); d.olsun(!d.baslik().length, "4. zombide kutlama çıktı."); d.oldur("zombie"); d.olsun(d.baslik().some(function (s) { return /gorev tamam/.test(sade(s)); }), "5. zombide başlık çıkmadı.");
}, { defter: { gunluk_gun: "2026-1-1", gunluk_sayi: 3, gunluk_odul: 0 } });
dene("Sonrasında sayı durmuş", function (d) {
  for (var i = 0; i < 4; i++) d.oldur("zombie");
  d.olsun(d.oyuncu.getStates().getNumber("gunluk_sayi") === 5, "Sayı " + d.oyuncu.getStates().getNumber("gunluk_sayi") + " oldu, 5'te durmalıydı."); d.olsun(d.baslik().length === 1, "Kutlama " + d.baslik().length + " kez çıktı, 1 kez olmalı.");
}, { defter: { gunluk_gun: "2026-1-1", gunluk_sayi: 3, gunluk_odul: 0 } });
```

## Son

- `entity_death`: subject ölen, object öldüren; object boş olabilir.
- Türe `getEntityId()` ile bak, ada bakma.
- "Tam şu an oldu" `===`, "olmuş durumda" `>=`.

Bu script oyunda Mappet'in genel tetikleyicilerinden `entity_death` olayına bağlanır ve sunucudaki **her** ölümde çalışır. Kapıdaki bekçilerin ucuz ve en üstte olması bu yüzden önemli.
