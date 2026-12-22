# Çift ödeme
slug: cift-odeme
seviye: zor
bolum: Güvenlik
sure: 5
simge: gold_nugget
ozet: Aynı istek iki kez gelirse iki kez ödeme. Önce işaretle, sonra ver.
hedef: Hızlı basan, kendine para yollayan ve aynı ödülü iki kapıdan isteyen oyuncuya karşı sağlam bir ödeme yazacaksın.

Sunucudaki para neredeyse hiç "hile programıyla" çoğalmaz. Çoğu zaman çok daha basittir: oyuncu düğmeye **iki kez** basar.

Senin kodun "aldı mı?" diye sorar, ödülü verir, sonra "aldı" diye yazar. Soru ile yazma arasında zaman varsa ikinci basış da "almadı" cevabını görür.

## Önce işaretle
ortam: {"taze": "kod", "defterGoster": true}
bravo: On kez de bassa bir kılıç. Kapı artık girerken kapanıyor.

Sandık 2 saniyelik bir açılış sesinden sonra ödül veriyor. Çalıştır düğmesine hızlıca iki kez bas ve gör.

```gorev
`sandik_alindi` sayfası ödül verilirken değil, daha soru geçilir geçilmez yazılsın.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        s = p.getStates();

    if (s.has("sandik_alindi"))
    {
        p.send("§cBu sandığı zaten açtın.");
        return;
    }

    p.send("§eSandık açılıyor...");

    c.scheduleScript(40, function (c2)
    {
        p.giveItem(mappet.createItem("minecraft:diamond_sword", 1));
        s.setNumber("sandik_alindi", 1);
        p.send("§aKılıcını al!");
    });
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        s = p.getStates();

    if (s.has("sandik_alindi"))
    {
        p.send("§cBu sandığı zaten açtın.");
        return;
    }

    s.setNumber("sandik_alindi", 1);
    p.send("§eSandık açılıyor...");

    c.scheduleScript(40, function (c2)
    {
        p.giveItem(mappet.createItem("minecraft:diamond_sword", 1));
        p.send("§aKılıcını al!");
    });
}
```

```ipucu
`s.setNumber("sandik_alindi", 1);` satırını zamanlanan fonksiyondan çıkar, `if` bloğunun hemen altına koy.
```

```denetim
dene("Beş basış, bir kılıç", function (d) { for (var i = 0; i < 5; i++) d.calistir(); d.bekle(50); d.olsun(d.esya("diamond_sword") === 1, "Beş kez basınca " + d.esya("diamond_sword") + " kılıç geldi."); });
dene("Sonradan da açılmıyor", function (d) { d.calistir(); d.bekle(50); d.calistir(); d.bekle(50); d.olsun(d.esya("diamond_sword") === 1 && d.gordu("zaten actin"), "Sandık ikinci kez açıldı ya da oyuncuya söylenmedi."); });
```

## Ya ödül verilemezse?
Önce işaretleyip sonra veriyorsun. Tam arada sunucu kapandı: oyuncu işaretli ama kılıcı yok. Hangi yol daha doğru?

```secenek
- [ ] O zaman sonra işaretleyelim. :: Bu sefer çift ödeme geri gelir. Hangi hatanın daha ucuz olduğunu seçiyorsun.
- [x] Önce işaretle; işarete "hazırlanıyor" yaz, verince "verildi" yap. Girişte "hazırlanıyor" kalanları tamamla. :: Doğru. İki ayrı durum iki ayrı sayı: 1 hazırlanıyor, 2 verildi. Yarım kalan hem belli olur hem iki kez ödenmez.
- [ ] Fark etmez, oyuncu yöneticiye yazar. :: Yönetici de günlükte bir iz bulamazsa oyuncuya inanmaktan başka çaresi kalmaz.
```

## Kendine para yollama
ortam: {"taze": "kod", "tetik": "sohbet", "mesaj": "!gonder Oyuncu 30", "oyuncular": ["Ece"], "defter": {"altin": 100}, "defterGoster": true}
bravo: Kendine yollayan para basamıyor. Toplam hep aynı.

Bu transfer kodu iki bakiyeyi okuyor, sonra ikisini yazıyor. Ece'ye yollayınca kusursuz. **Kendine** yollayınca ne olur? İki bakiye de aynı sayfadır; son yazılan kazanır.

Çalıştır: 30 altını kendine yolla.

