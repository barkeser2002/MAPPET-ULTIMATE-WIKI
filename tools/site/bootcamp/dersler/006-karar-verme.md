# Karar verme: if ve else
slug: karar-verme
seviye: kolay
bolum: Kodun dili
sure: 4
simge: iron_sword
ozet: Canı azsa uyar, eğiliyorsa farklı davran, oyuncu değilse hiç çalışma.
hedef: Scriptin duruma göre farklı davranacak; ödeme isteyen bir sistemi doğru sırayla kurabileceksin.

Şimdiye kadar scriptlerin herkese aynısını yaptı. Artık soru soracak: "canı az mı", "eğiliyor mu", "yeterince seviyesi var mı". Cevaba göre başka bir iş yapacak.

## Eğer canı azsa
bravo: Koşul doğruysa süslü parantezin içi çalışır, değilse atlanır.
ortam: {"can": 6, "kontrol": ["can"]}

```javascript
if (p.getXpLevel() > 10)
{
    p.send("Tecrübelisin.");
}
```

`if` "eğer" demektir. Parantezin içindeki soru **doğruysa** süslü parantezin içi çalışır, değilse atlanır.

| Yazım | Soru |
| --- | --- |
| `a < b`, `a > b` | Küçük mü, büyük mü? |
| `a <= b`, `a >= b` | Küçük ya da eşit mi, büyük ya da eşit mi? |
| `a === b`, `a !== b` | Eşit mi, farklı mı? |

Tek `=` soru sormaz, kutuya değer koyar. Eşit mi diye sorarken üç tane yaz.

```gorev
Uyarı yalnızca canı **10'dan az** olan oyuncuya gitsin. Oyunun altındaki **Can** kutusunu değiştirip ikisini de dene.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.send("§cCanın az, bir şeyler ye.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (p.getHp() < 10)
    {
        p.send("§cCanın az, bir şeyler ye.");
    }
}
```

```ipucu
`p.send` satırını bir `if` bloğunun içine al. Soru: "can 10'dan küçük mü?"
```

```ipucu
`if (p.getHp() < 10)` yaz, altına `{`, sonra `p.send` satırı, sonra `}`.
```

```denetim
dene("Canı 6 olan uyarı alıyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("canin az"), "Can 6 iken uyarı gelmedi.");
}, { can: 6 });
dene("Canı 20 olan uyarı almıyor", function (d) {
  d.calistir();
  d.olsun(!d.gordu("canin az"), "Can 20 iken de uyarı geldi. Satır if bloğunun içinde mi?");
}, { can: 20 });
dene("Canı tam 10 olan uyarı almıyor", function (d) {
  d.calistir();
  d.olsun(!d.gordu("canin az"), "10, 10'dan az değildir. <= yerine < kullan.");
}, { can: 10 });
```

## Değilse
bravo: İki yoldan biri mutlaka çalışır.
ortam: {"can": 18, "kontrol": ["can"]}

`else` "değilse" demektir. `if` bloğunun hemen ardına yazılır, kendi sorusu yoktur:

```javascript
if (soru)
{
    // doğruysa burası
}
else
{
    // değilse burası
}
```

```gorev
Canı 10 ya da daha çok olan oyuncuya `Sağlığın yerinde.` yaz. Canı az olan yine eski uyarıyı alsın.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    if (p.getHp() < 10)
    {
        p.send("§cCanın az, bir şeyler ye.");
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (p.getHp() < 10)
    {
        p.send("§cCanın az, bir şeyler ye.");
    }
    else
    {
        p.send("§aSağlığın yerinde.");
    }
}
```

```ipucu
`if` bloğunu kapatan `}` işaretinin altına `else`, sonra yeni bir `{ }` çifti yaz.
```

