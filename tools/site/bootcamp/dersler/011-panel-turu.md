# Panel turu ve ilk gerçek scriptin
slug: panel-turu
seviye: kolay
bolum: Gerçek oyunda
sure: 6
simge: map
ozet: Paneli aç, script oluştur, çalıştır, hatayı panelde oku. Önce burada, sonra kendi oyununda.
hedef: Mappet panelinde kaybolmadan dolaşacak, scriptini oluşturup kaydedecek ve çalıştıracaksın.

Tarayıcıda bir editör ve bir **Çalıştır** düğmesi vardı. Gerçek oyunda ikisi de Mappet **panelinin** içindedir. Panelde yirmi bölüm var; bu derste birini iyice öğreneceksin, ötekilerin ne işe yaradığını tanıyacaksın.

Yandaki oyunda panelin çalışan küçük bir kopyası var. Bölüm ve düğme adları gerçeğiyle aynı, görünüşü daha sade.

## İlk scriptini oluştur
bravo: Script artık sunucuda. Oyun kapansa da yerinde durur.
bolumler: scripts
ortam: {"kip": 1}

Bir scriptin panelde **adı** olur. Onu her yerden bu adla çağırırsın, o yüzden adı düzgün seç: küçük harf, rakam ve alt çizgi. `merhaba` ve `sans_kutusu` iyi adlardır; `Şans Kutusu` komutta ikiye bölünür, başka bilgisayarda bozulabilir.

Yazacağın kod:

```javascript
function main(c)
{
    var p = c.getSubject();

    p.send("§aPanelden çalışan ilk scriptim!");
    p.sendTitle("§6Merhaba " + p.getName());
}
```

```kurulum
{ "scripts": {} }
```

```gorev
**Paneli aç** (oyuna tıkladıktan sonra `=` tuşu da açar), **Scriptler** bölümünde **+ Ekle** ile `merhaba` adında bir script oluştur, içindekini sil ve yukarıdaki kodu koy. Sonra **Kaydet**.
```

```adimlar
1. Oyunun altındaki **Paneli aç ( = )** düğmesine bas.
2. Soldan **Scriptler** bölümü seçili gelir. **+ Ekle** düğmesine bas.
3. Ad olarak `merhaba` yaz, **Tamam** de.
4. Editördeki her şeyi seç (Ctrl+A), yukarıdaki kodu yapıştır.
5. **Kaydet** düğmesine bas ya da Ctrl+S.
```

```cozum
k.scripts.merhaba = 'function main(c)\n{\n    var p = c.getSubject();\n\n    p.send("§aPanelden çalışan ilk scriptim!");\n    p.sendTitle("§6Merhaba " + p.getName());\n}\n';
```

```ipucu
Panelin sol altındaki **+ Ekle** düğmesi yeni script açar. Adı yazıp **Tamam** demeden script oluşmaz.
```

```ipucu
Görev geçmiyorsa listeden scriptin adına bak: `merhaba`, hepsi küçük harf.
```

```denetim
dene("Panelde \"merhaba\" adında bir script var", function (d) {
  var adlar = Object.keys(d.k.scripts || {});
  d.olsun(adlar.indexOf("merhaba") >= 0, adlar.length ? "Paneldeki scriptler: " + adlar.join(", ") + ". Adı tam olarak merhaba olmalı." : "Henüz script yok. + Ekle ile oluştur.");
});
dene("Sohbete ve ekranın ortasına yazıyor", function (d) {
  d.script("merhaba");
  d.olsun(d.gordu("ilk scriptim"), "Script çalıştı ama sohbete \"Panelden çalışan ilk scriptim!\" yazmadı.");
  d.olsun(d.baslik().length > 0, "Sohbet yazısı geldi, başlık gelmedi. p.sendTitle satırı eksik olabilir.");
});
```

```yanlis
k.scripts.Merhaba = 'function main(c) { c.getSubject().send("ilk scriptim"); c.getSubject().sendTitle("a"); }';
```

## Çalıştır ve F6 ile yinele
bravo: Kaydet, çalıştır, bak, düzelt. Bundan sonra hep bu dört adım.
bolumler: scripts
ortam: {"kip": 1, "kontrol": ["f6"]}
ac: scripts/merhaba

