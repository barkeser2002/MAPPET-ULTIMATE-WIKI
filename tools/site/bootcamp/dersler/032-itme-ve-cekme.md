# İtme ve çekme
slug: itme-ve-cekme
seviye: orta
bolum: Yön ve varlıklar
sure: 5
simge: slime_ball
ozet: İki nokta arasındaki yönü bul, aynı güçle it ya da kendine çek. Sonunda şok dalgası.
hedef: Çevrendeki herkesi senden uzağa fırlatan bir şok dalgası yazacaksın.

Geçen derslerde yönü oyuncunun **bakışından** aldın. Bugün yön iki varlığın **yerinden** çıkacak: "benden ona doğru".

Hesap tek satırdır ve sırası her zaman aynıdır: **hedef eksi başlangıç**.

```javascript
var dx = hedef.x - ben.x;
var dz = hedef.z - ben.z;
```

Hedef 4 blok doğudaysa `dx` 4, 4 blok batıdaysa -4 olur. İşaret yönü söyler.

## Yönü bul
ortam: {"varliklar": [["zombie", 3.5, 0.5]], "tetik": "sagtik", "elde": "slime_ball"}
bravo: Hedef eksi ben: senden uzağa. Ben eksi hedef olsaydı sana gelirdi.

```gorev
Zombi şu an **sana** geliyor. `dx` ve `dz` hesabını düzelt, senden uzağa gitsin.
```

```baslangic
function it(p, hedef)
{
    var a = p.getPosition(),
        b = hedef.getPosition();

    var dx = a.x - b.x,
        dz = a.z - b.z;

    hedef.setMotion(dx * 0.3, 0.4, dz * 0.3);
}

function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition();

    var liste = Java.from(c.getWorld().getEntities(pos.x, pos.y, pos.z, 6));

    for (var i = 0; i < liste.length; i++)
    {
        if (!liste[i].isSame(p)) it(p, liste[i]);
    }
}
```

```cozum
function it(p, hedef)
{
    var a = p.getPosition(),
        b = hedef.getPosition();

    var dx = b.x - a.x,
        dz = b.z - a.z;

    hedef.setMotion(dx * 0.3, 0.4, dz * 0.3);
}

function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition();

    var liste = Java.from(c.getWorld().getEntities(pos.x, pos.y, pos.z, 6));

    for (var i = 0; i < liste.length; i++)
    {
        if (!liste[i].isSame(p)) it(p, liste[i]);
    }
}
```

```ipucu
`a` sensin, `b` hedef. "Hedef eksi ben" hangi harfle başlar?
```

```denetim
dene("Doğudaki doğuya gidiyor", function (d) { var z = d.varlik("zombie", 3.5, 0.5); d.fonk("it", d.oyuncu, z); d.olsun(z._.vx > 0.1, "Zombi doğunda ama x itişi " + z._.vx.toFixed(2) + ": sana doğru geliyor."); });
dene("Kuzeydeki kuzeye gidiyor", function (d) { var z = d.varlik("zombie", 0.5, -3.5); d.fonk("it", d.oyuncu, z); d.olsun(z._.vz < -0.1, "Zombi kuzeyinde ama z itişi " + z._.vz.toFixed(2) + ". Kuzey eksi z'dir."); });
dene("Başka bir yerde dururken de doğru", function (d) {
  d.isinla(10.5, 8.5); var z = d.varlik("zombie", 7.5, 5.5); d.fonk("it", d.oyuncu, z);
  d.olsun(z._.vx < -0.1 && z._.vz < -0.1, "Oyuncu x: 10.5, z: 8.5 noktasında, zombi 3 blok batısında ve kuzeyinde; itiş x: " + Number(z._.vx).toFixed(2) + ", z: " + Number(z._.vz).toFixed(2) + " oldu, ikisi de eksi olmalıydı. Fark: hedefin yeri eksi oyuncunun yeri.");
});
```