```denetim
dene("Canı 18 olan \"Sağlığın yerinde.\" görüyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("sagligin yerinde"), "Can 18 iken \"" + d.sonMesaj() + "\" yazdı.");
  d.olsun(!d.gordu("canin az"), "Can 18 iken uyarı da geldi.");
}, { can: 18 });
dene("Canı 5 olan yalnızca uyarıyı görüyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("canin az"), "Can 5 iken uyarı gelmedi.");
  d.olsun(!d.gordu("sagligin yerinde"), "Can 5 iken \"Sağlığın yerinde\" de yazdı. O satır else bloğunun içinde olmalı.");
}, { can: 5 });
```

## Üç yol
bravo: İlk doğru olan çalışır, gerisi atlanır.
ortam: {"kontrol": ["egil", "kos"]}

İkiden çok durum varsa araya `else if` girer. Yukarıdan aşağı bakılır, **ilk doğru olan** çalışır, kalanlar atlanır:

```javascript
if (p.isInWater())       { p.send("Sudasın."); }
else if (p.isBurning())  { p.send("Yanıyorsun!"); }
else                     { p.send("Kuru yerdesin."); }
```

`isInWater()` zaten evet ya da hayır cevabı verdiği için yanına `=== true` yazmak gerekmez.

```gorev
Oyuncu **eğiliyorsa** `Gizli moddasın`, **koşuyorsa** `Yavaş ol!`, ikisi de değilse `Normal` yaz. Yöntemler: `p.isSneaking()` ve `p.isSprinting()`. Oyunun altındaki **Eğil** ve **Koş** kutularıyla dene.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    if (p.isSneaking())
    {
        p.send("Gizli moddasın");
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (p.isSneaking())
    {
        p.send("Gizli moddasın");
    }
    else if (p.isSprinting())
    {
        p.send("Yavaş ol!");
    }
    else
    {
        p.send("Normal");
    }
}
```

```ipucu
İkinci soru `else if (p.isSprinting())` ile, son durum yalnızca `else` ile yazılır.
```

```denetim
dene("Eğilen \"Gizli moddasın\" görüyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("gizli mod") && d.sohbet().length === 1, "Eğilirken sohbet: " + (d.sohbet().join(" | ") || "boş") + ".");
}, { egil: true });
dene("Koşan \"Yavaş ol!\" görüyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("yavas ol") && d.sohbet().length === 1, "Koşarken sohbet: " + (d.sohbet().join(" | ") || "boş") + ".");
}, { kos: true });
dene("Duran \"Normal\" görüyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("normal") && d.sohbet().length === 1, "Dururken sohbet: " + (d.sohbet().join(" | ") || "boş") + ".");
});
```

## Kapıdaki bekçi
bravo: Bu satırı bundan sonraki bütün scriptlerinde göreceksin.
ortam: {"tetik": "konsol"}

Bir script oyuncu olmadan da çalıştırılabilir: sunucu konsolundan, bir komut bloğundan, bir hayvandan. O zaman `p` ya **boştur** ya da oyuncu değildir ve `p.send` hata verir. Çalıştır ve gör: bu adımda script konsoldan çalışıyor.

Çözüm, en başa bir bekçi koymaktır:

```javascript
if (!p || !p.isPlayer()) return;
```

- `!` "değil" demektir. `!p`: "p boş mu?"
- `||` "veya" demektir. İkisinden biri doğruysa yeter.
- `return` "işi burada bitir, aşağıya inme" demektir.

Kısa olduğu için süslü parantez kullanmadık; `if` tek satırlık bir işte parantezsiz de yazılabilir.

```gorev
Bekçi satırını doğru yere ekle. Konsoldan çalışınca hata çıkmasın, oyuncu çalıştırınca mesaj gelsin.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.send("§6Buraya yalnızca oyuncular gelir.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.send("§6Buraya yalnızca oyuncular gelir.");
}
```

```baska
function main(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer())
    {
        p.send("§6Buraya yalnızca oyuncular gelir.");
    }
}
```

```ipucu
`p` kutusu açıldıktan **sonra**, `p.send` satırından **önce**.
```

