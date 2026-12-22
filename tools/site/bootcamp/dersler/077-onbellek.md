# Önbellek
slug: onbellek
seviye: zor
bolum: Performans
sure: 5
simge: ender_eye
ozet: Aynı soruyu saniyede yirmi kez hesaplama. Cevabı sakla, eskiyince yenile.
hedef: Pahalı bir hesabı saklayacak ve ne zaman tazeleneceğine sen karar vereceksin.

`!top` komutu bütün oyuncuların puanını toplayıp sıralıyor. Beş kişi art arda yazarsa aynı sıralama beş kez yapılıyor. Oysa cevap iki saniye önceki ile aynı.

**Önbellek** hesaplanmış cevabı bir kutuda tutmaktır. Zor yanı saklamak değil, **ne zaman atacağını** bilmektir.

## Süreli önbellek
ortam: {"ad": "Oyuncu", "tetik": "sohbet", "mesaj": "!top", "oyuncular": ["Ece", "Can", "Naz"], "defter": {"puan": 12}}
bravo: İlk soran hesaplattı, beş saniye boyunca herkes hazır cevabı aldı.

En kolay kural süredir: "Beş saniyeden eskiyse yeniden hesapla." Script yüklü kaldığı sürece fonksiyonların **dışındaki** kutular değerini korur, önbellek de orada durur.

```gorev
`siralama(c)` son hesabın üstünden 5000 ms geçmediyse saklı `liste` kutusunu döndürsün. Geçtiyse `hesapla(c)` çağırıp hem listeyi hem zamanı yenilesin.
```

```baslangic
var SURE = 5000,
    liste = null,
    zaman = 0;

function hesapla(c)
{
    var l = c.getServer().getAllPlayers(),
        sonuc = [];

    for (var i = 0; i < l.length; i++)
    {
        sonuc.push({ ad: l[i].getName(), puan: l[i].getStates().getNumber("puan") });
    }

    sonuc.sort(function (a, b) { return b.puan - a.puan; });

    return sonuc;
}

function siralama(c)
{
    return hesapla(c);
}

function main(c)
{
    var p = c.getSubject();

    if (String(c.getValue("message")) !== "!top") return;

    c.cancel();

    var s = siralama(c);

    for (var i = 0; i < s.length && i < 3; i++)
    {
        p.send("§6" + (i + 1) + ". §f" + s[i].ad + " §7" + s[i].puan);
    }
}
```

```cozum
var SURE = 5000,
    liste = null,
    zaman = 0;

function hesapla(c)
{
    var l = c.getServer().getAllPlayers(),
        sonuc = [];

    for (var i = 0; i < l.length; i++)
    {
        sonuc.push({ ad: l[i].getName(), puan: l[i].getStates().getNumber("puan") });
    }

    sonuc.sort(function (a, b) { return b.puan - a.puan; });

    return sonuc;
}

function siralama(c)
{
    if (!liste || Date.now() - zaman >= SURE)
    {
        liste = hesapla(c);
        zaman = Date.now();
    }

    return liste;
}

function main(c)
{
    var p = c.getSubject();

    if (String(c.getValue("message")) !== "!top") return;

    c.cancel();

    var s = siralama(c);

    for (var i = 0; i < s.length && i < 3; i++)
    {
        p.send("§6" + (i + 1) + ". §f" + s[i].ad + " §7" + s[i].puan);
    }
}
```

```ipucu
Şart: `if (!liste || Date.now() - zaman >= SURE)`. Doğruysa iki kutuyu da yenile.
```

```ipucu
Fonksiyon her durumda `return liste;` ile bitsin.
```

```denetim
dene("Beş istek, tek hesap", function (d) { for (var i = 0; i < 5; i++) d.yaz("!top"); d.olsun(d.cagri("getAllPlayers") === 1, "Art arda beş !top için liste " + d.cagri("getAllPlayers") + " kez hesaplandı."); d.olsun(d.gordu("oyuncu 12"), "Sıralamada oyuncu 12 puanla görünmüyor: " + d.sonMesaj()); }, { defter: { puan: 12 } });
dene("Beş saniye sonra yenileniyor", function (d) { d.yaz("!top"); d.oyuncu.getStates().setNumber("puan", 99); d.bekle(110); d.temizle(); d.yaz("!top"); d.olsun(d.gordu("99"), "Puan 99 oldu, 5,5 saniye sonra hâlâ eski sıralama geliyor."); d.olsun(d.cagri("getAllPlayers") === 2, "İki hesap beklenirken " + d.cagri("getAllPlayers") + " hesap yapıldı."); }, { defter: { puan: 12 } });
dene("Beş saniye dolmadan eskisi geliyor", function (d) { d.yaz("!top"); d.bekle(90); d.yaz("!top"); d.olsun(d.cagri("getAllPlayers") === 1, "4,5 saniye sonra liste yeniden hesaplandı. Beklenen süre 5000 ms."); }, { defter: { puan: 12 } });
```

