# Fonksiyonun sözleşmesi
slug: sozlesme
seviye: zor
bolum: Hata yönetimi
sure: 5
simge: writable_book
ozet: Yanlış bilgiyi kapıda durdur; hatayı doğduğu yerde, anlaşılır biçimde fırlat.
hedef: Kendi hata mesajlarını yazacak ve bir hatayı beş dakikada değil beş saniyede bulacaksın.

Bir oyuncunun bakiyesi `NaN` olmuş. NaN "sayı değil" demektir ve bulaşıcıdır: NaN + 10 yine NaN eder. Ama **hangi** satır yazdı onu? On scriptin herhangi biri olabilir, dün de olmuş olabilir.

Sorun şu: yanlış bilgi girdiğinde kimse ses çıkarmadı. Usta fonksiyon bir **sözleşme** yapar: "Bana pozitif sayı ver. Vermezsen çalışmam ve nedenini söylerim."

## Yüksek sesle reddet
bravo: Hata artık kendi satırını ve sebebini söylüyor. Bakiye de temiz kaldı.

Kendi hatanı `throw` ile fırlatırsın:

```javascript
throw new Error("paraVer: miktar pozitif sayı olmalı, gelen: " + n);
```

İyi hata mesajı üç şey söyler: **nerede**, **ne bekliyordum**, **ne geldi**.

`Number.isInteger` ES6'dır, burada yok. `!(n > 0)` ise kısa ve güçlüdür: eksi, sıfır, `undefined`, yazı, NaN hepsi bu süzgece takılır. Çünkü NaN ile yapılan her karşılaştırma yanlıştır.

```gorev
`paraVer(p, n)` pozitif sayı gelmezse hata fırlatsın. Mesajda `paraVer` ve gelen değer geçsin. Doğru sayıda eskisi gibi çalışsın.
```

```baslangic
function paraVer(p, n)
{
    var s = p.getStates();

    s.setNumber("altin", s.getNumber("altin") + n);
}

function main(c)
{
    var p = c.getSubject();

    paraVer(p, 20);
    p.send("§6Altın: §f" + p.getStates().getNumber("altin"));
}
```

```cozum
function paraVer(p, n)
{
    if (!(n > 0) || typeof n !== "number")
    {
        throw new Error("paraVer: miktar pozitif sayı olmalı, gelen: " + n);
    }

    var s = p.getStates();

    s.setNumber("altin", s.getNumber("altin") + n);
}

function main(c)
{
    var p = c.getSubject();

    paraVer(p, 20);
    p.send("§6Altın: §f" + p.getStates().getNumber("altin"));
}
```

```ipucu
Denetim en üstte: `if (!(n > 0)) { throw new Error("paraVer: ... gelen: " + n); }`
```

```ipucu
`"5"` yazısı da 0'dan büyüktür ama toplamada yapışır. `typeof n !== "number"` onu da yakalar.
```

```denetim
function dener(d, v) { try { d.ortam.script.degisken("paraVer")(d.oyuncu, v); return null; } catch (e) { if (e.denetim) throw e; return String(e.message); } }
dene("Doğru sayı çalışıyor", function (d) { d.calistir(); d.olsun(d.gordu("altin: 30"), "10 altına 20 eklenince \"" + d.sonMesaj() + "\" yazdı."); }, { defter: { altin: 10 } });
dene("Eksi, boş ve yazı reddediliyor", function (d) {
  [[-5, "-5"], [undefined, "undefined"], [NaN, "NaN"], ["5", "\"5\" yazısı"], [0, "0"]].forEach(function (x) { d.olsun(dener(d, x[0]) !== null, "paraVer(p, " + x[1] + ") hata fırlatmadı."); });
  d.olsun(d.oyuncu.getStates().getNumber("altin") === 10, "Reddedilen değerler bakiyeyi değiştirmiş: " + d.oyuncu.getStates().getNumber("altin"));
}, { defter: { altin: 10 } });
dene("Mesaj işe yarıyor", function (d) { var m = dener(d, -5) || ""; d.olsun(/paraVer/.test(m) && /-5/.test(m), "Hata mesajı: \"" + m + "\". İçinde fonksiyonun adı ve gelen değer geçmeli."); });
dene("Hatayı kapıda sen fırlatıyorsun", function (d) { [undefined, NaN, "5"].forEach(function (v) { var m = dener(d, v); d.olsun(m !== null && /paraVer/.test(m), "paraVer(p, " + (typeof v === "string" ? "\"5\"" : v) + ") senin hatanı fırlatmadı" + (m ? ", gelen: " + m : "") + ". Şart: !(n > 0) || typeof n !== \"number\""); }); }, { defter: { altin: 10 } });
```

