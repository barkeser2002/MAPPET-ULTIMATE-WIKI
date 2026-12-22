# Komutla çalıştır, defteri komutla oku
slug: komutla-calistir
seviye: kolay
bolum: Gerçek oyunda
sure: 5
simge: sign
ozet: /mp script ve /mp state. Paneli açmadan script çalıştırmak, puan vermek, hatayı okumak.
hedef: Scriptlerini ve oyuncuların kayıtlarını sohbetten, tek satırla yöneteceksin.

Panel güzel ama yavaştır. "Şu oyuncuda dene", "puanını 10 yap", "neden çalışmadı" gibi işler için sohbete tek satır yazmak yeter. Üstelik aynı satırı bir komut bloğuna koyarsan, düğmeye basan herkes için çalışır.

Mappet'in bütün komutları `/mp` ile başlar.

## Scripti adıyla çalıştır
bravo: Aynı scriptin içinden istediğin fonksiyonu seçip çalıştırdın.
bolumler: scripts
ortam: {"kontrol": ["sohbet"]}

```text
/mp script exec @s merhaba selamla
```

Soldan sağa oku: Mappet, script, çalıştır, **kimin için**, **hangi script**, **hangi fonksiyon**. Fonksiyonu yazmazsan `main` çalışır.

Kimin için kısmına şunlar yazılır:

| Hedef | Kim |
| --- | --- |
| `@s` | Komutu yazan |
| `@p` | En yakındaki oyuncu |
| `Barbaros` | Adı bu olan oyuncu |
| `~` | Kimse: sunucunun kendisi |

Yazarken **Sekme** tuşu kalanı tamamlar. Burada da öneriler kutunun üstünde çıkar.

```kurulum
{ "scripts": { "merhaba": "function main(c)\n{\n    c.getSubject().send(\"§aBen main fonksiyonuyum.\");\n}\n\nfunction selamla(c)\n{\n    var p = c.getSubject();\n\n    p.send(\"§eSelam \" + p.getName() + \"!\");\n}\n\nfunction vedala(c)\n{\n    c.getSubject().send(\"§7Görüşürüz.\");\n}\n" } }
```

```gorev
Sohbet kutusuna yaz: önce `merhaba` scriptini kendin için çalıştır, sonra aynı scriptin **`selamla`** fonksiyonunu çalıştır.
```

```adimlar
1. Oyunun altındaki sohbet kutusuna `/mp script exec @s merhaba` yaz, **Gönder**'e bas. `main` çalışır.
2. Bu kez `/mp script exec @s merhaba selamla` yaz. Yalnız `selamla` çalışır.
```

```cozum
yap("komut:/mp script exec @s merhaba");
yap("komut:/mp script exec @s merhaba selamla");
```

```baska
yap("komut:/mp script exec Oyuncu merhaba main");
yap("komut:/mp script exec @p merhaba selamla");
```

```ipucu
Birinci komut: `/mp script exec @s merhaba`
```

```ipucu
İkincide sona bir boşluk ve fonksiyonun adını ekle: `selamla`
```

```denetim
dene("main çalıştı", function (d) {
  d.komutlar();
  d.olsun(d.gordu("main fonksiyonuyum"), "main fonksiyonunun yazısı sohbete düşmedi. /mp script exec @s merhaba");
});
dene("selamla çalıştı", function (d) {
  d.komutlar();
  d.olsun(d.gordu(/^selam .+!$/), "selamla fonksiyonunun yazısı sohbete düşmedi. Fonksiyon adı komutun en sonuna yazılır.");
});
```

```yanlis
yap("komut:/mp script exec merhaba selamla");
```

## Hedefi unutma

En sık yapılan yanlış budur:

```text
/mp script exec merhaba
```

Mappet ilk sıradaki kelimeyi **hedef** sayar. Burada script adı için kelime kalmaz, o yüzden komutun nasıl yazılacağını söyler ve hiçbir şey çalışmaz. `/mp script exec merhaba selamla` yazsan "merhaba adlı oyuncuyu bul" der, onu da bulamaz. İlk sıra her zaman hedefindir.

Peki ya `/mp script exec ~ merhaba` yazsaydın?

```secenek
- [x] Script çalışır ama c.getSubject() boş olur; p.send hata verir. :: ~ oyuncu değil, sunucunun kendisidir. Bekçi satırı bu yüzden var.
- [ ] Herkes için bir kez çalışır. :: Bir kez, hiç kimse için çalışır. Herkese yazmak scriptin içinde döngüyle yapılır.
- [ ] Komut yanlış, çalışmaz. :: Komut doğrudur; sunucu işleri için hedef ~ olur.
```