```denetim
dene("Konsoldan çalışınca hata çıkmıyor", function (d) { d.konsol(); });
dene("Bir inek için çalışınca hata çıkmıyor", function (d) { d.varlikla("cow"); });
dene("Oyuncu mesajı görüyor", function (d) {
  d.calistir();
  d.olsun(d.gordu("yalnizca oyuncular"), "Oyuncu çalıştırdı ama mesaj gelmedi. return her durumda çalışıyor olabilir.");
});
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p) return;

    p.send("§6Buraya yalnızca oyuncular gelir.");
}
```

## Önce denetle, sonra al
bravo: Denetle, öde, ver. Bütün market ve ödül scriptleri bu sırayla yazılır.
ortam: {"can": 20, "seviye": 3, "kontrol": ["can", "seviye"]}

Bu script bir seviye karşılığında canı dolduruyor. Ama sırası yanlış: önce ödemeyi alıyor, sonra denetliyor. Canı zaten tam olan oyuncu da bir seviye kaybediyor. Çalıştır ve seviyesine bak.

Doğru sıra her zaman aynıdır: **önce bütün denetimler, sonra ödeme, en son ödül.**

`p.setXp(seviye, puan)` seviyeyi ayarlar.

```gorev
Satırların sırasını düzelt. Canı tam olan ya da seviyesi olmayan oyuncu hiçbir şey kaybetmesin.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    p.setXp(p.getXpLevel() - 1, 0);

    if (p.getHp() >= p.getMaxHp())
    {
        p.send("§7Canın zaten tam.");
        return;
    }

    if (p.getXpLevel() < 1)
    {
        p.send("§cBunun için 1 seviye gerekir.");
        return;
    }

    p.setHp(p.getMaxHp());
    p.send("§aİyileştin.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (p.getHp() >= p.getMaxHp())
    {
        p.send("§7Canın zaten tam.");
        return;
    }

    if (p.getXpLevel() < 1)
    {
        p.send("§cBunun için 1 seviye gerekir.");
        return;
    }

    p.setXp(p.getXpLevel() - 1, 0);
    p.setHp(p.getMaxHp());
    p.send("§aİyileştin.");
}
```

```ipucu
Yalnızca bir satırın yeri yanlış: `p.setXp(...)`. Onu kes, iki denetimin de altına yapıştır.
```

```denetim
dene("Canı tam olan seviye kaybetmiyor", function (d) {
  d.calistir();
  d.olsun(d.ben.seviye === 3, "Canı tam olan oyuncunun seviyesi 3'ten " + d.ben.seviye + " oldu.");
  d.olsun(d.gordu("zaten tam"), "\"Canın zaten tam\" mesajı gelmedi.");
}, { can: 20, seviye: 3 });
dene("Canı 5, seviyesi 3 olan iyileşiyor ve 1 seviye ödüyor", function (d) {
  d.calistir();
  d.olsun(d.ben.can === 20, "Can " + d.ben.can + " kaldı, 20 olmalıydı.");
  d.olsun(d.ben.seviye === 2, "Seviye " + d.ben.seviye + " oldu, 2 olmalıydı.");
}, { can: 5, seviye: 3 });
dene("Tam 1 seviyesi olan da iyileşebiliyor", function (d) {
  d.calistir();
  d.olsun(d.ben.can === 20 && d.ben.seviye === 0, "1 seviyesi olan oyuncu iyileşemedi. Ödeme denetimden önce alınıyor olabilir.");
}, { can: 5, seviye: 1 });
dene("Seviyesi olmayan iyileşmiyor", function (d) {
  d.calistir();
  d.olsun(d.ben.can === 5, "Seviyesi 0 olan oyuncu bedava iyileşti.");
  d.olsun(d.gordu("1 seviye"), "Neden iyileşemediğini söyleyen mesaj gelmedi.");
}, { can: 5, seviye: 0 });
```

## Son

- `if (soru) { ... } else { ... }` iki yoldan birini seçer.
- `&&` ve, `||` veya, `!` değil demektir.
- `if (!p || !p.isPlayer()) return;` her scriptin kapısında durur.
- Sıra: denetle, öde, ver.
