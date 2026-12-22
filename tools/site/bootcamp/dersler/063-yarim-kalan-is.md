# Yarım kalan iş
slug: yarim-kalan-is
seviye: zor
bolum: Hata yönetimi
sure: 5
simge: anvil
ozet: Para gitti, eşya gelmedi. Ya hepsi olur ya hiçbiri: önce denetle, bozulursa geri al.
hedef: Ortasında bozulsa bile oyuncuyu zarara sokmayan bir satın alma yazacaksın.

Satın alma iki adımdır: parayı al, eşyayı ver. Araya bir hata girerse para gitmiş, eşya gelmemiş olur. Oyuncu haklı olarak sana kızar.

Bankalar bunu yüzyıllardır bilir: işlem ya **tamamen** olur ya **hiç olmamış gibi** kalır. Bunu sağlamanın iki yolu var ve ikisini birlikte kullanacağız.

## Önce her şeyi denetle
ortam: {"taze": "kod", "defter": {"altin": 100}, "defterGoster": true, "tetik": "sohbet", "mesaj": "!al kalkan"}
bravo: Dünyayı değiştirmeden önce bütün soruları sordun.

İlk yol en ucuzu: **değiştiren satırlar en sona**. Önce bütün sorular sorulur: ürün var mı, eşya gerçekten oluşuyor mu, para yetiyor mu. Hepsi tamamsa iki değişiklik arka arkaya yapılır.

Yanlış yazılmış eşya adı `createItem`den **boş** eşya getirir, hata vermez. `isEmpty()` ile sorulur.

```gorev
`kalkan` ürününün eşya adı yanlış (`minecraft:kalkan`). Eşya boş çıkarsa parayı almadan `Bu ürün şu an satılamıyor.` de ve ürünün adını `error` olarak günlüğe yaz. Tabloyu düzeltme, bozuk veriye dayan.
```

```baslangic
var URUNLER = {
    elma:   { id: "minecraft:apple", fiyat: 10 },
    kalkan: { id: "minecraft:kalkan", fiyat: 60 }
};

function main(c)
{
    var p = c.getSubject(),
        s = p.getStates(),
        parca = String(c.getValue("message")).split(" "),
        urun = URUNLER[parca[1]];

    if (parca[0] !== "!al") return;

    c.cancel();

    if (!urun) { p.send("§cÖyle bir ürün yok."); return; }
    if (s.getNumber("altin") < urun.fiyat) { p.send("§cAltının yetmiyor."); return; }

    s.add("altin", -urun.fiyat);
    p.giveItem(mappet.createItem(urun.id, 1));
    p.send("§aSatın aldın!");
}
```

```cozum
var URUNLER = {
    elma:   { id: "minecraft:apple", fiyat: 10 },
    kalkan: { id: "minecraft:kalkan", fiyat: 60 }
};

function main(c)
{
    var p = c.getSubject(),
        s = p.getStates(),
        parca = String(c.getValue("message")).split(" "),
        urun = URUNLER[parca[1]];

    if (parca[0] !== "!al") return;

    c.cancel();

    if (!urun) { p.send("§cÖyle bir ürün yok."); return; }
    if (s.getNumber("altin") < urun.fiyat) { p.send("§cAltının yetmiyor."); return; }

    var esya = mappet.createItem(urun.id, 1);

    if (esya.isEmpty())
    {
        p.send("§cBu ürün şu an satılamıyor.");
        mappet.getLogger().error("Bozuk ürün: " + parca[1] + " (" + urun.id + ")");
        return;
    }

    s.add("altin", -urun.fiyat);
    p.giveItem(esya);
    p.send("§aSatın aldın!");
}
```

```ipucu
Eşyayı paradan **önce** oluştur ve bir kutuya koy: `var esya = mappet.createItem(urun.id, 1);`
```

```denetim
dene("Bozuk üründe para gitmiyor", function (d) { d.yaz("!al kalkan"); d.olsun(d.oyuncu.getStates().getNumber("altin") === 100, "Kalkan gelmedi ama altın " + d.oyuncu.getStates().getNumber("altin") + " oldu."); d.olsun(d.gordu("satilamiyor"), "Mesaj: \"" + d.sonMesaj() + "\""); d.olsun(d.kayit("error").some(function (k) { return /kalkan/.test(k); }), "Günlükte bozuk ürünün adı yok."); }, { defter: { altin: 100 } });
dene("Sağlam ürün satılıyor", function (d) { d.yaz("!al elma"); d.olsun(d.esya("apple") === 1 && d.oyuncu.getStates().getNumber("altin") === 90, "Elma alınca 1 elma ve 90 altın olmalı."); }, { defter: { altin: 100 } });
dene("Tablo hâlâ bozuk", function (d, kod) { d.olsun(/minecraft:kalkan/.test(kod.metin), "Bu görevde tabloyu düzeltme; bozuk veri her zaman gelebilir."); });
```

## Geri al
ortam: {"taze": "kod", "defter": {"altin": 100}, "defterGoster": true}
bravo: İşlem ya tamamen oldu ya hiç olmadı.