## Bayat bilgi nerede yakar?
Beş saniye eski olabilecek bir bilgi hangi işte **kabul edilemez**?

```secenek
- [ ] Sıralama tablosunda ikinci oyuncunun puanı. :: Beş saniye geç güncellense kimse fark etmez. Önbellek için ideal yer.
- [ ] Tabeladaki "çevrimiçi oyuncu" sayısı. :: Biraz geriden gelmesi zararsızdır.
- [x] Satın almadan hemen önce bakılan bakiye. :: Doğru. Oyuncu beş saniye içinde parasını harcamış olabilir ve eski bakiyeyle ikinci kez alır. Karar verirken her zaman taze oku.
```

## Değişince at
ortam: {"taze": "kod", "defter": {"seviye": 3}, "defterGoster": true}
bravo: Hem hızlı hem hiç bayat değil. Tek kapı olmasa bu mümkün olmazdı.

İkinci kural süre değil **olaydır**: "Bilgi değiştiği an önbelleği boşalt." Bunun için bilginin tek kapıdan değişmesi gerekir; o kapıya bir satır eklersin.

`gucHesapla` çok iş yapıyor ve sonucu yalnız seviye değişince değişiyor. Her oyuncunun sonucu ayrı olduğu için önbellek bir kutu değil, adı anahtar olan bir **nesne**.

```gorev
`guc(p)`: `hazir[ad]` varsa onu döndürsün, yoksa `gucHesapla(p)` çağırıp saklasın. `seviyeVer(p)` seviyeyi artırdıktan sonra o oyuncunun saklı sonucunu `delete` ile silsin.
```

```baslangic
var hazir = {},
    hesapSayisi = 0;

function gucHesapla(p)
{
    hesapSayisi++;

    return 10 + p.getStates().getNumber("seviye") * 5;
}

function guc(p)
{
    return gucHesapla(p);
}

function seviyeVer(p)
{
    p.getStates().add("seviye", 1);
}

function main(c)
{
    var p = c.getSubject();

    guc(p);
    guc(p);
    p.send("Güç: " + guc(p));
    seviyeVer(p);
    p.send("Yeni güç: " + guc(p) + ", hesap: " + hesapSayisi);
}
```

```cozum
var hazir = {},
    hesapSayisi = 0;

function gucHesapla(p)
{
    hesapSayisi++;

    return 10 + p.getStates().getNumber("seviye") * 5;
}

function guc(p)
{
    var ad = p.getName();

    if (hazir[ad] === undefined) hazir[ad] = gucHesapla(p);

    return hazir[ad];
}

function seviyeVer(p)
{
    p.getStates().add("seviye", 1);
    delete hazir[p.getName()];
}

function main(c)
{
    var p = c.getSubject();

    guc(p);
    guc(p);
    p.send("Güç: " + guc(p));
    seviyeVer(p);
    p.send("Yeni güç: " + guc(p) + ", hesap: " + hesapSayisi);
}
```

```ipucu
`if (hazir[ad] === undefined) hazir[ad] = gucHesapla(p);` ve altında `return hazir[ad];`
```

```ipucu
`seviyeVer` içine tek satır: `delete hazir[p.getName()];`
```

```denetim
dene("Üç soru, tek hesap", function (d) { d.calistir(); d.olsun(d.gordu("guc: 25") && d.gordu("yeni guc: 30"), "Sohbette: " + d.sohbet().join(" | ") + ". Önce 25, seviye artınca 30 olmalı."); d.olsun(d.gordu("hesap: 2"), "Toplam 2 hesap yeter (biri seviyeden önce, biri sonra); \"" + d.sonMesaj() + "\" yazdı."); }, { defter: { seviye: 3 } });
dene("Oyuncular karışmıyor", function (d) { var e = d.baskasi("Ece"); e.getStates().setNumber("seviye", 10); d.olsun(d.fonk("guc", d.oyuncu) === 25 && d.fonk("guc", e) === 60, "Ece'nin gücü ile senin gücün karıştı. Anahtar olarak oyuncunun adını kullan."); }, { defter: { seviye: 3 } });
```

## Son

- Önbellek: cevabı sakla, bir kuralla at.
- Süre kuralı kolaydır ama biraz bayat kalır. Olay kuralı tazedir ama tek kapı ister.
- Para, izin, eşya sayısı gibi **karar** bilgisini önbellekten okuma.

Çıkan oyuncuların kayıtları nesnede birikir. Uzun süre açık kalan sunucuda `player_logged_out` tetikleyicisinde `delete hazir[ad]` satırını da çalıştır.