## Oyuncunun defteri
bravo: Bu defter oyuncu çıkınca silinmez. Görevlerin, puanların, bekleme sürelerin hepsi burada duracak.
bolumler: scripts
ortam: {"kontrol": ["sohbet"], "defterGoster": true}

Mappet her oyuncu için kalıcı bir **defter** tutar. Her satırda bir ad ve bir değer vardır: `puan = 10`. Bu satırlara **state** (durum) denir.

| Komut | İşi |
| --- | --- |
| `/mp state set @s puan 10` | Değeri 10 yapar |
| `/mp state add @s puan 5` | Üstüne 5 ekler |
| `/mp state sub @s puan 5` | 5 eksiltir |
| `/mp state print @s` | Defteri sohbete döker |
| `/mp state clear @s puan` | O satırı siler. Ad yazmazsan **bütün defteri** siler |

`~` yazarsan oyuncunun değil **sunucunun** defteri açılır: herkesin ortak gördüğü değerler orada durur.

```kurulum
{ "scripts": {} }
```

```gorev
Kendi defterine `puan` adıyla **10** yaz, üstüne **5** ekle, sonra defteri sohbete dök.
```

```adimlar
1. `/mp state set @s puan 10`
2. `/mp state add @s puan 5`
3. `/mp state print @s`
```

```cozum
yap("komut:/mp state set @s puan 10");
yap("komut:/mp state add @s puan 5");
yap("komut:/mp state print @s");
```

```ipucu
Üç ayrı komut: `set`, `add`, `print`. İlk ikisinde sıra: hedef, ad, sayı.
```

```denetim
dene("puan 15 oldu", function (d) {
  d.komutlar();
  d.olsun(d.puan("puan") === 15, "Komutların bitince puan " + d.puan("puan") + " oldu, 15 olmalıydı. \"Baştan kur\" ile temiz deftere dönebilirsin.");
});
dene("Defteri sohbete döktün", function (d) {
  d.olsun(d.yapti(/^komut:\/?mp state print (@s|@p|\S+)/), "Son adım: /mp state print @s");
});
```

```yanlis
yap("komut:/mp state set ~ puan 15");
yap("komut:/mp state print ~");
```

## Neden çalışmadı?
bravo: Komutla sordun, satırı öğrendin, panelde düzelttin.
bolumler: scripts
ortam: {"kontrol": ["sohbet"], "seviye": 3}

Bir oyuncu "ödülüm gelmedi" dedi. Panelde kırmızı satır yok, çünkü hata senin ekranında değil **onun** oyununda oldu. Mappet son hataları saklar:

- `/mp script errors` hatası olan scriptleri sayar.
- `/mp script errors odul` o scriptin son hatalarını satırıyla yazar.

```kurulum
{ "scripts": { "odul": "function main(c)\n{\n    var p = c.getSubject();\n\n    if (!p || !p.isPlayer()) return;\n\n    p.setXp(p.getXpLevel() + 1, 0);\n    p.sendMessage(\"§aÖdülün: 1 seviye!\");\n}\n" } }
```

```gorev
`odul` scriptini komutla kendin için çalıştır. Hatasını `/mp script errors odul` ile oku. Sonra panelde düzeltip yeniden dene.
```

```adimlar
1. `/mp script exec @s odul` yaz. Hata haberi gelir.
2. `/mp script errors odul` yaz. 8. satırı söyler: `sendMessage` diye bir emir yok.
3. Paneli aç, `odul` scriptinde `sendMessage` yazısını `send` yap, kaydet.
4. `/mp script exec @s odul` ile yeniden dene.
```

```cozum
yap("komut:/mp script exec @s odul");
yap("komut:/mp script errors odul");
k.scripts.odul = k.scripts.odul.replace("sendMessage", "send");
yap("komut:/mp script exec @s odul");
```

```ipucu
Oyuncuya yazı gönderen emrin adı `send`. İlk derste kullanmıştın.
```

```denetim
dene("Hataları komutla okudun", function (d) { d.olsun(d.yapti(/^komut:\/?mp script errors/), "Önce hatayı sor: /mp script errors odul"); });
dene("Script artık ödülü ve yazısını veriyor", function (d) {
  d.script("odul");
  d.olsun(d.gordu("odulun"), "Hata yok ama yazı gelmedi. Satırı silmek yerine send ile düzelt.");
  d.olsun(d.ben.seviye === 1, "Seviye " + d.ben.seviye + " oldu, 1 artmalıydı.");
}, { seviye: 0 });
```

```yanlis
yap("komut:/mp script errors odul");
k.scripts.odul = k.scripts.odul.replace(/.*sendMessage.*\n/, "");
```