**Çalıştır** düğmesi önce kaydeder, sonra scripti senin için çalıştırır: `c.getSubject()` sen olursun. Yazıyı görmek için paneli kapatırsın.

Her denemede paneli açıp kapatmak yorar. Oyundayken **F6** tuşu panelde açık olan son scripti yeniden çalıştırır.

```kurulum
{ "scripts": { "merhaba": "function main(c)\n{\n    var p = c.getSubject();\n\n    p.send(\"§aPanelden çalışan ilk scriptim!\");\n    p.sendTitle(\"§6Merhaba \" + p.getName());\n}\n" } }
```

```gorev
Sohbet yazısını kendi cümlenle değiştir, **Çalıştır**'a bas, paneli kapatıp sonuca bak. Sonra panel kapalıyken **F6** ile bir kez daha çalıştır.
```

```adimlar
1. Editörde `p.send` satırındaki yazıyı değiştir.
2. **Çalıştır** düğmesine bas. Önce kaydedildi, sonra çalıştı.
3. **Kapat** ile oyuna dön, sohbete bak.
4. Oyunun altındaki **F6** düğmesine ya da klavyede F6 tuşuna bas.
```

```cozum
k.scripts.merhaba = k.scripts.merhaba.replace("Panelden çalışan ilk scriptim!", "Bunu ben yazdım.");
yap("calistir:merhaba"); yap("f6:merhaba");
```

```ipucu
F6 yalnız panel kapalıyken çalışır. Paneli kapat, sonra bas.
```

```denetim
dene("Yazı değişti", function (d) {
  d.script("merhaba");
  d.olsun(d.sohbet().length > 0, "Script sohbete bir şey yazmıyor. p.send satırını silme, içini değiştir.");
  d.olsun(!d.gordu("ilk scriptim"), "Yazı hâlâ eskisi: \"" + d.sonMesaj() + "\". Tırnakların içini değiştir.");
});
dene("Panelden çalıştırdın", function (d) { d.olsun(d.yapti(/^calistir:merhaba/), "Panelin üstündeki Çalıştır düğmesine bas."); });
dene("F6 ile yineledin", function (d) { d.olsun(d.yapti(/^f6:merhaba/), "Paneli kapat, sonra F6'ya bas."); });
```

## Kaydedildi mi?

Editörün üstünde küçük bir yazı durur: **Kaydedildi** ya da **Kaydedilmedi**.

Panel **Kaydet**'e (Ctrl+S) basınca, **Çalıştır**'a basınca, başka bölüme geçince ve kapanınca kaydeder. Yani yazdığını kaybetmen zordur. Ama yarım kalmış bir kod da kapanırken kaydolur ve tetikleyiciler artık o yarım kodu çalıştırır.

"Kaydedilmedi" yazısı sana neyi söyler?

```secenek
- [x] Ekrandaki kod sunucudakiyle aynı değil; oyun hâlâ eskisini çalıştırıyor. :: Kaydedince sunucudaki de yenisi olur.
- [ ] Kodda hata var. :: Hata ayrı görünür: satırı kırmızı olur ve altında açıklaması yazar.
- [ ] Paneli kapatırsam her şey silinir. :: Kapanırken kaydeder, silinmez.
```

## Hatayı panelde oku
bravo: Satır numarası, neden, düzeltme. Tarayıcıda yaptığının aynısı.
bolumler: scripts
ortam: {"kip": 1}
ac: scripts/selam

Bir script bozuk olduğunda gerçek oyunda iki yerde haber alırsın:

- Panel açıksa editörde satır işaretlenir ve altında `Satır 5: ...` yazar.
- Panel kapalıysa sohbete `[Mappet] selam scriptinde hata var` düşer. Bunu yalnız yetkililer görür; oyuncular hiçbir şey görmez, "çalışmıyor" der.

```kurulum
{ "scripts": { "selam": "function main(c)\n{\n    var p = c.getSubject();\n\n    p.sendd(\"§eSelam, \" + p.getname() + \"!\");\n}\n" } }
```

```gorev
`selam` scriptini çalıştır, kırmızı satırı ve açıklamasını oku, düzelt, yeniden çalıştır. Dikkat: içinde **iki** yanlış var ve ikisi aynı anda görünmez.
```