## Herkese aynı güç
ortam: {"varliklar": [["zombie", 1.7, 0.5], ["zombie", 0.5, 5.5]], "tetik": "sagtik", "elde": "slime_ball"}
bravo: Bölüp boyunu 1 yaptın, sonra gücü sen seçtin. Bu işlemin adı birim vektör.

Bir sorun var: `dx` uzaklıkla büyüyor. Yanındaki zombi kıpırdamıyor, uzaktaki uçup gidiyor. Olması gerekenin tam tersi!

Çözüm oku **kendi boyuna bölmek**. Boyu 5 olan ok 5'e bölününce boyu 1 olur, yönü değişmez. Sonra istediğin güçle çarparsın. Boyu Pisagor verir:

```javascript
var boy = Math.sqrt(dx * dx + dz * dz);
```

Sıfıra bölmeye dikkat: hedef tam senin üstündeyse boy 0 olur. `|| 1` "0 ise 1 kullan" der.

```gorev
Yakındaki de uzaktaki de **aynı** `GUC` ile itilsin.
```

```baslangic
var GUC = 1.2;

function it(p, hedef)
{
    var a = p.getPosition(),
        b = hedef.getPosition(),
        dx = b.x - a.x,
        dz = b.z - a.z;

    hedef.setMotion(dx * GUC, 0.4, dz * GUC);
}

function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition();

    var liste = Java.from(c.getWorld().getEntities(pos.x, pos.y, pos.z, 6));

    for (var i = 0; i < liste.length; i++)
    {
        if (!liste[i].isSame(p)) it(p, liste[i]);
    }
}
```

```cozum
var GUC = 1.2;

function it(p, hedef)
{
    var a = p.getPosition(),
        b = hedef.getPosition(),
        dx = b.x - a.x,
        dz = b.z - a.z,
        boy = Math.sqrt(dx * dx + dz * dz) || 1;

    hedef.setMotion(dx / boy * GUC, 0.4, dz / boy * GUC);
}

function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition();

    var liste = Java.from(c.getWorld().getEntities(pos.x, pos.y, pos.z, 6));

    for (var i = 0; i < liste.length; i++)
    {
        if (!liste[i].isSame(p)) it(p, liste[i]);
    }
}
```

```ipucu
Önce boyu bul: `var boy = Math.sqrt(dx * dx + dz * dz) || 1;`
```

```ipucu
Sonra ikisini de böl: `dx / boy * GUC` ve `dz / boy * GUC`
```

```denetim
dene("Yakın ve uzak aynı güçte", function (d) {
  var y = d.varlik("zombie", 1.5, 0.5), u = d.varlik("zombie", 5.5, 0.5); d.fonk("it", d.oyuncu, y); d.fonk("it", d.oyuncu, u);
  d.olsun(Math.abs(y._.vx - 1.2) < 0.001 && Math.abs(u._.vx - 1.2) < 0.001, "1 blok ötedeki " + y._.vx.toFixed(2) + ", 5 blok ötedeki " + u._.vx.toFixed(2) + " güçle itildi. İkisi de 1.20 olmalı.");
});
dene("Çapraz yönde de güç aynı", function (d) {
  var z = d.varlik("zombie", 3.5, 4.5); d.fonk("it", d.oyuncu, z); var g = Math.hypot(z._.vx, z._.vz);
  d.olsun(Math.abs(g - 1.2) < 0.001, "Çaprazdaki zombinin toplam itişi " + g.toFixed(2) + ", 1.20 olmalı. Boyu iki farktan birlikte hesapla.");
});
dene("Tam üstündeyken bozulmuyor", function (d) { var z = d.varlik("zombie", 0.5, 0.5); d.fonk("it", d.oyuncu, z); d.olsun(!isNaN(z._.vx), "Aynı noktada sıfıra bölündü. Boyun sonuna || 1 ekle."); });
```

## Şok dalgası ya da kara delik
ortam: {"varliklar": [["zombie", 3, 0.5], ["skeleton", -2, 2.5], ["creeper", 1.5, -3], ["zombie", 0.5, 4.5]], "tetik": "sagtik", "elde": "slime_ball", "kontrol": ["egil"]}
bravo: Tek fonksiyon, eksi işaretiyle iki yetenek. Eğilerek de dene.

