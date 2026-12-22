# Ses ve an
slug: ses-ve-an
seviye: orta
bolum: His ve geri bildirim
sure: 5
simge: noteblock
ozet: Yükselen perde, süresi ayarlı başlık ve hepsinin aynı anda patladığı o an.
hedef: Bir ödülü sıradan bir mesajdan, oyuncunun hatırlayacağı bir ana çevireceksin.

İki script düşün. İkisi de 5 elmas veriyor. Birincisi sohbete "5 elmas aldın" yazıyor. İkincisinde üç kısa nota yükseliyor, ekranda altın bir yazı beliriyor, çevrende yıldızlar patlıyor. Ödül aynı, **his** bambaşka.

Bu hissin üç malzemesi var: **ses**, **yazı** ve **parçacık**. Sırrı ise miktarda değil, **zamanlamada**.

## Yükselen notalar
ortam: {"tetik": "sagtik", "elde": "gold_ingot"}
bravo: Yükselen perde "bir şey geliyor" der. Alçalan perde "olmadı" der.

```javascript
p.playStaticSound("minecraft:block.note.pling", 1, 1.5);
```

Üç bilgi: sesin adı, **yüksekliği** (volume) ve **perdesi** (pitch). Perde 0.5 kalın, 1 normal, 2 incedir. 2'nin üstü 2 gibi çalar.

Art arda yükselen perde beklenti kurar. Dört nota, aralarında 4 tick: 0, 4, 8, 12.

```gorev
Dört nota çal. Her biri öncekinden 4 tick sonra ve 0.25 daha ince olsun: 1, 1.25, 1.5, 1.75.
```

```baslangic
function nota(c, tick, perde)
{
    c.scheduleScript(tick, function (c2)
    {
        c2.getSubject().playStaticSound("minecraft:block.note.pling", 1, perde);
    });
}

function main(c)
{
    for (var i = 0; i < 4; i++)
    {
        nota(c, 0, 1);
    }
}
```

```cozum
function nota(c, tick, perde)
{
    c.scheduleScript(tick, function (c2)
    {
        c2.getSubject().playStaticSound("minecraft:block.note.pling", 1, perde);
    });
}

function main(c)
{
    for (var i = 0; i < 4; i++)
    {
        nota(c, i * 4, 1 + i * 0.25);
    }
}
```

```ipucu
`i` 0'dan 3'e gider. Zaman `i * 4`, perde `1 + i * 0.25`.
```

```denetim
dene("Dört nota, dört perde", function (d) {
  d.calistir(); d.bekle(30); var l = d.olay("ses").map(function (e) { return Number(e.perde); });
  d.olsun(l.length === 4, l.length + " nota çaldı, 4 olmalı."); d.olsun(l.join() === "1,1.25,1.5,1.75", "Perdeler: " + l.join(", ") + ". 1, 1.25, 1.5, 1.75 olmalı.");
});
dene("Aralarında 4 tick var", function (d) {
  d.calistir(); d.bekle(30); var l = d.olay("ses").map(function (e) { return e.tick; });
  d.olsun(l.length === 4 && l[2] - l[1] === 4 && l[3] - l[2] === 4, "Notaların çalındığı tickler: " + l.join(", "));
});
```

## Başlığın süresi
bravo: Çabuk gelip yavaş giden yazı. Süreyi başlıktan önce ayarladın.

`sendTitle` varsayılan olarak 10 tickte belirir, 70 tick durur, 20 tickte kaybolur: beş saniye. Kısa bir ödül için çok uzun.

```javascript
p.sendTitleDurations(5, 30, 10);    // belirme, durma, kaybolma (tick)
```

Bu ayar **sonraki** başlığa uygulanır. Başlığı gönderdikten sonra yazarsan geç kalırsın. Üstelik ayar oyuncuda **kalır**: öteki scriptlerin başlıkları da bu sürelerle görünür. O yüzden her başlıktan önce süreyi kendin ver.

```gorev
Başlık 5 tickte belirsin, 30 tick dursun, 10 tickte kaybolsun. Alt başlık da ekle: `sendSubtitle` ile `5 elmas`.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.sendTitle("§6§lBüyük ödül");
    p.sendTitleDurations(5, 30, 10);
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.sendTitleDurations(5, 30, 10);
    p.sendSubtitle("§b5 elmas");
    p.sendTitle("§6§lBüyük ödül");
}
```

```ipucu
`sendTitleDurations` satırını en üste taşı.
```

```ipucu
Alt başlık tek başına görünmez, başlıkla birlikte gelir. `sendTitle`dan önce ya da sonra gönderebilirsin.
```

```denetim
dene("Süre başlığa yetişiyor", function (d) {
  d.calistir(); var e = d.olay("baslik")[0]; d.olsun(e, "Başlık çıkmadı.");
  d.olsun(e.sure && e.sure.join() === "5,30,10", "Başlık " + (e.sure ? e.sure.join(", ") : "varsayılan") + " süreleriyle gönderildi. 5, 30, 10 olmalı ve süre başlıktan önce ayarlanmalı.");
});
dene("Alt başlık 5 elmas", function (d) { d.calistir(); d.olsun(d.altbaslik().some(function (s) { return /5 elmas/.test(sade(s)); }), "Alt başlıkta \"5 elmas\" yok."); });
```

