# Veri sürümü
slug: veri-surumu
seviye: zor
bolum: Kalıcı veri
sure: 5
simge: compass
ozet: Biçim kökten değişince eski kaydı adım adım yeni biçime taşı.
hedef: Bir yıl önceki kaydı bile bugünkü biçime getiren küçük bir taşıma zinciri kuracaksın.

Eksik alan kolaydı: koy geç. Ama bazen **biçim** değişir. Parayı `altin: 50` olarak tutuyordun, şimdi `para: { altin: 50, elmas: 0 }` istiyorsun. Eski kayıt eksik değil, **farklı**.

Çözüm: her kayda bir sürüm numarası koy. Okurken numaraya bak, eskiyse taşı.

## Tek adımlık taşıma
ortam: {"taze": "kod", "defterGoster": true, "defter": {"profil": "{\"altin\":50}"}}
bravo: 50 altın yeni evine taşındı, hiçbir şey kaybolmadı.

Sürüm numarası olmayan kayıt en eskisidir: `kayit.surum || 1`. Burada `||` güvenlidir, çünkü 0 numaralı sürüm yoktur.

```gorev
`tasi(kayit)`: sürümü 1 ise `altin` alanını `para.altin` içine al, `para.elmas` 0 olsun, eski `altin` alanını `delete` ile sil ve `surum` alanını 2 yap. Sürümü 2 olana dokunma.
```

```baslangic
function tasi(kayit)
{
    var surum = kayit.surum || 1;

    return kayit;
}

function main(c)
{
    var p = c.getSubject(),
        s = p.getStates(),
        kayit = tasi(JSON.parse(s.getString("profil")));

    s.setString("profil", JSON.stringify(kayit));
    p.send("Altın: " + kayit.para.altin + ", elmas: " + kayit.para.elmas);
}
```

```cozum
function tasi(kayit)
{
    var surum = kayit.surum || 1;

    if (surum === 1)
    {
        kayit.para = { altin: kayit.altin || 0, elmas: 0 };
        delete kayit.altin;
        kayit.surum = 2;
    }

    return kayit;
}

function main(c)
{
    var p = c.getSubject(),
        s = p.getStates(),
        kayit = tasi(JSON.parse(s.getString("profil")));

    s.setString("profil", JSON.stringify(kayit));
    p.send("Altın: " + kayit.para.altin + ", elmas: " + kayit.para.elmas);
}
```

```ipucu
`if (surum === 1) { ... }` içinde üç satır: yeni alanı kur, eskiyi `delete kayit.altin;` ile sil, `kayit.surum = 2;`
```

```denetim
dene("Eski kayıt taşınıyor", function (d) { d.calistir(); d.olsun(d.gordu("altin: 50, elmas: 0"), "\"" + d.sonMesaj() + "\" yazdı."); var k = JSON.parse(d.oyuncu.getStates().getString("profil")); d.olsun(k.surum === 2, "Kayıtta surum " + k.surum + ", 2 olmalı."); d.olsun(k.altin === undefined, "Eski altin alanı hâlâ duruyor. İki yerde iki ayrı para olmasın."); }, { defter: { profil: "{\"altin\":50}" } });
dene("İkinci çalıştırma para basmıyor", function (d) { d.calistir(); d.calistir(); d.calistir(); d.olsun(d.gordu("altin: 50"), "Üç kez çalıştırınca \"" + d.sonMesaj() + "\" yazdı."); var k = JSON.parse(d.oyuncu.getStates().getString("profil")); d.olsun(k.para.altin === 50, "Üç kez çalıştırınca altın " + k.para.altin + " oldu."); }, { defter: { profil: "{\"altin\":50}" } });
dene("Yeni kayda dokunmuyor", function (d) { var k = d.fonk("tasi", { surum: 2, para: { altin: 9, elmas: 4 } }) || { para: {}, evler: [] }; d.olsun(k.para.altin === 9 && k.para.elmas === 4, "Sürümü 2 olan kaydın parası değişti."); });
dene("Altın eski kayıttan geliyor", function (d) { d.calistir(); d.olsun(d.gordu("altin: 7, elmas: 0"), "Eski kayıtta 7 altın vardı, \"" + d.sonMesaj() + "\" yazdı. Sayıyı elle yazma, kayit.altin kutusundan al."); }, { defter: { profil: "{\"altin\":7}" } });
```

## Neden zincir?
Bir yıl sonra 5. sürümdesin. Oyuncu ilk haftadan beri girmemiş, kaydı 1. sürüm. Taşımayı nasıl yazmak en akıllıcası?

```secenek
- [ ] 1'den 5'e, 2'den 5'e, 3'ten 5'e ayrı ayrı fonksiyon. :: Her yeni sürümde bütün eski fonksiyonları yeniden yazman gerekir. Altıncı sürümde beş fonksiyon olur.
- [x] 1'den 2'ye, 2'den 3'e, 3'ten 4'e... her biri bir adım; kayıt sırayla hepsinden geçer. :: Doğru. Yeni sürümde yalnız bir küçük adım eklersin, eskilere dokunmazsın. Kayıt kaç sürüm geride olursa olsun yolu bulur.
- [ ] Çok eski kayıtları silmek. :: En sadık oyuncun, uzun aradan sonra döndüğünde her şeyini kaybetmiş olur.
```