Gücü eksi verirsen aynı fonksiyon **çeker**. Bu yüzden gücü fonksiyonun içine gömmek yerine **bilgi olarak** vermek daha iyi: `savur(p, hedef, guc)`.

```gorev
Oyuncu eğilmiyorsa çevredekileri `1.2` güçle itsin, **eğiliyorsa** `-0.8` güçle kendine çeksin.
```

```baslangic
function savur(p, hedef, guc)
{
    var a = p.getPosition(),
        b = hedef.getPosition(),
        dx = b.x - a.x,
        dz = b.z - a.z,
        boy = Math.sqrt(dx * dx + dz * dz) || 1;

    hedef.setMotion(dx / boy * 1.2, 0.4, dz / boy * 1.2);
}

function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition(),
        guc = 1.2;

    var liste = Java.from(c.getWorld().getEntities(pos.x, pos.y, pos.z, 6));

    for (var i = 0; i < liste.length; i++)
    {
        if (!liste[i].isSame(p)) savur(p, liste[i], guc);
    }
}
```

```cozum
function savur(p, hedef, guc)
{
    var a = p.getPosition(),
        b = hedef.getPosition(),
        dx = b.x - a.x,
        dz = b.z - a.z,
        boy = Math.sqrt(dx * dx + dz * dz) || 1;

    hedef.setMotion(dx / boy * guc, 0.4, dz / boy * guc);
}

function main(c)
{
    var p = c.getSubject(),
        pos = p.getPosition(),
        guc = p.isSneaking() ? -0.8 : 1.2;

    var liste = Java.from(c.getWorld().getEntities(pos.x, pos.y, pos.z, 6));

    for (var i = 0; i < liste.length; i++)
    {
        if (!liste[i].isSame(p)) savur(p, liste[i], guc);
    }
}
```

```ipucu
`savur` içinde 1.2 yazan iki yere `guc` koy.
```

```ipucu
Kısa karar satırı: `guc = p.isSneaking() ? -0.8 : 1.2;` "Eğiliyorsa -0.8, değilse 1.2" diye okunur.
```

```denetim
dene("Ayaktayken itiyor", function (d) { var z = d.varlik("zombie", 3.5, 0.5); d.calistir(); d.olsun(Math.abs(z._.vx - 1.2) < 0.001, "Ayaktayken doğudaki zombinin itişi " + z._.vx.toFixed(2) + ", 1.20 olmalı."); });
dene("Eğilince çekiyor", function (d) { var z = d.varlik("zombie", 3.5, 0.5); d.calistir(); d.olsun(Math.abs(z._.vx + 0.8) < 0.001, "Eğilirken doğudaki zombinin itişi " + z._.vx.toFixed(2) + ", -0.80 olmalı."); }, { egil: true });
dene("Oyuncunun kendisi kıpırdamıyor", function (d) { d.varlik("zombie", 3.5, 0.5); d.calistir(); d.olsun(!d.ben.vx && !d.ben.vz && !d.ben.vy, "Dalga oyuncunun kendisini de fırlattı."); });
dene("Çaprazdaki de aynı güçle gidiyor", function (d) {
  var z = d.varlik("zombie", 3.5, 4.5); d.calistir();
  d.olsun(Math.abs(z._.vx - 0.72) < 0.001 && Math.abs(z._.vz - 0.96) < 0.001, "Çaprazdaki zombinin itişi x: " + Number(z._.vx).toFixed(2) + ", z: " + Number(z._.vz).toFixed(2) + " oldu; 0.72 ve 0.96 olmalı. guc hem x hem z satırında çarpılmalı.");
});
```

## Son

- Yön: hedef eksi başlangıç.
- Güç her uzaklıkta aynı kalsın diye oku boyuna böl.
- Eksi güç çeker.

Oyunda yaratıklar için `setMotion` hemen işler; oyunculara uygularken de aynı emir kullanılır. Yüksek itiş düşme hasarı demektir: arenanda 0.4'ün üstüne çıkmadan önce dene.