Her şeyi baştan denetleyemezsin. `teslimEt` başka birinin yazdığı uzun bir fonksiyon olsun ve ortasında bozulsun. O zaman ikinci yol: yaptığını **geri al**.

```gorev
`teslimEt(p)` hata verirse alınan parayı geri ver, oyuncuya `Teslimat olmadı, paran iade edildi.` de ve hatayı `error` olarak yaz.
```

```baslangic
var FIYAT = 60;

function teslimEt(p)
{
    var depo = null;

    p.giveItem(depo.kilic);
}

function main(c)
{
    var p = c.getSubject(),
        s = p.getStates();

    if (s.getNumber("altin") < FIYAT) { p.send("§cAltının yetmiyor."); return; }

    s.add("altin", -FIYAT);
    teslimEt(p);
    p.send("§aKılıç teslim edildi!");
}
```

```cozum
var FIYAT = 60;

function teslimEt(p)
{
    var depo = null;

    p.giveItem(depo.kilic);
}

function main(c)
{
    var p = c.getSubject(),
        s = p.getStates();

    if (s.getNumber("altin") < FIYAT) { p.send("§cAltının yetmiyor."); return; }

    s.add("altin", -FIYAT);

    try
    {
        teslimEt(p);
        p.send("§aKılıç teslim edildi!");
    }
    catch (e)
    {
        s.add("altin", FIYAT);
        p.send("§cTeslimat olmadı, paran iade edildi.");
        mappet.getLogger().error("Teslimat bozuldu: " + e.message);
    }
}
```

```ipucu
`try` bloğunda yalnız teslimat ve başarı mesajı durur. Para alma satırı onun üstünde kalır.
```

```ipucu
Geri alma: `s.add("altin", FIYAT);`
```

```denetim
dene("Para iade ediliyor", function (d) { d.calistir(); d.olsun(d.oyuncu.getStates().getNumber("altin") === 100, "Teslimat bozuldu, altın " + d.oyuncu.getStates().getNumber("altin") + " kaldı; 100 olmalı."); d.olsun(d.gordu("iade edildi") && !d.gordu("teslim edildi"), "Oyuncuya iade mesajı gitmeli, başarı mesajı gitmemeli."); }, { defter: { altin: 100 } });
dene("Hata günlükte", function (d) { d.calistir(); d.olsun(d.kayit("error").length === 1, "Günlükte hata kaydı yok."); }, { defter: { altin: 100 } });
dene("Parası yetmeyene iade yok", function (d) { d.calistir(); d.olsun(d.oyuncu.getStates().getNumber("altin") === 20, "20 altını olan oyuncunun bakiyesi " + d.oyuncu.getStates().getNumber("altin") + " oldu."); }, { defter: { altin: 20 } });
dene("Alınan kadar geri veriliyor", function (d) { d.calistir(); d.olsun(d.puan("altin") === 250, "250 altını olan oyuncu iadeden sonra " + d.puan("altin") + " altınla kaldı. Sabit bir sayı yazma, alınanı geri ekle: s.add(\"altin\", FIYAT)"); }, { defter: { altin: 250 } });
dene("Teslimat olunca iade yok", function (d, kod) { d.ortam.yukle(kod.metin.replace(/function teslimEt\(p\)\s*\{[\s\S]*?\n\}/, "function teslimEt(p) { }")); d.calistir(); d.olsun(d.puan("altin") === 40 && d.gordu("teslim edildi") && !d.gordu("iade edildi"), "teslimEt sorunsuz bitince de iade yapıldı, altın " + d.puan("altin") + " oldu. İade yalnız catch içinde olsun, finally her durumda çalışır."); }, { defter: { altin: 100 } });
```

## Sunucu ortada kapanırsa
Ödül üç saniyelik bir animasyondan sonra veriliyor. Para baştan alındı, tam ikinci saniyede sunucu kapandı. `catch` çalışır mı?

```secenek
- [ ] Çalışır, çünkü iş yarım kaldı. :: Hata çıkmadı ki yakalansın. Program yok oldu; bekleyen işler de onunla gitti.
- [ ] Çalışmaz, yapacak bir şey yok. :: İlk yarısı doğru. Ama iz bırakırsan geri dönünce tamamlayabilirsin.
- [x] Çalışmaz; o yüzden para alınırken deftere "ödül bekliyor" yazılır, oyuncu girince bakılır. :: Doğru. Defter kapanıştan sonra da durur. Girişte "bekleyen ödül var mı" diye soran üç satır, bu durumun tek çaresidir. İş bitince sayfa silinir.
```

## Son

- Önce bütün sorular, değiştiren satırlar en sonda ve yan yana.
- Yine de bozulursa geri al ve oyuncuya söyle.
- Zamana yayılan işte deftere iz bırak: yarım kalanı girişte tamamla.

Oyuncunun parası, eşyası, seviyesi değişen her yerde kendine sor: **tam bu satırda dursaydı kim zarar ederdi?**