## Hepsi aynı anda
ortam: {"tetik": "sagtik", "elde": "gold_ingot"}
bravo: Yükseliş, kısa bir sessizlik, patlama. Büyük oyunların ödül anı da bu üç adımdır.

Şimdi birleştir. Kural: önce **beklet**, sonra hepsini **aynı tickte** patlat.

- 0, 5, 10. tick: yükselen üç nota
- 18. tick: kısa bir sessizlikten sonra ödül, başlık, güçlü ses ve parçacık **birlikte**

Ödülü de aynı ana koyarız. Ekranda yazı çıkmadan envantere düşen elmas sürprizi bozar.

```gorev
`patlat` fonksiyonunu 18. tickte çağır ve içine eksikleri ekle: 5 elmas, `minecraft:entity.player.levelup` sesi ve `totem` parçacığı (30 tane, saçılma 0.5, hız 0.2).
```

```baslangic
function patlat(c)
{
    var p = c.getSubject(),
        pos = p.getPosition();

    p.sendTitleDurations(5, 30, 10);
    p.sendTitle("§6§lBüyük ödül");
}

function main(c)
{
    for (var i = 0; i < 3; i++)
    {
        nota(c, i * 5, 1 + i * 0.25);
    }

    patlat(c);
}

function nota(c, tick, perde)
{
    c.scheduleScript(tick, function (c2)
    {
        c2.getSubject().playStaticSound("minecraft:block.note.pling", 1, perde);
    });
}
```

```cozum
function patlat(c)
{
    var p = c.getSubject(),
        pos = p.getPosition();

    p.sendTitleDurations(5, 30, 10);
    p.sendTitle("§6§lBüyük ödül");
    p.giveItem(mappet.createItem("minecraft:diamond", 5));
    p.playStaticSound("minecraft:entity.player.levelup", 1, 1);
    c.getWorld().spawnParticles(mappet.getParticleType("totem"), true, pos.x, pos.y + 1, pos.z, 30, 0.5, 0.5, 0.5, 0.2);
}

function main(c)
{
    for (var i = 0; i < 3; i++)
    {
        nota(c, i * 5, 1 + i * 0.25);
    }

    c.scheduleScript(18, patlat);
}

function nota(c, tick, perde)
{
    c.scheduleScript(tick, function (c2)
    {
        c2.getSubject().playStaticSound("minecraft:block.note.pling", 1, perde);
    });
}
```

```ipucu
Fonksiyonu adıyla ver, parantezsiz: `c.scheduleScript(18, patlat);`
```

```ipucu
Parçacık satırı: `c.getWorld().spawnParticles(mappet.getParticleType("totem"), true, pos.x, pos.y + 1, pos.z, 30, 0.5, 0.5, 0.5, 0.2);`
```

```denetim
dene("Önce beklenti, ödül yok", function (d) { d.calistir(); d.bekle(14); d.olsun(!d.baslik().length && !d.esya("diamond"), "18. tick gelmeden başlık ya da elmas geldi."); d.olsun(d.olay("ses").length === 3, "İlk 14 tickte " + d.olay("ses").length + " nota çaldı, 3 olmalı."); });
dene("Hepsi aynı tickte", function (d) {
  d.calistir(); d.bekle(30); var b = d.olay("baslik")[0], e = d.olay("esya")[0], q = d.olay("parcacik")[0], s = d.olay("ses").filter(function (x) { return /levelup/.test(x.ad); })[0];
  d.olsun(e && d.esya("diamond") === 5, "5 elmas gelmedi."); d.olsun(s, "levelup sesi çalmadı."); d.olsun(q && q.ad === "totem", "totem parçacığı çıkmadı.");
  d.olsun(b && b.tick === e.tick && e.tick === s.tick && s.tick === q.tick, "Başlık, elmas, ses ve parçacık aynı tickte gelmeli.");
});
dene("Patlama tam 18. tickte", function (d) {
  d.calistir(); d.bekle(40); var n = d.olay("ses").filter(function (x) { return !/levelup/.test(x.ad); })[2], b = d.olay("baslik")[0], f = b && n ? b.tick - n.tick : 0;
  d.olsun(f === 8, "Son nota 10. tickte; başlık ondan " + f + " tick sonra geldi, 8 olmalıydı: 18. tick.");
});
dene("Parçacık 30 tane, saçılma 0.5, hız 0.2", function (d) {
  d.calistir(); d.bekle(40); var q = d.olay("parcacik")[0] || {};
  d.olsun(q.n === 30, "Parçacık sayısı " + q.n + ", 30 olmalı."); d.olsun(q.dx === 0.5 && q.dy === 0.5 && q.dz === 0.5, "Saçılma " + [q.dx, q.dy, q.dz].join(", ") + "; üçü de 0.5 olmalı."); d.olsun(q.hiz === 0.2, "Hız " + q.hiz + ", 0.2 olmalı.");
});
```

## Son

- Yükselen perde beklenti, alçalan perde hayal kırıklığı.
- `sendTitleDurations` her zaman `sendTitle`dan önce.
- Güçlü an: kısa sessizlik, sonra her şey aynı tickte.

Her olaya böyle bir an yaparsan hiçbiri özel kalmaz. Sıradan işlere küçük bir "tık" sesi, haftada bir olan şeye havai fişek. Ses adları: [efekt adları kopya kâğıdı](kopya-kagidi/efekt-adlari-2.md).
