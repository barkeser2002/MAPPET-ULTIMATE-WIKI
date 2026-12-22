# İlk scriptini çalıştır
slug: panel-ve-ilk-calistirma
seviye: kolay
bolum: İlk scriptin
sure: 4
simge: stick
ozet: Script nedir, nasıl çalıştırılır. İlk mesajını oyuna yazdırırsın.
hedef: Dersin sonunda kendi yazdığın cümle oyunun sohbetinde görünecek ve bunu gerçek Mappet'te nerede yapacağını bileceksin.

**Script**, sunucuya verilen bir iş listesidir: "çalıştıran oyuncuyu bul, ona şu yazıyı gönder". Sen metin olarak yazarsın, Mappet satır satır okuyup uygular.

Bu kursta kod yazdığın yer sayfanın kendisi. Yanında küçük bir **taklit oyun** var: kodun orada çalışır, sonucunu hemen görürsün. Bozmaktan çekinme; en kötü ihtimalle "Dünyayı sıfırla" düğmesine basarsın.

## Önce yalnızca çalıştır
ortam: {"varliklar": [["villager", 2.4, 7.5], ["pig", -3.6, 6.4], ["sheep", 5.6, 9.6], ["chicken", 0.4, 9]]}
hazir: evet
bravo: Script çalıştı. Sohbetteki yazıyı sen göndermiş oldun.

Yandaki kod hazır. Şimdilik ne dediğini anlaman gerekmiyor, yalnızca çalıştığını göreceksin.

Koyu renkli alan **editör**: kodu oraya yazarsın. Altındaki yeşil düğme kodu çalıştırır. En altta da taklit oyun duruyor.

```gorev
**Çalıştır** düğmesine bas ve oyunun sol alt köşesindeki sohbete bak.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.send("Merhaba!");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.send("Merhaba!");
}
```

```ipucu
Kodu yanlışlıkla değiştirdiysen editörün üstündeki **Başa al** düğmesi ilk haline döndürür.
```

```denetim
dene("Sohbette Merhaba! yazıyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("merhaba"), "Sohbete Merhaba! gelmedi. Kodu değiştirdiysen Başa al düğmesine bas.");
});
```

## Kendi cümleni yaz
ortam: {"varliklar": [["villager", 2.4, 7.5], ["pig", -3.6, 6.4], ["sheep", 5.6, 9.6], ["chicken", 0.4, 9]]}
bravo: İlk kodunu değiştirdin. Bundan sonrası hep böyle: değiştir, çalıştır, bak.

Oyuna giden yazı şu satırda, iki tırnağın arasında duruyor:

```javascript
p.send("Merhaba!");
```

Tırnakların **içi** senindir, ne yazarsan oyuncuya o gider. Tırnakların kendisi, parantezler ve sondaki noktalı virgül kodundur; onlar yerinde kalmalı.

```gorev
`Merhaba!` yazısını silip yerine kendi cümleni yaz ve çalıştır.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.send("Merhaba!");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.send("Bu benim ilk scriptim");
}
```

```ipucu
Yalnızca `Merhaba!` kelimesini seç ve üstüne yaz. Tırnaklar seçimin dışında kalsın.
```

```ipucu
Kırmızı bir hata çıktıysa büyük olasılıkla tırnaklardan biri silinmiştir. Satır şöyle görünmeli: `p.send("cümlen");`
```

```denetim
dene("Sohbete bir yazı geliyor", function (d) {
  d.calistir();
  d.olsun(d.sohbet().length > 0, "Sohbete hiçbir şey gelmedi. p.send satırı yerinde mi?");
});
dene("Yazı artık senin cümlen", function (d) {
  d.calistir();
  d.olsun(d.sohbet().some(function (m) { return sade(m); }), "Tırnakların içi boş kalmış. Araya bir cümle yaz.");
  d.olsun(d.sohbet().some(function (m) { return sade(m) && sade(m) !== "merhaba!" && sade(m) !== "merhaba"; }), "Hâlâ Merhaba! yazıyor. Tırnakların içini değiştir.");
});
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    p.send("");
}
```

## İkinci satırı ekle
ortam: {"varliklar": [["villager", 2.4, 7.5], ["pig", -3.6, 6.4], ["sheep", 5.6, 9.6], ["chicken", 0.4, 9]]}
bravo: İki emir, iki mesaj. Script emirleri yukarıdan aşağı sırayla yapar.

Bir scriptte istediğin kadar emir olabilir. Her emir kendi satırına yazılır ve **yukarıdan aşağı** sırayla çalışır.

`//` ile başlayan satırlar emir değildir; okuyan insana bırakılmış nottur, Mappet onları atlar. Yandaki kodda böyle bir not var.

```gorev
Notun olduğu yere ikinci bir `p.send` satırı yaz. Script çalışınca sohbette iki ayrı mesaj görünsün.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.send("Bir varmış,");
    // ikinci mesajı bu satıra yaz
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.send("Bir varmış,");
    p.send("bir yokmuş.");
}
```

```ipucu
İlk satırın aynısını kopyala, altına yapıştır, sonra tırnağın içini değiştir.
```

```ipucu
Yazdığın satırın başında `//` kalmasın; kalırsa Mappet o satırı da not sanır.
```

```denetim
dene("Sohbete en az iki mesaj geliyor", function (d) {
  d.calistir();
  d.olsun(d.sohbet().length >= 2, "Sohbete " + d.sohbet().length + " mesaj geldi. İkinci bir p.send satırı ekle; başında // olmasın.");
});
```

```baska
function main(c)
{
    var p = c.getSubject();

    p.send("a"); p.send("b");
}
```

## Gerçek oyunda nerede
Aynı kodu oyunda çalıştırmak için:

1. Kendi açtığın tek oyunculu bir dünyaya gir. Denemeyi gerçek sunucuda yapma.
2. `=` tuşuna bas; **Mappet paneli** açılır. Açılmazsa tuş ayarlarında Mappet bölümüne bak.
3. Simgelerden **Scriptler** (Scripts) bölümünü seç.
4. Listenin üstündeki artı simgesine bas, ad olarak `ilk` yaz.
5. Hazır gelen yazıyı sil, buradaki kodu yapıştır ve üçgen biçimindeki çalıştır simgesine bas.

Panele girmeden de çalıştırabilirsin. Sohbete şunu yaz:

```text
/mp script exec @s ilk
```

`@s` "komutu yazan kişi", `ilk` ise scriptin adıdır. Bu komutu ileride çok kullanacaksın, tanımaya şimdiden başla.

**Soru:** Scriptinin adı `selam` olsaydı komut nasıl olurdu?

```secenek
- [ ] `/mp script exec @s ilk` :: Bu, ilk adındaki scripti çalıştırır. Son kelime scriptin adıdır.
- [x] `/mp script exec @s selam` :: Doğru. Son kelime scriptin adıdır, @s ise komutu yazan kişi, yani sen.
- [ ] `/mp script selam` :: Eksik kaldı: "çalıştır" anlamındaki exec ve kimin için olduğunu söyleyen @s de yazılmalı.
```

## Son

Şunları artık biliyorsun:

- Script, Mappet'in yukarıdan aşağı okuduğu bir iş listesidir.
- `p.send("...")` oyuncunun sohbetine yazı gönderir.
- `//` ile başlayan satır nottur, çalışmaz.
- Oyunda panel `=` tuşuyla açılır.

Sırada kodun kendisi var: `function`, süslü parantez ve `var` ne diyor?
