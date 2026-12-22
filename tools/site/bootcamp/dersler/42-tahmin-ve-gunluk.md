# Tahmin et, ölç
slug: tahmin-ve-gunluk
seviye: zor
bolum: Hata ayıklama yöntemi
sure: 5
simge: spyglass
ozet: Koda bakıp düşünmek yerine değerleri günlüğe yaz; bir satır, bir saatlik tartışmayı bitirir.
hedef: Bir tahmini tek günlük satırıyla doğrulayacak, işin bitince günlüğü tek düğmeyle susturacaksın.

Hata elinde, istediğin an çıkıyor. Şimdi nedenini bulacaksın. Acemi kodu değiştirip bakar, ustaysa önce **tahmin** yazar: "Bence `fiyat` burada sayı değil, yazı." Sonra tahmini ölçen tek satır koyar.

Tahmin yanlış çıkarsa da kazandın: bir ihtimali sildin.

## Türünü de yaz
ortam: {"tetik": "sohbet", "mesaj": "!al 10", "kontrol": ["sohbet"], "defterGoster": true}
bravo: Günlük her şeyi söylüyor: 10 bir yazıymış.

Oyuncu 10 elma alıyor. 5 elma hediye var, yani 15 gelmeli. Ama ekranda `105` yazıyor.

Değeri yazmak yetmez, çünkü `10` sayısı ile `"10"` yazısı günlükte aynı görünür. `typeof` türü söyler:

```javascript
mappet.getLogger().info("adet=" + adet + " (" + typeof adet + ")");
```

```gorev
`HEDIYE` ile toplamadan hemen önce `adet` kutusunun değerini ve türünü `info` olarak günlüğe yaz. Satırda `adet=` ve türü geçsin. Henüz düzeltme.
```

```baslangic
var HEDIYE = 5;

function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!al") return;

    c.cancel();

    var adet = parca[1];
    var toplam = adet + HEDIYE;

    p.send("§aToplam elma: §f" + toplam);
}
```

```cozum
var HEDIYE = 5;

function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!al") return;

    c.cancel();

    var adet = parca[1];

    mappet.getLogger().info("adet=" + adet + " (" + typeof adet + ")");

    var toplam = adet + HEDIYE;

    p.send("§aToplam elma: §f" + toplam);
}
```

```ipucu
Satırı `var toplam` satırının üstüne koy. Türü yazıya eklemek için: `" (" + typeof adet + ")"`
```

```denetim
dene("Günlükte değer ve tür var", function (d) { d.yaz("!al 10"); var l = d.kayit("info"); d.olsun(l.length > 0, "Günlükte info kaydı yok."); d.olsun(l.some(function (k) { return /adet=\s*10/.test(k) && /string/.test(k); }), "Kayıt: \"" + l[0] + "\". İçinde adet=10 ve string geçmeli."); });
```

## Tahmin doğrulandı
Günlükte `adet=10 (string)` yazıyor. En iyi düzeltme hangisi?

```secenek
- [ ] `var toplam = adet * 1 + HEDIYE;` :: Çalışır ama okuyan "neden 1 ile çarpıyor" der. Bir de adet başka yerde kullanılırsa yine yazıdır.
- [x] `var adet = Number(parca[1]);` :: Doğru. Yazıyı girdiği kapıda sayıya çevirirsin. Bundan sonra kullanan her satır doğru türle çalışır.
- [ ] `var toplam = Number(adet + HEDIYE);` :: Geç kaldın: önce yapıştırıp "105" yapar, sonra onu sayıya çevirir.
```

## Düğmeli günlük
ortam: {"tetik": "sohbet", "mesaj": "!al 10", "kontrol": ["sohbet"]}
bravo: Kapalıyken sessiz, açınca konuşkan. Bir dahaki hatada tek kelime değiştireceksin.

İş bitti, günlük satırlarını siliyor musun? Yarın yeniden yazacaksın. Bırakıyor musun? 40 oyuncu günlüğü doldurur ve gerçek hata arada kaybolur.

Üçüncü yol: bir **düğme**. `AYIKLA` sabiti `false` iken `izle(...)` hiçbir şey yapmaz.

```gorev
`izle(ad, deger)` fonksiyonunu yaz: `AYIKLA` doğruysa `adet=10 (number)` biçiminde `info` yazsın, yanlışsa hiçbir şey yapmasın. `main` içinde `adet` ve `toplam` için çağır. Hatayı da düzelt. `AYIKLA` değerini `false` bırak.
```

```baslangic
var AYIKLA = false,
    HEDIYE = 5;

function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!al") return;

    c.cancel();

    var adet = parca[1];
    var toplam = adet + HEDIYE;

    p.send("§aToplam elma: §f" + toplam);
}
```

```cozum
var AYIKLA = false,
    HEDIYE = 5;

function izle(ad, deger)
{
    if (AYIKLA) mappet.getLogger().info(ad + "=" + deger + " (" + typeof deger + ")");
}

function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!al") return;

    c.cancel();

    var adet = Number(parca[1]);

    izle("adet", adet);

    var toplam = adet + HEDIYE;

    izle("toplam", toplam);
    p.send("§aToplam elma: §f" + toplam);
}
```

```ipucu
`function izle(ad, deger) { if (AYIKLA) mappet.getLogger().info(...); }`
```

```ipucu
Çağırırken adı tırnak içinde, değeri tırnaksız ver: `izle("adet", adet);`
```

```denetim
dene("Toplam düzeldi", function (d) { d.yaz("!al 10"); d.olsun(d.gordu("toplam elma: 15"), "\"" + d.sonMesaj() + "\" yazdı, 15 olmalı."); });
dene("Kapalıyken sessiz", function (d) { d.yaz("!al 10"); d.olsun(!d.kayit().length, "AYIKLA false iken günlüğe " + d.kayit().length + " satır yazıldı."); });
dene("main iki değeri izliyor", function (d, kod) { d.olsun((kod.temiz.match(/izle\s*\(/g) || []).length >= 3, "izle fonksiyonunu main içinde adet ve toplam için çağır."); });
dene("Açılınca konuşuyor", function (d) { d.al("izle") || d.fonk("izle"); d.ata("AYIKLA", true); d.yaz("!al 10"); var l = d.kayit("info"); d.olsun(l.indexOf("adet=10 (number)") >= 0 && l.indexOf("toplam=15 (number)") >= 0, "AYIKLA true olunca günlükte: " + (l.join(" | ") || "hiçbir şey") + ". adet=10 (number) ve toplam=15 (number) olmalı."); });
```

## Son

- Önce tahmin, sonra onu ölçen tek satır.
- Değerle birlikte türü de yaz: `typeof`.
- Günlüğü bir düğmeye bağla: `AYIKLA` açıkken konuşur, kapalıyken susar.

Aynı anda iki şeyi değiştirme. İki satır değiştirip düzelirse hangisinin işe yaradığını bilemezsin, belki öteki yeni bir hata getirdi.