## Hata mı, cevap mı
`harca(p, 30)` çağrıldı ama oyuncunun 12 altını var. Bu durumda fonksiyon ne yapmalı?

```secenek
- [ ] `throw new Error("altın yetersiz")` :: Altının yetmemesi olağan bir durumdur, her gün yüz kez olur. Olağan durumları hatayla anlatırsan çağıran herkes try yazmak zorunda kalır.
- [x] `return false;` :: Doğru. Beklenen "olmadı"lar cevapla anlatılır. Hata ise "bu kod yanlış çağrılmış" demektir: harca(p, undefined) gibi.
- [ ] Hiçbir şey yapmadan bitmeli. :: Çağıran, paranın düşüp düşmediğini bilemez ve kılıcı bedavaya verir.
```

## Sınırda karşıla
ortam: {"tetik": "sohbet", "mesaj": "!bagis on", "defter": {"altin": 50}, "defterGoster": true}
bravo: İçeride sert, dışarıda nazik. Hata oyuncunun yüzünde patlamadı.

Fonksiyonlar içeride hata fırlatırsa onları **sınırda**, yani `main` içinde karşılarsın. Oyuncunun yazdığı bilgi de sınırdan girer; en ucuz denetim yeri orasıdır.

```gorev
`main` içindeki çağrıyı `try` ile sar. Hata çıkarsa oyuncuya `Kullanım: !bagis <sayı>` yaz, `e.message` yazısını `warning` olarak günlüğe koy.
```

```baslangic
function bagisYap(p, n)
{
    var s = p.getStates();

    if (!(n > 0)) throw new Error("bagisYap: miktar pozitif sayı olmalı, gelen: " + n);
    if (s.getNumber("altin") < n) return false;

    s.add("altin", -n);

    return true;
}

function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).trim().split(" ");

    if (parca[0] !== "!bagis") return;

    c.cancel();

    if (bagisYap(p, Number(parca[1]))) p.send("§aTeşekkürler!");
    else p.send("§cAltının yetmiyor.");
}
```

```cozum
function bagisYap(p, n)
{
    var s = p.getStates();

    if (!(n > 0)) throw new Error("bagisYap: miktar pozitif sayı olmalı, gelen: " + n);
    if (s.getNumber("altin") < n) return false;

    s.add("altin", -n);

    return true;
}

function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).trim().split(" ");

    if (parca[0] !== "!bagis") return;

    c.cancel();

    try
    {
        if (bagisYap(p, Number(parca[1]))) p.send("§aTeşekkürler!");
        else p.send("§cAltının yetmiyor.");
    }
    catch (e)
    {
        p.send("§cKullanım: !bagis <sayı>");
        mappet.getLogger().warning(e.message);
    }
}
```

```ipucu
`try` bloğuna `if` ve `else` satırlarını birlikte al. `catch (e)` içinde iki satır var: oyuncuya kullanım, günlüğe `e.message`.
```

```denetim
dene("Bozuk yazıda kullanım", function (d) { d.yaz("!bagis on"); d.olsun(d.gordu("kullanim: !bagis"), "\"!bagis on\" yazınca \"" + d.sonMesaj() + "\" yazdı."); d.olsun(d.kayit("warning").length === 1, "Hata mesajı günlüğe warning olarak yazılmalı."); }, { defter: { altin: 50 } });
dene("Doğru yazıda bağış", function (d) { d.yaz("!bagis 20"); d.olsun(d.gordu("tesekkurler") && d.oyuncu.getStates().getNumber("altin") === 30, "\"!bagis 20\" sonrası altın " + d.oyuncu.getStates().getNumber("altin") + ", mesaj \"" + d.sonMesaj() + "\"."); }, { defter: { altin: 50 } });
dene("Yetmezse nazik cevap", function (d) { d.yaz("!bagis 900"); d.olsun(d.gordu("yetmiyor") && !d.kayit().length, "Paranın yetmemesi hata değildir; günlüğe bir şey yazılmamalı."); }, { defter: { altin: 50 } });
```

## Son

- Yanlış bilgi kapıda dursun: denetle, `throw new Error(...)`.
- Mesaj: nerede, ne bekledim, ne geldi.
- Olağan "olmadı" için `return false`, yanlış çağrı için hata.
- Hataları sınırda karşıla: oyuncuya kısa, günlüğe ayrıntılı.
