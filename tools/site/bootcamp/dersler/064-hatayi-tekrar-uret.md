# Hatayı tekrar üret
slug: hatayi-tekrar-uret
seviye: zor
bolum: Hata ayıklama yöntemi
sure: 5
simge: bone
ozet: "Bazen çalışmıyor" ile işe başlanmaz. Önce hatayı istediğin an çıkarabilir hale gel.
hedef: Belirsiz bir şikâyeti, her seferinde aynı sonucu veren küçük bir denemeye çevireceksin.

Bir oyuncu yazdı: "Günlük ödül bazen çalışmıyor." Kodu açıp bir şeyler değiştirmeye başlarsan iki sorunun olur: neyi düzelttiğini bilemezsin, düzelip düzelmediğini de bilemezsin.

Profesyoneller hep aynı sırayı izler:

1. **Tekrar üret**: hatayı istediğin an çıkar.
2. **Küçült**: gereken en az şeye indir.
3. **Tahmin et ve ölç**: nedenini kanıtla.
4. **Düzelt** ve 1. adımdaki denemeyi yeniden yap.

Bu derste ilk adım var. En çok atlanan da odur.

## Doğru soruyu sor
"Günlük ödül bazen çalışmıyor" diyen oyuncuya ilk ne sorarsın?

```secenek
- [ ] "Sunucuya yeniden girmeyi denedin mi?" :: Belki o an düzelir ama nedenini öğrenmezsin. Yarın yine gelir.
- [x] "Tam olarak ne yaptın, ne bekliyordun, ne oldu? Üstünde ne vardı?" :: Doğru. Üç cevap bir araya gelince hatayı kendin çıkarabilirsin. "Bazen" sözcüğü çoğu zaman "henüz bilmediğim bir şart varsa" demektir.
- [ ] "Hangi sürümü kullanıyorsun?" :: İşe yarayabilir ama ilk soru değil. Önce ne olduğunu bilmelisin.
```

## Şartı bul
ortam: {"defterGoster": true, "defter": {"altin": 100}, "elde": "stick"}
bravo: Hatayı istediğin an çıkarabiliyorsun. İşin yarısı bitti.

Oyuncu şunu yazdı: "Ödülü aldım ama kılıcım gelmedi. Arkadaşımınki geldi." İkisi arasındaki fark ne? Koda bak: kılıç, `odul` içindeki `if` şartına bağlı, mesaj değil.

Aşağıdaki `hazirla` fonksiyonu denemenin başlangıcını kurar. Hatayı çıkaracak durumu oraya yaz. `odul` fonksiyonuna **dokunma**; henüz düzeltmiyoruz.

```gorev
`hazirla(p)` içinde oyuncuyu öyle bir duruma getir ki ödül mesajı çıksın ama kılıç gelmesin.
```

```baslangic
function odul(p)
{
    if (p.getStates().getNumber("altin") > 0 && p.getMainItem().isEmpty())
    {
        p.setMainItem(mappet.createItem("minecraft:iron_sword", 1));
    }

    p.send("§aGünlük ödülün verildi!");
}

function hazirla(p)
{
    // Hatayı çıkaran durumu buraya kur
}

function main(c)
{
    var p = c.getSubject();

    p.setMainItem(mappet.createItem("minecraft:air", 1));
    p.getStates().setNumber("altin", 100);

    hazirla(p);
    odul(p);
}
```

```cozum
function odul(p)
{
    if (p.getStates().getNumber("altin") > 0 && p.getMainItem().isEmpty())
    {
        p.setMainItem(mappet.createItem("minecraft:iron_sword", 1));
    }

    p.send("§aGünlük ödülün verildi!");
}

function hazirla(p)
{
    p.setMainItem(mappet.createItem("minecraft:stick", 1));
}

function main(c)
{
    var p = c.getSubject();

    p.setMainItem(mappet.createItem("minecraft:air", 1));
    p.getStates().setNumber("altin", 100);

    hazirla(p);
    odul(p);
}
```

```baska
function odul(p)
{
    if (p.getStates().getNumber("altin") > 0 && p.getMainItem().isEmpty())
    {
        p.setMainItem(mappet.createItem("minecraft:iron_sword", 1));
    }

    p.send("§aGünlük ödülün verildi!");
}

function hazirla(p)
{
    p.getStates().setNumber("altin", 0);
}

function main(c)
{
    var p = c.getSubject();

    p.setMainItem(mappet.createItem("minecraft:air", 1));
    p.getStates().setNumber("altin", 100);

    hazirla(p);
    odul(p);
}
```

```ipucu
Kılıç iki şartla geliyor: altın 0'dan büyük **ve** el boş. İkisinden birini boz.
```

```ipucu
Örneğin eline bir sopa ver: `p.setMainItem(mappet.createItem("minecraft:stick", 1));`
```

