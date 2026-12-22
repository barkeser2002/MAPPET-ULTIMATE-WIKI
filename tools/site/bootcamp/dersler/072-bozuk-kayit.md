# Bozuk kayıt
slug: bozuk-kayit
seviye: zor
bolum: Kalıcı veri
sure: 5
simge: chest
ozet: Okunamayan kaydı sıfırlamak oyuncunun her şeyini silmektir. Önce kenara koy.
hedef: Bozuk bir kaydı fark eden, yedeğe dönen ve hiçbir veriyi sessizce silmeyen bir okuma yazacaksın.

`JSON.parse` tek bir eksik parantezde bile hata fırlatır. Bozuk kayıt nereden gelir? Elle düzeltmeye çalışan bir yönetici, yarım kalan bir yazma, eski bir hata.

En doğal çözüm en tehlikelisidir: "Okuyamadıysam boş kayıtla başla." Bir saniye sonra o boş kayıt eskisinin **üstüne** yazılır ve altı aylık emek gider.

## Kenara koy, sonra başla
ortam: {"taze": "kod", "defterGoster": true, "defter": {"profil": "{\"seviye\":42,\"altin\":900"}}
bravo: Oyuncu oynayabiliyor, eski yazı da güvende.

Defterdeki yazının sonunda `}` eksik. Bir insan bakınca 42. seviyeyi görür. Yani veri aslında duruyor, onu silme.

```gorev
Okuma hata verirse ham yazıyı `profil_bozuk` sayfasına kopyala, günlüğe `error` yaz ve `{ seviye: 1, altin: 0 }` ile devam et.
```

```baslangic
function profilOku(p)
{
    var s = p.getStates(),
        yazi = s.getString("profil");

    if (!yazi) return { seviye: 1, altin: 0 };

    return JSON.parse(yazi);
}

function main(c)
{
    var p = c.getSubject(),
        profil = profilOku(p);

    profil.altin += 10;
    p.getStates().setString("profil", JSON.stringify(profil));
    p.send("Seviye " + profil.seviye + ", altın " + profil.altin);
}
```

```cozum
function profilOku(p)
{
    var s = p.getStates(),
        yazi = s.getString("profil");

    if (!yazi) return { seviye: 1, altin: 0 };

    try
    {
        return JSON.parse(yazi);
    }
    catch (e)
    {
        s.setString("profil_bozuk", yazi);
        mappet.getLogger().error("Bozuk profil: " + p.getName() + " (" + e.message + ")");

        return { seviye: 1, altin: 0 };
    }
}

function main(c)
{
    var p = c.getSubject(),
        profil = profilOku(p);

    profil.altin += 10;
    p.getStates().setString("profil", JSON.stringify(profil));
    p.send("Seviye " + profil.seviye + ", altın " + profil.altin);
}
```

```yanlis
function profilOku(p)
{
    try { return JSON.parse(p.getStates().getString("profil")); }
    catch (e) { return { seviye: 1, altin: 0 }; }
}

function main(c)
{
    var p = c.getSubject(),
        profil = profilOku(p);

    profil.altin += 10;
    p.getStates().setString("profil", JSON.stringify(profil));
    p.send("Seviye " + profil.seviye + ", altın " + profil.altin);
}
```

```ipucu
`return JSON.parse(yazi);` satırını `try` içine al. `catch` içinde üç iş var: kopyala, günlüğe yaz, varsayılanı döndür.
```

```denetim
dene("Ham yazı saklandı", function (d) { var ham = "{\"seviye\":42,\"altin\":900"; d.calistir(); d.olsun(d.oyuncu.getStates().getString("profil_bozuk") === ham, "profil_bozuk sayfasında eski yazı yok: 42. seviye sonsuza kadar silindi."); d.olsun(d.kayit("error").length > 0, "Günlükte error kaydı yok; bunu kimse bilmeyecek."); }, { defter: { profil: "{\"seviye\":42,\"altin\":900" } });
dene("Oyuncu yine de oynuyor", function (d) { d.calistir(); d.olsun(d.gordu("seviye 1, altin 10"), "\"" + d.sonMesaj() + "\" yazdı."); }, { defter: { profil: "{\"seviye\":42" } });
dene("Sağlam kayda dokunulmuyor", function (d) { d.calistir(); d.olsun(d.gordu("seviye 5, altin 30") && !d.oyuncu.getStates().has("profil_bozuk") && !d.kayit().length, "Sağlam kayıtta \"" + d.sonMesaj() + "\" yazdı ya da gereksiz yedek alındı."); }, { defter: { profil: "{\"seviye\":5,\"altin\":20}" } });
dene("Günlükte tek satır", function (d) { d.calistir(); var n = d.kayit("error").length; d.olsun(n === 1, "Bir bozuk kayıt için günlüğe " + n + " error satırı düştü. Bir tane yeter."); }, { defter: { profil: "{\"seviye\":42" } });
```

## Bozuk ama okunuyor
`JSON.parse("null")` ve `JSON.parse("5")` hata vermez. O zaman `profil.altin` satırında ne olur?