## Zinciri kur
ortam: {"taze": "kod", "defterGoster": true, "defter": {"profil": "{\"altin\":50,\"ev\":\"5 64 5\"}"}}
bravo: Kaç sürüm geride olursa olsun, sırayla geçip bugüne geliyor.

`ADIMLAR[1]` 1. sürümü 2'ye, `ADIMLAR[2]` 2'yi 3'e taşır. Döngü "bugünkü sürüme gelene kadar" döner. Üçüncü sürümde ev yazısı `"5 64 5"` bir liste oldu: `evler: [[5, 64, 5]]`.

```gorev
`tasi(kayit)` içinde `kayit.surum` `SURUM` değerine gelene kadar sıradaki adımı çalıştır ve numarayı bir artır. `ADIMLAR[2]` adımını da yaz: `ev` yazısını sayılardan oluşan bir listeye çevirip `evler` dizisine koy, `ev` alanını sil. `ev` yoksa `evler` boş dizi olsun.
```

```baslangic
var SURUM = 3;

var ADIMLAR = {
    1: function (k)
    {
        k.para = { altin: k.altin || 0, elmas: 0 };
        delete k.altin;
    },
    2: function (k)
    {
        // k.ev "5 64 5" ise k.evler [[5, 64, 5]] olacak
    }
};

function tasi(kayit)
{
    if (!kayit.surum) kayit.surum = 1;

    return kayit;
}

function main(c)
{
    var p = c.getSubject(),
        s = p.getStates(),
        kayit = tasi(JSON.parse(s.getString("profil")));

    s.setString("profil", JSON.stringify(kayit));
    p.send("Sürüm " + kayit.surum + ", altın " + kayit.para.altin + ", ev sayısı " + kayit.evler.length);
}
```

```cozum
var SURUM = 3;

var ADIMLAR = {
    1: function (k)
    {
        k.para = { altin: k.altin || 0, elmas: 0 };
        delete k.altin;
    },
    2: function (k)
    {
        k.evler = [];

        if (k.ev)
        {
            var b = k.ev.split(" ");

            k.evler.push([Number(b[0]), Number(b[1]), Number(b[2])]);
        }

        delete k.ev;
    }
};

function tasi(kayit)
{
    if (!kayit.surum) kayit.surum = 1;

    while (kayit.surum < SURUM)
    {
        ADIMLAR[kayit.surum](kayit);
        kayit.surum++;
    }

    return kayit;
}

function main(c)
{
    var p = c.getSubject(),
        s = p.getStates(),
        kayit = tasi(JSON.parse(s.getString("profil")));

    s.setString("profil", JSON.stringify(kayit));
    p.send("Sürüm " + kayit.surum + ", altın " + kayit.para.altin + ", ev sayısı " + kayit.evler.length);
}
```

```ipucu
Döngü: `while (kayit.surum < SURUM) { ADIMLAR[kayit.surum](kayit); kayit.surum++; }`
```

```ipucu
İkinci adım: `k.evler = [];` ile başla. `k.ev` varsa `split(" ")` ile böl, her parçayı `Number(...)` ile sayıya çevirip bir dizi olarak `push` et.
```

```denetim
dene("Birinci sürümden", function (d) { d.calistir(); d.olsun(d.gordu("surum 3, altin 50, ev sayisi 1"), "\"" + d.sonMesaj() + "\" yazdı."); var k = JSON.parse(d.oyuncu.getStates().getString("profil")); d.olsun(JSON.stringify(k.evler) === "[[5,64,5]]", "evler alanı " + JSON.stringify(k.evler) + " oldu; [[5,64,5]] olmalı. Sayılar tırnaksız olsun."); }, { defter: { profil: "{\"altin\":50,\"ev\":\"5 64 5\"}" } });
dene("İkinci sürümden", function (d) { var k = d.fonk("tasi", { surum: 2, para: { altin: 8, elmas: 1 } }) || { para: {}, evler: [] }; d.olsun(k.surum === 3 && k.para.altin === 8 && k.para.elmas === 1, "2. sürümdeki kaydın parası bozuldu: birinci adım yeniden çalışmış olabilir."); d.olsun(k.evler && k.evler.length === 0, "Evi olmayan kayıtta evler boş dizi olmalı."); });
dene("Bugünkü kayıt olduğu gibi", function (d) { var k = d.fonk("tasi", { surum: 3, para: { altin: 1, elmas: 1 }, evler: [[1, 2, 3], [4, 5, 6]] }) || { para: {}, evler: [] }; d.olsun(k.evler.length === 2 && k.surum === 3, "3. sürümdeki kayıt değişti."); });
dene("Eski ev alanı siliniyor", function (d) { var k = d.fonk("tasi", { surum: 2, para: { altin: 8, elmas: 1 }, ev: "5 64 5" }) || { para: {}, evler: [] }; d.olsun(k.ev === undefined, "ev alanı hâlâ kayıtta duruyor. Listeye taşıdıktan sonra delete k.ev ile sil."); });
```

## Son

- Kayda `surum` koy; numarasız kayıt 1. sürümdür.
- Her adım bir sürüm taşır, kayıt sırayla geçer.
- Aynı kaydı iki kez taşımak zarar vermemeli: numara bunu sağlar.

Yayınlamadan önce **gerçek** bir eski kaydı kopyalayıp bu sayfada dene. Senin hatırladığın eski biçim ile gerçekten duran eski biçim çoğu zaman aynı değildir.