```adimlar
1. **Çalıştır**'a bas. 5. satır kırmızı olur: `getname` diye bir emir yok.
2. Doğrusu `getName`, ortadaki N büyük. Düzelt ve yeniden çalıştır.
3. Bu kez aynı satırda `sendd` için hata gelir. `send` yap.
4. Üçüncü çalıştırmada sohbete selam gelir.
```

```cozum
k.scripts.selam = k.scripts.selam.replace("sendd", "send").replace("getname", "getName");
yap("calistir:selam");
```

```ipucu
Birinci hata büyük küçük harfte: `getName`.
```

```ipucu
İkinci hata: `p.send` bir d ile yazılır.
```

```denetim
dene("\"selam\" hatasız çalışıyor", function (d) {
  d.script("selam");
  d.olsun(d.gordu("selam"), "Hata yok ama sohbete selam gelmedi. Satırı silme, düzelt.");
});
dene("Selamda oyuncunun adı var", function (d) {
  d.script("selam");
  d.olsun(d.gordu(d.ben.ad), "Yazıda oyuncunun adı yok: \"" + d.sonMesaj() + "\".");
}, { ad: "Deneme" });
dene("Düzelttikten sonra çalıştırdın", function (d) { d.olsun(d.yapti(/^calistir:selam/), "Panelin üstündeki Çalıştır düğmesine bas."); });
```

```yanlis
k.scripts.selam = k.scripts.selam.replace("getname", "getName");
yap("calistir:selam");
```

## Hangi iş hangi bölümde

Panelde soldaki her simge bir bölümdür. Hepsini bugün öğrenmeyeceksin; şimdilik bir işin nerede arandığını bil. Emin olamazsan önceki adıma dön ve panelde bölümlere tıkla: her birinin bir cümlelik işi yazar.

```gorev
Yapmak istediğin işi, onu yapan bölüme taşı.
```

```tasi
- Köylü oyuncuyla konuşsun, iki cevap sunsun => Diyaloglar :: Cevap seçilen konuşmalar burada kurulur.
- 10 zombi öldürene 3 elmas => Görevler :: Hedefi ve ödülü olan işler görevdir.
- Kasabaya girince ekranda adı yazsın => Bölgeler :: Bölge, içine girilen ve çıkılan görünmez bir alandır.
- Sunucuya giren herkese hoş geldin => Sunucu ayarları :: Giriş, sohbet, ölüm gibi genel olaylar buradan yakalanır.
- Oyuncunun ekranına kendi menüm => Arayüzler :: Düğmeli, yazılı pencereler burada çizilir.
- Scriptin verdiği hatayı sonradan okumak => Loglar :: Yazılan kayıtlar ve hatalar burada birikir.
- Yardımcımın scriptlere dokunamaması => Güvenlik :: Kimin neyi düzenleyebileceği burada seçilir.
```

## Kendi oyununda yap

Bir önceki derste kurduğun deneme dünyasını aç. Script yazarken iki yardımcın var: yazdıkça çıkan **öneri listesi** (Enter ya da Sekme ile seçilir) ve soru işareti simgesindeki **Script belgeleri**.

```liste
- `merhaba` scriptini gerçek panelde oluşturdum :: `=` ile aç, **Scriptler** simgesine bas. Yeni script, listenin üstündeki artı simgesiyle açılır.
- Üçgen simgesiyle çalıştırdım, sohbette ve ekranın ortasında yazıyı gördüm :: Yazı görünmüyorsa editörde kırmızı satır var mı diye bak.
- Paneli kapatıp F6 ile yeniden çalıştırdım :: F6 başka bir modla çakışıyorsa **Ayarlar, Kontroller, Mappet** altında tuşu değiştir.
- Bilerek bir harf bozdum, hatayı okudum, düzelttim :: Hatanın nasıl göründüğünü sakin bir anda görmek, ileride işini kolaylaştırır.
- **Script belgeleri** penceresini açıp `getName` aradım :: Hangi nesnede hangi emirler var, orada yazar. Aynı liste wiki'de de var: [API](api/index.md).
```

## Son

- `=` paneli açar, **Scriptler** kodunu yazdığın yerdir.
- Script adı: küçük harf, rakam, alt çizgi.
- **Çalıştır** önce kaydeder. **F6** son scripti panel kapalıyken yineler.
- Hata editörde satırıyla, panel kapalıyken sohbette görünür.