## Beş iş, beş komut
bravo: Artık sunucuda dururken panel açmadan çok iş görürsün.
bolumler: scripts
ortam: {"kontrol": ["sohbet"], "defterGoster": true, "defter": {"puan": 3, "deneme": 99}}

Sunucunda bir akşam. Beş küçük iş var, hepsi komutla:

```kurulum
{ "scripts": { "kutlama": "function main(c)\n{\n    var p = c.getSubject();\n\n    p.sendTitle(\"§6Tebrikler!\");\n}\n\nfunction konfeti(c)\n{\n    var p = c.getSubject();\n\n    p.send(\"§d* konfeti *\");\n}\n" } }
```

```gorev
1. `kutlama` scriptini kendin için çalıştır.
2. Aynı scriptin `konfeti` fonksiyonunu çalıştır.
3. `puan` değerine 7 ekle.
4. Artık gerekmeyen `deneme` satırını sil. Yalnız onu!
5. Sunucunun ortak defterinde `etkinlik` değerini 1 yap.
```

```adimlar
1. `/mp script exec @s kutlama`
2. `/mp script exec @s kutlama konfeti`
3. `/mp state add @s puan 7`
4. `/mp state clear @s deneme`
5. `/mp state set ~ etkinlik 1`
```

```cozum
yap("komut:/mp script exec @s kutlama");
yap("komut:/mp script exec @s kutlama konfeti");
yap("komut:/mp state add @s puan 7");
yap("komut:/mp state clear @s deneme");
yap("komut:/mp state set ~ etkinlik 1");
```

```ipucu
Dördüncüde satırın adını yazmayı unutma: `/mp state clear @s` tek başına bütün defteri siler.
```

```ipucu
Sunucunun defteri için hedef yerine `~` yazılır.
```

```denetim
dene("kutlama ve konfeti çalıştı", function (d) {
  d.komutlar();
  d.olsun(d.baslik().length > 0, "kutlama scripti çalışmadı.");
  d.olsun(d.gordu("konfeti"), "konfeti fonksiyonu çalışmadı.");
});
dene("puan 10 oldu", function (d) {
  d.komutlar();
  d.olsun(d.puan("puan") === 10, "puan " + d.puan("puan") + " oldu. 3'ün üstüne 7 eklenince 10 eder; set değil add kullan, defteri de silme.");
}, { defter: { puan: 3, deneme: 99 } });
dene("deneme satırı silindi", function (d) {
  d.komutlar();
  d.olsun(!d.oyuncu.getStates().has("deneme"), "deneme satırı hâlâ duruyor.");
}, { defter: { puan: 3, deneme: 99 } });
dene("Sunucunun defterinde etkinlik 1", function (d) {
  d.komutlar();
  d.olsun(d.puan("etkinlik", true) === 1, "Sunucunun defterinde etkinlik yok. Hedef ~ olmalı.");
});
```

```yanlis
yap("komut:/mp script exec @s kutlama");
yap("komut:/mp script exec @s kutlama konfeti");
yap("komut:/mp state add @s puan 7");
yap("komut:/mp state clear @s");
yap("komut:/mp state set ~ etkinlik 1");
```

## Kendi oyununda yap

Komut bloğu, düğmeye basılınca bir komutu çalıştıran bloktur. Orada `@s` yoktur, çünkü komutu yazan bir oyuncu değildir; onun yerine `@p` (en yakındaki) kullanılır.

```liste
- `/mp script exec @s merhaba` ile kendi scriptimi çalıştırdım :: Önceki derste panelde oluşturduğun script. Yazarken Sekme ile tamamla.
- `/mp state add @s puan 5` yazıp `/mp state print @s` ile gördüm :: Dünyadan çıkıp yeniden gir ve tekrar yazdır: değer duruyor.
- Kendime bir komut bloğu verdim: `/give @p command_block` :: Yaratıcı moddaki listede bulunmaz, yalnız komutla alınır.
- Komut bloğuna `/mp script exec @p merhaba` yazdım, üstüne düğme koydum :: Bloğa sağ tıkla, satırı yaz, **Bitti** de. Düğmeyi bloğun yanına koy ve bas.
- Bilerek bozuk bir scripti çalıştırıp `/mp script errors` ile okudum :: Bütün hataları birden görmek için sona ad yazma.
```

## Son

- `/mp script exec <hedef> <script> [fonksiyon]`: ilk sıra hep hedef.
- `@s` ben, `@p` en yakındaki, `~` sunucu.
- `/mp state set | add | sub | print | clear`: oyuncunun ya da sunucunun defteri.
- `/mp script errors <script>`: neden çalışmadığını satırıyla söyler.
- Bütün komutlar: [komutlar](kopya-kagidi/komutlar.md).