```gorev
Oyuncu kendine yollayamasın (`Kendine yollayamazsın.`). Yazarken de okuduğun eski sayıyı değil `add` kullan. `isSame` iki varlığın aynı kişi olup olmadığını söyler.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!gonder") return;

    c.cancel();

    var hedef = c.getServer().getPlayer(parca[1] || ""),
        n = Number(parca[2]);

    if (!hedef) { p.send("§cBöyle bir oyuncu yok."); return; }
    if (!(n >= 1) || n % 1 !== 0) { p.send("§cMiktar tam sayı olmalı."); return; }

    var benim = p.getStates().getNumber("altin"),
        onun = hedef.getStates().getNumber("altin");

    if (benim < n) { p.send("§cAltının yetmiyor."); return; }

    p.getStates().setNumber("altin", benim - n);
    hedef.getStates().setNumber("altin", onun + n);
    p.send("§aGitti! Kalan: §f" + p.getStates().getNumber("altin"));
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        parca = String(c.getValue("message")).split(" ");

    if (parca[0] !== "!gonder") return;

    c.cancel();

    var hedef = c.getServer().getPlayer(parca[1] || ""),
        n = Number(parca[2]);

    if (!hedef) { p.send("§cBöyle bir oyuncu yok."); return; }
    if (hedef.isSame(p)) { p.send("§cKendine yollayamazsın."); return; }
    if (!(n >= 1) || n % 1 !== 0) { p.send("§cMiktar tam sayı olmalı."); return; }
    if (p.getStates().getNumber("altin") < n) { p.send("§cAltının yetmiyor."); return; }

    p.getStates().add("altin", -n);
    hedef.getStates().add("altin", n);
    p.send("§aGitti! Kalan: §f" + p.getStates().getNumber("altin"));
}
```

```ipucu
`if (hedef.isSame(p)) { p.send("§cKendine yollayamazsın."); return; }`
```

```ipucu
`benim` ve `onun` kutularına gerek kalmaz: `p.getStates().add("altin", -n);` ve `hedef.getStates().add("altin", n);`
```

```denetim
dene("Kendine yollayınca para artmıyor", function (d) { d.yaz("!gonder " + d.oyuncu.getName() + " 30"); d.olsun(d.oyuncu.getStates().getNumber("altin") === 100, "100 altınla kendine 30 yollayınca " + d.oyuncu.getStates().getNumber("altin") + " altın oldu."); d.olsun(d.gordu("kendine yollayamazsin"), "Oyuncuya neden olmadığı söylenmedi."); d.olsun(!d.gordu("gitti"), "\"Kendine yollayamazsın.\" yazdı ama iş devam etti ve \"" + d.sonMesaj() + "\" geldi. Mesajdan sonra return; ile çık."); }, { defter: { altin: 100 } });
dene("Toplam değişmiyor", function (d) { var e = d.ortam.oyuncular[1]; d.yaz("!gonder Ece 30"); var a = d.oyuncu.getStates().getNumber("altin"), b = e.getStates().getNumber("altin"); d.olsun(a === 70 && b === 30, "Sende " + a + ", Ece'de " + b + " altın var; 70 ve 30 olmalı."); }, { defter: { altin: 100 }, oyuncular: ["Ece"] });
dene("Eksi yollayıp çalamıyor", function (d) { var e = d.ortam.oyuncular[1]; e.getStates().setNumber("altin", 50); d.yaz("!gonder Ece -50"); d.olsun(e.getStates().getNumber("altin") === 50, "Eksi miktarla Ece'nin parası çalındı."); }, { defter: { altin: 100 }, oyuncular: ["Ece"] });
dene("add kullanılmış", function (d, kod) { d.olsun(kod.cagri("add") >= 2, "Okuduğun eski sayıyı geri yazmak yerine add kullan: araya başka bir değişiklik girse de doğru kalır."); });
dene("Kişiler isSame ile karşılaştırılmış", function (d, kod) { d.olsun(!/\bhedef\s*[!=]==?\s*p\b|\bp\s*[!=]==?\s*hedef\b/.test(kod.temiz), "hedef === p bu sayfada tutar ama oyunda tutmaz: Mappet getPlayer ile her seferinde yeni bir kutu verir. hedef.isSame(p) yaz."); });
```

## Son

- Önce işaretle, sonra ver. Soru ile işaret yan yana dursun.
- Eski sayıyı geri yazma, farkı ekle: `add`.
- Transferlerde "ya ikisi aynı kişiyse?" sorusunu sor.

Her para işleminden sonra değişmeyen bir şey vardır: **toplam**. Bir işlemden önce ve sonra toplamı karşılaştıran küçük bir deneme, bu dersteki bütün hataları yakalar.