```secenek
- [ ] Sorun olmaz, JSON.parse zaten denetledi. :: JSON.parse yalnız yazım kurallarına bakar. "5" kusursuz bir JSON'dur ama profil değildir.
- [x] `null` için hata çıkar, 5 için `undefined` gelir ve hesap NaN olur. :: Doğru. Yazımı doğru olan her şey profil değildir. `if (!k || typeof k !== "object") throw new Error("profil nesne değil");` satırı ikisini de aynı catch bloğuna yollar.
- [ ] İkisinde de `altin` 0 olur. :: Olmayan alan 0 değil `undefined` verir. undefined + 10 ise NaN'dır.
```

## Son sağlam kopya
ortam: {"taze": "kod", "defterGoster": true, "defter": {"profil": "{\"seviye\":42", "profil_onceki": "{\"seviye\":41,\"altin\":850}"}}
bravo: Oyuncu altı ay yerine on dakika kaybetti.

Daha iyisi mümkün: her başarılı yazmadan önce **eskisini** ikinci sayfada tut. Asıl kayıt bozulursa bir önceki sağlam kopyaya dönersin.

Yazarken sıra önemlidir: önce şu anki sağlam yazı `profil_onceki` sayfasına, sonra yenisi `profil` sayfasına.

```gorev
`cozumle(yazi)` sağlam bir nesne ya da `null` döndürüyor. `profilOku`: önce `profil`, o olmazsa `profil_onceki`, o da olmazsa varsayılan. `profilYaz`: şu anki `profil` sağlamsa onu `profil_onceki` sayfasına kopyalayıp yeni kaydı yazsın.
```

```baslangic
function cozumle(yazi)
{
    try
    {
        var k = JSON.parse(yazi);

        return k && typeof k === "object" ? k : null;
    }
    catch (e)
    {
        return null;
    }
}

function profilOku(p)
{
    var s = p.getStates();

    return cozumle(s.getString("profil"));
}

function profilYaz(p, profil)
{
    p.getStates().setString("profil", JSON.stringify(profil));
}

function main(c)
{
    var p = c.getSubject(),
        profil = profilOku(p);

    profil.altin += 10;
    profilYaz(p, profil);
    p.send("Seviye " + profil.seviye + ", altın " + profil.altin);
}
```

```cozum
function cozumle(yazi)
{
    try
    {
        var k = JSON.parse(yazi);

        return k && typeof k === "object" ? k : null;
    }
    catch (e)
    {
        return null;
    }
}

function profilOku(p)
{
    var s = p.getStates();

    return cozumle(s.getString("profil")) || cozumle(s.getString("profil_onceki")) || { seviye: 1, altin: 0 };
}

function profilYaz(p, profil)
{
    var s = p.getStates(),
        eski = s.getString("profil");

    if (cozumle(eski)) s.setString("profil_onceki", eski);

    s.setString("profil", JSON.stringify(profil));
}

function main(c)
{
    var p = c.getSubject(),
        profil = profilOku(p);

    profil.altin += 10;
    profilYaz(p, profil);
    p.send("Seviye " + profil.seviye + ", altın " + profil.altin);
}
```

```ipucu
Okuma tek satır olabilir: `return cozumle(...) || cozumle(...) || { seviye: 1, altin: 0 };` Burada `||` güvenlidir, çünkü sağlam nesne hiçbir zaman "boş gibi" sayılmaz.
```

```ipucu
Yazarken eskiyi al, `if (cozumle(eski)) s.setString("profil_onceki", eski);`, sonra yenisini yaz. Bozuk yazıyı yedeğin üstüne koyma.
```

```denetim
dene("Bozulunca yedekten dönüyor", function (d) { d.calistir(); d.olsun(d.gordu("seviye 41, altin 860"), "\"" + d.sonMesaj() + "\" yazdı. Yedekte seviye 41, altın 850 vardı."); }, { defter: { profil: "{\"seviye\":42", profil_onceki: "{\"seviye\":41,\"altin\":850}" } });
dene("Bozuk yazı yedeği ezmiyor", function (d) { d.calistir(); var y = d.oyuncu.getStates().getString("profil_onceki"); d.olsun(/41/.test(y), "Yedek sayfasında artık \"" + y + "\" yazıyor."); }, { defter: { profil: "{\"seviye\":42", profil_onceki: "{\"seviye\":41,\"altin\":850}" } });
dene("Her yazmada bir önceki saklanıyor", function (d) { d.calistir(); d.calistir(); var s = d.oyuncu.getStates(); function altin(ad) { try { return JSON.parse(s.getString(ad)).altin; } catch (e) { return null; } } d.olsun(altin("profil") === 40 && altin("profil_onceki") === 30, "20 altınla başlayıp iki kez çalışınca profil 40, profil_onceki 30 olmalı."); }, { defter: { profil: "{\"seviye\":5,\"altin\":20}" } });
dene("Hiç kaydı olmayan", function (d) { d.calistir(); d.olsun(d.gordu("seviye 1, altin 10"), "\"" + d.sonMesaj() + "\" yazdı."); }, { defter: {} });
```

## Son

- Bozuk kaydın üstüne asla yazma; ham halini ayrı sayfaya koy.
- Yazımı doğru olan her JSON senin verin değildir: nesne mi diye bak.
- Her yazmada bir önceki sağlam kopyayı tut.

Mappet'in kendisi de dünya klasöründe dosya tutar ve sunucunun yedeği hepsinden önemlidir. Buradaki kopya, günlük kazalar içindir; yangın için değil.