```denetim
dene("Mesaj var, kılıç yok", function (d) { d.calistir(); d.olsun(d.gordu("odulun verildi"), "Ödül mesajı çıkmalı."); d.olsun(d.esya("iron_sword") === 0, "Kılıç geldi: bu durumda hata çıkmıyor. Hangi şartlarda gelmez?"); });
dene("Her seferinde aynı", function (d) { for (var i = 0; i < 3; i++) d.calistir(); d.olsun(d.esya("iron_sword") === 0, "Üç denemeden birinde kılıç geldi. Tekrar üretim her seferinde aynı sonucu vermeli."); });
dene("odul fonksiyonu aynı", function (d, kod) { d.olsun(/getNumber\("altin"\)\s*>\s*0\s*&&\s*p\.getMainItem\(\)\.isEmpty\(\)/.test(kod.metin), "odul fonksiyonunu değiştirme. Önce hatayı çıkar, sonra düzeltirsin."); });
dene("Durumu hazirla kuruyor", function (d) { var p = d.oyuncu; for (var i = 0; i < 10; i++) { d.bosalt(); p.getStates().setNumber("altin", 100); d.fonk("hazirla", p); d.fonk("odul", p); d.olsun(d.esya("iron_sword") === 0, "Eli boş ve 100 altını olan oyuncuda önce hazirla(p), sonra odul(p) çalıştı ve kılıç geldi. Hatayı çıkaran durum her seferinde hazirla içinde kurulmalı."); } });
```

## Düzelt ve aynı denemeyi yap
ortam: {"elde": "stick"}
bravo: Aynı deneme şimdi geçiyor. "Düzeldi galiba" değil, düzeldi.

Artık elinde bir ölçüt var: "elinde sopa varken ödül alınınca kılıç da gelmeli." Düzeltmenin doğru olduğunu bu deneme söyler, içindeki his değil.

```gorev
`odul` fonksiyonunu düzelt: el doluysa kılıç envantere gelsin (`p.giveItem`), eldeki eşya yerinde kalsın. El boşsa eline gelsin. Altın şartını kaldır; ödülle ilgisi yok.
```

```baslangic
function odul(p)
{
    if (p.getStates().getNumber("altin") > 0 && p.getMainItem().isEmpty())
    {
        p.setMainItem(mappet.createItem("minecraft:iron_sword", 1));
    }

    p.send("§aGünlük ödülün verildi!");
}

function main(c)
{
    odul(c.getSubject());
}
```

```cozum
function odul(p)
{
    var kilic = mappet.createItem("minecraft:iron_sword", 1);

    if (p.getMainItem().isEmpty()) p.setMainItem(kilic);
    else p.giveItem(kilic);

    p.send("§aGünlük ödülün verildi!");
}

function main(c)
{
    odul(c.getSubject());
}
```

```baska
function odul(p)
{
    p.giveItem(mappet.createItem("minecraft:iron_sword", 1));
    p.send("§aGünlük ödülün verildi!");
}

function main(c)
{
    odul(c.getSubject());
}
```

```ipucu
Kılıcı önce kutuya koy, sonra karar ver: el boşsa `setMainItem`, değilse `giveItem`.
```

```denetim
dene("Eli doluyken de geliyor", function (d) { d.calistir(); d.olsun(d.esya("iron_sword") === 1, "Elinde sopa olan oyuncuya kılıç gelmedi. Kılıç sayısı: " + d.esya("iron_sword")); d.olsun(d.esya("stick") >= 1, "Oyuncunun elindeki eşya kayboldu."); }, { defter: { altin: 100 }, elde: "stick" });
dene("Altını olmayana da geliyor", function (d) { d.calistir(); d.olsun(d.esya("iron_sword") === 1, "Altını olmayan oyuncuya kılıç gelmedi."); }, { elde: "stick" });
dene("El boşsa eline geliyor", function (d) { d.bosalt(); d.calistir(); d.olsun(d.oyuncu.getMainItem().getItem().getId() === "minecraft:iron_sword", "Eli boş oyuncunun kılıcı eline gelmedi. El boşsa p.setMainItem(kilic)."); d.olsun(d.esya("iron_sword") === 1, "Eli boş oyuncuya " + d.esya("iron_sword") + " kılıç geldi, bir tane olmalı."); }, { elde: null });
dene("Ödül mesajı duruyor", function (d) { d.calistir(); d.olsun(d.gordu("odulun verildi"), "Kılıç geldi ama ödül mesajı kaybolmuş. Son satır yerinde kalsın."); }, { elde: "stick" });
```

## Son

- Üç soru: ne yaptın, ne bekliyordun, ne oldu?
- "Bazen" demek "bilmediğim bir şart var" demektir. İki oyuncu arasındaki farkı ara.
- Önce hatayı istediğin an çıkar, sonra düzelt, sonra **aynı** denemeyi yeniden yap.

Hatayı çıkaran durumu scriptin içinde küçük bir `hazirla` fonksiyonu olarak tutmak, bir ay sonra aynı hata dönünce seni saatlerden kurtarır.
