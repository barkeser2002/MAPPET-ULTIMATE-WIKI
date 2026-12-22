# Herkese ayrı makine
slug: oyuncu-basina-durum
seviye: zor
bolum: Durum makinesi
sure: 15
simge: iron_boots
ozet: Aynı parkurda dört kişi. Herkesin aşaması, süresi ve kontrol noktası kendine.
hedef: Tek makineyi, halleri birbirine karışmadan istediğin kadar oyuncuda çalıştıracaksın.

Spor salonunda tek bir antrenman programı asılıdır. Yüz kişi aynı programa bakar ama herkes kaçıncı harekette olduğunu **kendi kartına** yazar.

Kodda da böyledir. Makine (fonksiyonlar ve tablolar) bir tanedir. Hal ise kişiye aittir ve onun defterinde durur.

## Herkesin tek kutusu
ortam: {"dunya": "parkur", "gorus": 1, "taze": true, "defterGoster": "herkes", "oyuncular": [{"ad": "Ece", "x": 2.5, "z": 1.5, "yuruyen": [[1.7, 3.5], [-5, 9.6, 20], [6, 11.4, 20], [1.6, 17.1], [4.5, 19]]}], "kontrol": [["git", -5.5, 8.5, "1. noktaya yürü"], ["git", 5.5, 12.5, "2. nokta"], ["git", 0.5, 17.5, "Bitiş"]]}
bravo: Ece kendi yolunda, sen kendi yolunda. Aynı fonksiyon ikinize de bakıyor ama iki ayrı deftere yazıyor.

Dört renkli plaka var: başlangıç, iki kontrol noktası, bitiş. `adim` oyuncunun sıradaki noktaya vardığını anlar ve onu bir sonrakine geçirir.

**Çalıştır**'a bas, Ece'yi izle ve arkasından 1. noktaya yürü. Ece oradan geçti, sen de geçtin ama sana "tamam" gelmedi.

Suçlu en üstteki satır: `var asama = 0;`. Scriptin tepesindeki kutu **bir tanedir** ve bütün sunucuda ortaktır. Ece onu 2 yaptığında senin aşaman da 2 oldu.

```gorev
Tepedeki `asama` kutusunu kaldır. Aşamayı her oyuncunun kendi defterinde `parkur` adıyla tut.
```

```baslangic
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

var asama = 0;

function basla(c, p)
{
    asama = 1;
    p.send("§6Parkur başladı");
}

function adim(c, p)
{
    var hedef = NOKTA[asama];

    if (!hedef || uzak(p, hedef) > 1.5) return;

    asama++;
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) basla(c, l.get(i));

    don(c);
}

function don(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) adim(c, l.get(i));

    c.scheduleScript(1, don);
}

// ---- Hazır parçalar ----

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```adimlar
1. `var asama = 0;` satırını sil.
2. `basla` içinde aşamayı oyuncunun defterine yaz: `p.getStates().setNumber("parkur", 1);`
3. `adim` fonksiyonunun başında defterden oku: `var asama = p.getStates().getNumber("parkur"),`
4. `asama++` yerine deftere bir fazlasını yaz: `p.getStates().setNumber("parkur", asama + 1);`
5. **Çalıştır**'a bas, Ece'nin arkasından **1. noktaya yürü**. Bu kez sana da "tamam" gelsin.
```

```cozum
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function basla(c, p)
{
    p.getStates().setNumber("parkur", 1);
    p.send("§6Parkur başladı");
}

function adim(c, p)
{
    var asama = p.getStates().getNumber("parkur"),
        hedef = NOKTA[asama];

    if (!hedef || uzak(p, hedef) > 1.5) return;

    p.getStates().setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) basla(c, l.get(i));

    don(c);
}

function don(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) adim(c, l.get(i));

    c.scheduleScript(1, don);
}

// ---- Hazır parçalar ----

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```baska
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function basla(c, p)
{
    p.getStates().setNumber("parkur", 1);
    p.send("§6Parkur başladı");
}

function adim(c, p)
{
    var defter = p.getStates(),
        hedef = NOKTA[defter.getNumber("parkur")];

    if (!hedef || uzak(p, hedef) > 1.5) return;

    defter.add("parkur", 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) basla(c, l.get(i));

    don(c);
}

function don(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) adim(c, l.get(i));

    c.scheduleScript(1, don);
}

// ---- Hazır parçalar ----

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```yanlis
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function basla(c, p)
{
    c.getServer().getStates().setNumber("parkur", 1);
    p.send("§6Parkur başladı");
}

function adim(c, p)
{
    var asama = c.getServer().getStates().getNumber("parkur"),
        hedef = NOKTA[asama];

    if (!hedef || uzak(p, hedef) > 1.5) return;

    c.getServer().getStates().setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) basla(c, l.get(i));

    don(c);
}

function don(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) adim(c, l.get(i));

    c.scheduleScript(1, don);
}

// ---- Hazır parçalar ----

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```yanlis
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

var asama = 0;

function basla(c, p)
{
    p.getStates().setNumber("parkur", 1);
    p.send("§6Parkur başladı");
}

function adim(c, p)
{
    asama = asama || p.getStates().getNumber("parkur");

    var hedef = NOKTA[asama];

    if (!hedef || uzak(p, hedef) > 1.5) return;

    asama++;
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) basla(c, l.get(i));

    don(c);
}

function don(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) adim(c, l.get(i));

    c.scheduleScript(1, don);
}

// ---- Hazır parçalar ----

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```ipucu
Kural: kişiye ait her bilgi `p.getStates()` içinde durur. `NOKTA` gibi herkes için aynı olan ve hiç değişmeyen bilgi tepede kalabilir.
```

```ipucu
`c.getServer().getStates()` de herkese ortaktır. Tepedeki kutuyu oraya taşımak hatayı düzeltmez.
```

```denetim
var IKI = { oyuncular: [{ ad: "Ece", x: 2.5, z: 1.5 }] };
dene("Ece'nin geçişi seni ilerletmiyor", function (d) { d.calistir(); d.gotur("Ece", -5.5, 8.5); d.temizle(); d.isinla(-5.5, 8.5); d.olsun(d.gordu("1. nokta"), "Ece 1. noktadan geçti, ardından sen geçtin ama sana \"1. nokta tamam\" gelmedi. Aşama hâlâ ortak."); }, IKI);
dene("İkisinin aşaması ayrı duruyor", function (d) { d.calistir(); d.gotur("Ece", -5.5, 8.5); d.gotur("Ece", 5.5, 12.5); var e = d.kisi("Ece")._.defter.getNumber("parkur"); d.olsun(e === 3, "Ece iki noktadan geçti, defterindeki parkur 3 olmalı, şu an " + e + "."); d.olsun(d.puan("parkur") === 1, "Sen başlangıçtasın, defterindeki parkur 1 olmalı, şu an " + d.puan("parkur") + "."); }, IKI);
dene("Sıra atlanmıyor", function (d) { d.calistir(); d.isinla(5.5, 12.5); d.olsun(!d.gordu("2. nokta"), "1. noktaya uğramadan 2. nokta sayıldı."); }, IKI);
dene("Aşama birer birer artıyor", function (d) { d.calistir(); d.isinla(-5.5, 8.5); d.olsun(d.puan("parkur") === 2, "1. noktayı geçtin, defterindeki parkur 2 olmalı, şu an " + d.puan("parkur") + ". add üstüne ekler: ya add(\"parkur\", 1) ya da setNumber(\"parkur\", asama + 1) yaz."); }, IKI);
```

## Kendi kontrol noktan
ortam: {"dunya": "parkur", "gorus": 1, "taze": true, "defterGoster": "herkes", "oyuncular": [{"ad": "Ece", "x": 2.5, "z": 1.5, "yuruyen": [[1.7, 3.5], [-5, 9.6, 20], [6, 11.4, 20], [1.6, 17.1], [4.5, 19]]}], "kontrol": [["git", -5.5, 8.5, "1. noktaya yürü"], ["git", 3.5, 5.5, "Yoldan çık"], ["fonk", "geri", "Noktama dön"], ["kisi", "Ece", "geri", "Ece dönsün"]]}
bravo: Tek fonksiyon, herkese kendi noktası. Yirmi oyuncu da bassa kimse başkasının yerine gitmez.

Parkurda düşen oyuncu en son geçtiği noktaya dönmeli. Bunun için yeni bir kayıt gerekmez: `parkur` sıradaki noktayı tutuyor, **bir eksiği** son geçilendir.

Her bilgiyi ayrı ayrı saklamak yerine elindekinden hesapla. İki kayıt bir gün birbirini tutmaz, tek kayıt hep doğrudur.

```gorev
`geri(c)` fonksiyonunu yaz: oyuncuyu son geçtiği noktaya ışınlasın. Parkurda olmayana (aşaması 0) `Parkurda değilsin` desin ve onu kımıldatmasın.
```

```baslangic
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function geri(c)
{
    var p = c.getSubject();

}

function basla(c, p)
{
    p.getStates().setNumber("parkur", 1);
    p.send("§6Parkur başladı");
}

function adim(c, p)
{
    var asama = p.getStates().getNumber("parkur"),
        hedef = NOKTA[asama];

    if (!hedef || uzak(p, hedef) > 1.5) return;

    p.getStates().setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) basla(c, l.get(i));

    don(c);
}

function don(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) adim(c, l.get(i));

    c.scheduleScript(1, don);
}

// ---- Hazır parçalar ----

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```adimlar
1. Aşamayı oku: `var asama = p.getStates().getNumber("parkur");`. Defterde yoksa 0 gelir.
2. 0 ise mesaj gönder ve çık: `if (!asama) return p.send("§cParkurda değilsin");`
3. Son geçilen nokta: `var n = NOKTA[asama - 1];`
4. `p.setPosition(n.x, 64, n.z);`
5. **Çalıştır**, **1. noktaya yürü**, **Yoldan çık**, **Noktama dön**. Sonra **Ece dönsün**: o kendi noktasına gider.
```

```cozum
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function geri(c)
{
    var p = c.getSubject(),
        asama = p.getStates().getNumber("parkur");

    if (!asama) return p.send("§cParkurda değilsin");

    var n = NOKTA[asama - 1];

    p.setPosition(n.x, 64, n.z);
    p.send("§7Döndüğün yer: §f" + n.ad);
}

function basla(c, p)
{
    p.getStates().setNumber("parkur", 1);
    p.send("§6Parkur başladı");
}

function adim(c, p)
{
    var asama = p.getStates().getNumber("parkur"),
        hedef = NOKTA[asama];

    if (!hedef || uzak(p, hedef) > 1.5) return;

    p.getStates().setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) basla(c, l.get(i));

    don(c);
}

function don(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) adim(c, l.get(i));

    c.scheduleScript(1, don);
}

// ---- Hazır parçalar ----

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```yanlis
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function geri(c)
{
    var p = c.getSubject(),
        asama = p.getStates().getNumber("parkur");

    if (!asama) return p.send("§cParkurda değilsin");

    var n = NOKTA[asama];

    p.setPosition(n.x, 64, n.z);
    p.send("§7Döndüğün yer: §f" + n.ad);
}

function basla(c, p)
{
    p.getStates().setNumber("parkur", 1);
    p.send("§6Parkur başladı");
}

function adim(c, p)
{
    var asama = p.getStates().getNumber("parkur"),
        hedef = NOKTA[asama];

    if (!hedef || uzak(p, hedef) > 1.5) return;

    p.getStates().setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) basla(c, l.get(i));

    don(c);
}

function don(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) adim(c, l.get(i));

    c.scheduleScript(1, don);
}

// ---- Hazır parçalar ----

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```yanlis
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function geri(c)
{
    var p = c.getSubject(),
        asama = p.getStates().getNumber("parkur");

    var n = NOKTA[asama - 1];

    p.setPosition(n.x, 64, n.z);
    p.send("§7Döndüğün yer: §f" + n.ad);
}

function basla(c, p)
{
    p.getStates().setNumber("parkur", 1);
    p.send("§6Parkur başladı");
}

function adim(c, p)
{
    var asama = p.getStates().getNumber("parkur"),
        hedef = NOKTA[asama];

    if (!hedef || uzak(p, hedef) > 1.5) return;

    p.getStates().setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) basla(c, l.get(i));

    don(c);
}

function don(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) adim(c, l.get(i));

    c.scheduleScript(1, don);
}

// ---- Hazır parçalar ----

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```ipucu
`c.getSubject()` düğmeye basan kişidir. Ece basarsa Ece, sen basarsan sen. Ad yazmana gerek yok.
```

```ipucu
Aşama 1 iken `NOKTA[0]`, yani başlangıç gelir. Aşama 0 iken `NOKTA[-1]` diye bir şey yoktur, `n.x` hata verir. Önce onu ele.
```

```denetim
var IKI = { oyuncular: [{ ad: "Ece", x: 2.5, z: 1.5 }] };
dene("Son geçtiğin noktaya dönüyorsun", function (d) { d.calistir(); d.isinla(-5.5, 8.5); d.isinla(3, 5); d.calistir("geri"); d.olsun(Math.abs(d.ben.x + 5.5) < 0.6 && Math.abs(d.ben.z - 8.5) < 0.6, "1. noktayı geçtin, oraya (x -5.5, z 8.5) dönmeliydin. Şu an x " + d.ben.x.toFixed(1) + ", z " + d.ben.z.toFixed(1) + "."); }, IKI);
dene("Ece kendi noktasına dönüyor", function (d) { d.calistir(); d.isinla(-5.5, 8.5); var e = d.kisi("Ece"); d.gotur("Ece", 4, 6); d.ortam.tetikle("geri", e); d.olsun(Math.abs(e._.x - 0.5) < 0.6 && Math.abs(e._.z - 3.5) < 0.6, "Ece hiçbir nokta geçmedi, başlangıca dönmeliydi. Şu an x " + e._.x.toFixed(1) + ", z " + e._.z.toFixed(1) + "."); }, IKI);
dene("Parkurda olmayan kımıldamıyor", function (d) { d.isinla(4, 6); d.calistir("geri"); d.olsun(d.gordu("parkurda degilsin"), "Parkura girmemiş oyuncuya \"Parkurda değilsin\" yazmalıydı."); d.olsun(Math.abs(d.ben.x - 4) < 0.1, "Parkurda olmayan oyuncu ışınlandı."); }, IKI);
```

## Dört oyuncu, dört döngü
ortam: {"dunya": "parkur", "gorus": 1, "taze": true, "oyuncular": [{"ad": "Ece", "x": 2.5, "z": 1.5, "yuruyen": [[1.7, 3.5], [-5, 9.6, 20], [6, 11.4, 20], [1.6, 17.1], [4.5, 19]]}, {"ad": "Mert", "x": -1.5, "z": 1.5, "yuruyen": [[-0.7, 3.5, 30], [-6.6, 8, 60], [4.6, 13.4, 40], [-0.7, 17], [-3, 19]]}, {"ad": "Ada", "x": 3.5, "z": 1.5, "yuruyen": [[1.5, 2.6, 60], [-4.6, 7.6, 20], [6.6, 12.8, 90], [1, 18.6], [1.5, 20]]}], "kontrol": [["fonk", "yeniden", "Yeniden başla"], ["kisi", "Ece", "yeniden", "Ece yeniden başlasın"]]}
bravo: Dört oyuncu, saniyede on tur. Kaç kişi girerse girsin döngü bir tane.

Şimdi dört kişi var ve herkes parkura **istediği an** girebiliyor: `gir` oyuncuyu başlatır, sonra döngüyü başlatır. **Çalıştır** ve hotbar'ın üstündeki sayıya bak: döngü saniyede 10 kez dönmeliydi, 40 dönüyor.

Neden? `gir` dört kez çağrıldı, dört döngü başladı. Üstelik her döngü zaten **bütün** oyuncuları geziyor. On kişide sunucu aynı işi on kez yapar.

Önceki dersteki jeton burada da işe yarar. Her girişte yeni bir döngü numarası al. Döngü her turda sorar: "Son başlayan döngü ben miyim?" Değilse durur. Böylece en yenisi sürer, eskiler kendiliğinden biter.

```gorev
`gir` sunucu defterindeki `parkur_dongu` sayısını artırsın ve çıkan numarayı `don` fonksiyonuna versin. `don` numarası eskiyse hemen çıksın.
```

```baslangic
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function gir(c, p)
{
    basla(c, p);
    don(c);
}

function don(c)
{
    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    olc(c);
    if (kaldi) c.scheduleScript(1, don);
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function yeniden(c)
{
    gir(c, c.getSubject());
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function bitir(c, p)
{
    c.send("§e" + p.getName() + " §fbitirdi: §a" + gecen(p).toFixed(1) + " sn");
    temizle(p);
}

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}

/** Döngünün saniyede kaç tur döndüğünü ekrana yazar. */
function olc(c)
{
    var d = c.getServer().getStates(),
        simdi = Math.floor(Date.now() / 1000);

    if (d.getNumber("olc_saniye") !== simdi)
    {
        if (d.getNumber("olc_tur") > 5) c.getSubject().sendActionBar("§7Saniyede §f" + d.getNumber("olc_tur") + " §7tur");
        d.setNumber("olc_saniye", simdi);
        d.setNumber("olc_tur", 0);
    }

    d.add("olc_tur", 1);
}
```

```adimlar
1. `gir` içinde: `don(c, c.getServer().getStates().add("parkur_dongu", 1));`
2. `don` parantezine ikinci adı ekle: `function don(c, no)`
3. `don` fonksiyonunun ilk satırı: `if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;`
4. Son satır numarayı yanında taşısın: `c.scheduleScript(1, function (c2) { don(c2, no); });`
5. **Çalıştır**, sonra birkaç kez **Yeniden başla**. Sayı 10 civarında kalmalı.
```

```cozum
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function gir(c, p)
{
    basla(c, p);
    don(c, c.getServer().getStates().add("parkur_dongu", 1));
}

function don(c, no)
{
    if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;

    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    olc(c);
    if (kaldi) c.scheduleScript(1, function (c2) { don(c2, no); });
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function yeniden(c)
{
    gir(c, c.getSubject());
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function bitir(c, p)
{
    c.send("§e" + p.getName() + " §fbitirdi: §a" + gecen(p).toFixed(1) + " sn");
    temizle(p);
}

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}

/** Döngünün saniyede kaç tur döndüğünü ekrana yazar. */
function olc(c)
{
    var d = c.getServer().getStates(),
        simdi = Math.floor(Date.now() / 1000);

    if (d.getNumber("olc_saniye") !== simdi)
    {
        if (d.getNumber("olc_tur") > 5) c.getSubject().sendActionBar("§7Saniyede §f" + d.getNumber("olc_tur") + " §7tur");
        d.setNumber("olc_saniye", simdi);
        d.setNumber("olc_tur", 0);
    }

    d.add("olc_tur", 1);
}
```

```baska
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function gir(c, p)
{
    var d = c.getServer().getStates(),
        no = d.getNumber("parkur_dongu") + 1;

    d.setNumber("parkur_dongu", no);
    basla(c, p);
    don(c, no);
}

function don(c, no)
{
    if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;

    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    olc(c);
    if (kaldi) c.scheduleScript(1, function (c2) { don(c2, no); });
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function yeniden(c)
{
    gir(c, c.getSubject());
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function bitir(c, p)
{
    c.send("§e" + p.getName() + " §fbitirdi: §a" + gecen(p).toFixed(1) + " sn");
    temizle(p);
}

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}

/** Döngünün saniyede kaç tur döndüğünü ekrana yazar. */
function olc(c)
{
    var d = c.getServer().getStates(),
        simdi = Math.floor(Date.now() / 1000);

    if (d.getNumber("olc_saniye") !== simdi)
    {
        if (d.getNumber("olc_tur") > 5) c.getSubject().sendActionBar("§7Saniyede §f" + d.getNumber("olc_tur") + " §7tur");
        d.setNumber("olc_saniye", simdi);
        d.setNumber("olc_tur", 0);
    }

    d.add("olc_tur", 1);
}
```

```yanlis
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function gir(c, p)
{
    basla(c, p);
    if (!c.getServer().getStates().has("parkur_dongu")) don(c);
    c.getServer().getStates().setNumber("parkur_dongu", 1);
}

function don(c)
{
    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    olc(c);
    if (kaldi) c.scheduleScript(1, don);
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function yeniden(c)
{
    gir(c, c.getSubject());
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function bitir(c, p)
{
    c.send("§e" + p.getName() + " §fbitirdi: §a" + gecen(p).toFixed(1) + " sn");
    temizle(p);
}

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}

/** Döngünün saniyede kaç tur döndüğünü ekrana yazar. */
function olc(c)
{
    var d = c.getServer().getStates(),
        simdi = Math.floor(Date.now() / 1000);

    if (d.getNumber("olc_saniye") !== simdi)
    {
        if (d.getNumber("olc_tur") > 5) c.getSubject().sendActionBar("§7Saniyede §f" + d.getNumber("olc_tur") + " §7tur");
        d.setNumber("olc_saniye", simdi);
        d.setNumber("olc_tur", 0);
    }

    d.add("olc_tur", 1);
}
```

```yanlis
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function gir(c, p)
{
    basla(c, p);
    don(c, p.getStates().add("parkur_dongu", 1));
}

function don(c, no)
{
    if (c.getSubject().getStates().getNumber("parkur_dongu") !== no) return;

    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    olc(c);
    if (kaldi) c.scheduleScript(1, function (c2) { don(c2, no); });
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function yeniden(c)
{
    gir(c, c.getSubject());
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function bitir(c, p)
{
    c.send("§e" + p.getName() + " §fbitirdi: §a" + gecen(p).toFixed(1) + " sn");
    temizle(p);
}

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}

/** Döngünün saniyede kaç tur döndüğünü ekrana yazar. */
function olc(c)
{
    var d = c.getServer().getStates(),
        simdi = Math.floor(Date.now() / 1000);

    if (d.getNumber("olc_saniye") !== simdi)
    {
        if (d.getNumber("olc_tur") > 5) c.getSubject().sendActionBar("§7Saniyede §f" + d.getNumber("olc_tur") + " §7tur");
        d.setNumber("olc_saniye", simdi);
        d.setNumber("olc_tur", 0);
    }

    d.add("olc_tur", 1);
}
```

```ipucu
`add` sayıyı artırır ve yeni halini verir. İki işi tek satırda yaparsın: `don(c, c.getServer().getStates().add("parkur_dongu", 1));`
```

```ipucu
Numara **sunucunun** defterinde durmalı, çünkü döngü de sunucuya ait. Oyuncunun defterine yazarsan herkesin numarası 1 olur.
```

```ipucu
"Zaten dönüyor" diye bir işaret koyup hiç silmezsen, herkes bitirdikten sonra parkur bir daha başlamaz. Sunucu kapanınca da aynı şey olur. Jetonda silinecek işaret yoktur.
```

```denetim
var DORT = { oyuncular: [{ ad: "Ece", x: 2.5, z: 1.5 }, { ad: "Mert", x: -1.5, z: 1.5 }, { ad: "Ada", x: 3.5, z: 1.5 }] };
dene("Dört giriş, tek döngü", function (d) { d.calistir(); d.bekle(10); var n = d.ortam.kuyruk.length; d.olsun(n === 1, "Dört oyuncu girdi, sırada " + n + " döngü bekliyor. 1 olmalı."); }, DORT);
dene("Yeniden giren döngüyü çoğaltmıyor", function (d) { d.calistir(); for (var i = 0; i < 5; i++) { d.calistir("yeniden"); d.bekle(3); } d.bekle(10); var n = d.ortam.kuyruk.length; d.olsun(n === 1, "Beş kez yeniden başlayınca sırada " + n + " döngü bekliyor. 1 olmalı."); }, DORT);
dene("Herkes bitince duruyor, yeni giren başlatıyor", function (d) { d.calistir(); ["Ece", "Mert", "Ada"].forEach(function (a) { d.gotur(a, -5.5, 8.5); d.gotur(a, 5.5, 12.5); d.gotur(a, 0.5, 17.5); }); d.isinla(-5.5, 8.5); d.isinla(5.5, 12.5); d.isinla(0.5, 17.5); d.bekle(10); d.olsun(!d.ortam.kuyruk.length, "Dört oyuncu da bitirdi ama döngü boşuna dönüyor."); d.calistir("yeniden"); d.temizle(); d.isinla(-5.5, 8.5); d.olsun(d.gordu("1. nokta"), "Herkes bitirdikten sonra parkura yeniden girince noktalar sayılmıyor. Döngü yeniden başlamamış."); }, DORT);
```

## Neden tek döngü?
Bir arkadaşın dedi ki: "Her oyuncuya kendi döngüsünü verelim, daha düzenli olur." Yüz oyuncu parkurda. Bunun bedeli nedir?

```secenek
- [ ] Bedeli yok, Mappet hepsini aynı anda çalıştırır. :: Hepsi aynı sunucu tickinde, sırayla çalışır. Yüz döngü, yüz kez kurulan zamanlanmış iş demektir.
- [x] Oyuncu sayısı arttıkça döngü de artar, her biri de ayrı ayrı başlatılıp durdurulmak ister. :: Doğru. Tek döngü hepsini bir turda gezer, tek yerden durur. Yüz döngüde çıkan her oyuncunun döngüsünü de ayrıca düşünmen gerekir.
- [ ] Oyuncuların halleri birbirine karışır. :: Haller defterlerde ayrı duruyor, döngü sayısı onları karıştırmaz. Sorun boşa giden iş ve durdurulamayan döngülerdir.
```

## Çok oyunculu parkur
ortam: {"dunya": "parkur", "gorus": 1, "taze": true, "oyuncular": [{"ad": "Ece", "x": 2.5, "z": 1.5, "yuruyen": [[1.7, 3.5], [-5, 9.6, 20], [6, 11.4, 20], [1.6, 17.1], [4.5, 19]]}, {"ad": "Mert", "x": -1.5, "z": 1.5, "yuruyen": [[-0.7, 3.5, 30], [-6.6, 8, 60], [4.6, 13.4, 40], [-0.7, 17], [-3, 19]]}, {"ad": "Ada", "x": 3.5, "z": 1.5, "yuruyen": [[1.5, 2.6, 60], [-4.6, 7.6, 20], [6.6, 12.8, 90], [1, 18.6], [1.5, 20]]}], "kontrol": [["git", -5.5, 8.5, "1. noktaya yürü"], ["git", 5.5, 12.5, "2. nokta"], ["git", 0.5, 17.5, "Bitiş"], ["fonk", "yeniden", "Yeniden başla"]]}
bravo: Dört oyuncu, tek makine, tek döngü. Herkes kendi süresiyle bitirdi ve son kişi bitirince döngü kendini kapattı.

Şimdi makinenin iki ana parçasını sen yaz. `gir`, `bitir`, `gecen` ve `uzak` aşağıda hazır.

`don(c, no)` her turda:

- numarası eskiyse çıkar,
- `parkur` hali olan her oyuncu için `adim` çağırır,
- parkurda kimse kalmadıysa kendini yeniden kurmaz.

`adim(c, p)` tek oyuncuya bakar:

- hotbar'ın üstüne sıradaki noktayı ve `gecen(p)` süresini yazar,
- noktaya 1.5 bloktan yakınsa aşamayı artırır,
- vardığı nokta sonuncuysa `bitir(c, p)` çağırır.

```gorev
`don` ve `adim` fonksiyonlarını yaz. Aşama yine oyuncunun defterinde `parkur` adıyla dursun, bir noktayı geçene `... tamam` mesajı gitsin.
```

```baslangic
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function don(c, no)
{

}

function adim(c, p)
{

}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function gir(c, p)
{
    basla(c, p);
    don(c, c.getServer().getStates().add("parkur_dongu", 1));
}

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function bitir(c, p)
{
    c.send("§e" + p.getName() + " §fbitirdi: §a" + gecen(p).toFixed(1) + " sn");
    temizle(p);
}

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function yeniden(c)
{
    gir(c, c.getSubject());
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```adimlar
1. `don` başına jeton sorusunu yaz, sonra `getAllPlayers()` listesini gez.
2. Parkurda olmayanı atla: `if (!l.get(i).getStates().has("parkur")) continue;`
3. Gezerken içeridekileri say. Sayı 0 değilse `c.scheduleScript(1, function (c2) { don(c2, no); });`
4. `adim` içinde aşamayı oku, `var hedef = NOKTA[asama];` ile noktayı bul, `sendActionBar` ile göster.
5. Yakınsa: son noktaysa `return bitir(c, p);`, değilse aşamayı bir artır ve mesaj gönder.
6. **Çalıştır** ve üç noktayı sırayla yürü.
```

```cozum
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function don(c, no)
{
    if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;

    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    if (kaldi) c.scheduleScript(1, function (c2) { don(c2, no); });
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    p.sendActionBar("§e" + hedef.ad + " §7için koş: §f" + gecen(p).toFixed(1) + " sn");

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function gir(c, p)
{
    basla(c, p);
    don(c, c.getServer().getStates().add("parkur_dongu", 1));
}

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function bitir(c, p)
{
    c.send("§e" + p.getName() + " §fbitirdi: §a" + gecen(p).toFixed(1) + " sn");
    temizle(p);
}

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function yeniden(c)
{
    gir(c, c.getSubject());
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```yanlis
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function don(c, no)
{
    if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;

    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    if (kaldi) c.scheduleScript(1, function (c2) { don(c2, no); });
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    p.sendActionBar("§e" + hedef.ad + " §7için koş: §f" + gecen(p).toFixed(1) + " sn");

    if (uzak(p, hedef) > 1.5) return;

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function gir(c, p)
{
    basla(c, p);
    don(c, c.getServer().getStates().add("parkur_dongu", 1));
}

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function bitir(c, p)
{
    c.send("§e" + p.getName() + " §fbitirdi: §a" + gecen(p).toFixed(1) + " sn");
    temizle(p);
}

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function yeniden(c)
{
    gir(c, c.getSubject());
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```yanlis
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function don(c, no)
{
    if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;

    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) return;

        kaldi++;
        adim(c, l.get(i));
    }

    if (kaldi) c.scheduleScript(1, function (c2) { don(c2, no); });
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    p.sendActionBar("§e" + hedef.ad + " §7için koş: §f" + gecen(p).toFixed(1) + " sn");

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function gir(c, p)
{
    basla(c, p);
    don(c, c.getServer().getStates().add("parkur_dongu", 1));
}

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function bitir(c, p)
{
    c.send("§e" + p.getName() + " §fbitirdi: §a" + gecen(p).toFixed(1) + " sn");
    temizle(p);
}

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function yeniden(c)
{
    gir(c, c.getSubject());
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```yanlis
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function don(c, no)
{
    if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;

    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    c.scheduleScript(1, function (c2) { don(c2, no); });
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    p.sendActionBar("§e" + hedef.ad + " §7için koş: §f" + gecen(p).toFixed(1) + " sn");

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function gir(c, p)
{
    basla(c, p);
    don(c, c.getServer().getStates().add("parkur_dongu", 1));
}

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function bitir(c, p)
{
    c.send("§e" + p.getName() + " §fbitirdi: §a" + gecen(p).toFixed(1) + " sn");
    temizle(p);
}

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function yeniden(c)
{
    gir(c, c.getSubject());
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```ipucu
Döngüde `return` ile `continue` farklıdır. `continue` yalnızca bu oyuncuyu atlar. `return` bütün turu bitirir, sıradaki oyunculara hiç bakılmaz ve döngü bir daha kurulmaz.
```

```ipucu
Son noktanın sırası `NOKTA.length - 1`. Dört nokta var, numaraları 0, 1, 2, 3.
```

```denetim
var DORT = { oyuncular: [{ ad: "Ece", x: 2.5, z: 1.5 }, { ad: "Mert", x: -1.5, z: 1.5 }, { ad: "Ada", x: 3.5, z: 1.5 }] };
function tur(d, a) { [[-5.5, 8.5], [5.5, 12.5], [0.5, 17.5]].forEach(function (n) { if (a) d.gotur(a, n[0], n[1]); else d.isinla(n[0], n[1]); }); }
dene("Herkesin aşaması kendine", function (d) { d.calistir(); d.gotur("Ece", -5.5, 8.5); d.gotur("Mert", -5.5, 8.5); d.gotur("Mert", 5.5, 12.5); var l = ["Ece", "Mert", "Ada"].map(function (a) { return d.kisi(a)._.defter.getNumber("parkur"); }); d.olsun(l.join() === "2,3,1", "Ece bir, Mert iki noktayı geçti, Ada başlangıçta. Defterlerdeki parkur 2, 3, 1 olmalı, şu an " + l.join(", ") + "."); d.olsun(d.gordu("1. nokta tamam", d.kisi("Ece")), "Ece 1. noktayı geçti ama ona \"1. nokta tamam\" mesajı gitmedi."); }, DORT);
dene("Süre kişiye özel", function (d) { d.calistir(); d.bekle(60); d.calistir("yeniden"); d.bekle(26); var a = duz(d.aksiyon().pop() || ""), b = duz(d.aksiyon(d.kisi("Ece")).pop() || ""); d.olsun(/1[.,]\d/.test(a), "Bir saniye önce yeniden başladın, ekranında 1 saniye civarı yazmalı. Yazan: \"" + a + "\""); d.olsun(/4[.,]\d/.test(b), "Ece 4 saniyedir koşuyor, ekranında 4 yazmalı. Yazan: \"" + b + "\""); }, DORT);
dene("Bitiren çıkıyor, ötekiler sürüyor", function (d) { d.calistir(); tur(d, "Ece"); d.olsun(d.gordu("ece bitirdi"), "Ece üç noktayı da geçti ama \"Ece bitirdi\" yazmadı."); d.temizle(); d.gotur("Ada", -5.5, 8.5); d.olsun(d.gordu("1. nokta tamam", d.kisi("Ada")), "Ece bitirdikten sonra Ada'nın noktaları sayılmıyor."); }, DORT);
dene("Herkes bitince döngü duruyor", function (d) { d.calistir(); tur(d, "Ece"); tur(d, "Mert"); tur(d, "Ada"); tur(d); d.bekle(6); d.olsun(!d.ortam.kuyruk.length, "Parkurda kimse kalmadı ama döngü hâlâ dönüyor."); }, DORT);
dene("Yeniden başlayan döngüyü çoğaltmıyor", function (d) { d.calistir(); for (var i = 0; i < 3; i++) { d.calistir("yeniden"); d.bekle(3); } d.bekle(10); var n = d.ortam.kuyruk.length; d.olsun(n === 1, "Üç kez yeniden başlayınca sırada " + n + " döngü bekliyor, 1 olmalı. don, numarası parkur_dongu ile aynı değilse hemen çıkmalı."); }, DORT);
```

## Yarıda çıkan
ortam: {"dunya": "parkur", "gorus": 1, "taze": true, "defterGoster": "herkes", "olaylar": {"player_logout": "cikti", "player_login": "girdi"}, "oyuncular": [{"ad": "Ece", "x": 2.5, "z": 1.5, "yuruyen": [[1.7, 3.5], [-5, 9.6, 20], [6, 11.4, 20], [1.6, 17.1], [4.5, 19]]}], "kontrol": [["cik", "Ece", "Ece çıksın"], ["gir", "Ece", "Ece dönsün"], ["kapat", 60, "Sunucu çöksün"]]}
bravo: Çıkan temizlendi, çökmede temizlenemeyen de girerken temizlendi. Kimse dünden kalan bir yarışa uyanmıyor.

**Çalıştır**, **Ece çıksın**, **Ece dönsün**. Ece parkura girmedi ama hâlâ yarışta: hali defterinde kaldı ve süre o yokken de işledi. Ertesi gün dönseydi parkuru 86 bin saniyede bitirirdi.

Oyuncu çıkarken **Oyuncu: çıkış yaptı** (`player_logout`) tetikleyicisi çalışır. Mappet bunu defteri kaydetmeden **önce** çağırır, yani orada sildiğin satır gerçekten silinir.

Ama bir delik kalır: sunucu çökerse çıkış olayı hiç gelmez. Bu yüzden aynı temizlik girişte de yapılır (**Oyuncu: giriş yaptı**, `player_login`).

```gorev
`temizle(p)` parkura ait iki satırı (`parkur`, `parkur_bas`) silsin. `cikti(c)` ve `girdi(c)` onu çağırsın.
```

```baslangic
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function temizle(p)
{

}

function cikti(c)
{

}

function girdi(c)
{

}

function don(c, no)
{
    if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;

    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    if (kaldi) c.scheduleScript(1, function (c2) { don(c2, no); });
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    p.sendActionBar("§e" + hedef.ad + " §7için koş: §f" + gecen(p).toFixed(1) + " sn");

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function gir(c, p)
{
    basla(c, p);
    don(c, c.getServer().getStates().add("parkur_dongu", 1));
}

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function bitir(c, p)
{
    c.send("§e" + p.getName() + " §fbitirdi: §a" + gecen(p).toFixed(1) + " sn");
    temizle(p);
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```adimlar
1. `temizle` içinde iki satırı sil: `p.getStates().reset("parkur");` ve `p.getStates().reset("parkur_bas");`
2. `cikti` ve `girdi` içine aynı satırı yaz: `temizle(c.getSubject());`
3. **Çalıştır**, **Ece çıksın**, **Ece dönsün**. Artık ekranında süre saymaz.
4. Yeniden **Çalıştır**, **Sunucu çöksün**. Dönenler parkurda olmamalı.
```

```cozum
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function cikti(c)
{
    temizle(c.getSubject());
}

function girdi(c)
{
    temizle(c.getSubject());
}

function don(c, no)
{
    if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;

    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    if (kaldi) c.scheduleScript(1, function (c2) { don(c2, no); });
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    p.sendActionBar("§e" + hedef.ad + " §7için koş: §f" + gecen(p).toFixed(1) + " sn");

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function gir(c, p)
{
    basla(c, p);
    don(c, c.getServer().getStates().add("parkur_dongu", 1));
}

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function bitir(c, p)
{
    c.send("§e" + p.getName() + " §fbitirdi: §a" + gecen(p).toFixed(1) + " sn");
    temizle(p);
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```yanlis
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function cikti(c)
{
    temizle(c.getSubject());
}

function girdi(c)
{

}

function don(c, no)
{
    if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;

    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    if (kaldi) c.scheduleScript(1, function (c2) { don(c2, no); });
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    p.sendActionBar("§e" + hedef.ad + " §7için koş: §f" + gecen(p).toFixed(1) + " sn");

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function gir(c, p)
{
    basla(c, p);
    don(c, c.getServer().getStates().add("parkur_dongu", 1));
}

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function bitir(c, p)
{
    c.send("§e" + p.getName() + " §fbitirdi: §a" + gecen(p).toFixed(1) + " sn");
    temizle(p);
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```yanlis
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function temizle(p)
{
    p.getStates().clear();
}

function cikti(c)
{
    temizle(c.getSubject());
}

function girdi(c)
{
    temizle(c.getSubject());
}

function don(c, no)
{
    if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;

    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    if (kaldi) c.scheduleScript(1, function (c2) { don(c2, no); });
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    p.sendActionBar("§e" + hedef.ad + " §7için koş: §f" + gecen(p).toFixed(1) + " sn");

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function gir(c, p)
{
    basla(c, p);
    don(c, c.getServer().getStates().add("parkur_dongu", 1));
}

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function bitir(c, p)
{
    c.send("§e" + p.getName() + " §fbitirdi: §a" + gecen(p).toFixed(1) + " sn");
    temizle(p);
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```ipucu
`reset("ad")` tek satırı siler. `clear()` bütün defteri siler: para, seviye, görev, hepsi gider.
```

```ipucu
Aynı iki satırı üç yere kopyalama. `bitir` de `temizle` kullanıyor. Yarın üçüncü bir kayıt eklersen tek yere yazarsın.
```

```denetim
var IKI = { oyuncular: [{ ad: "Ece", x: 2.5, z: 1.5 }], olaylar: { player_logout: "cikti", player_login: "girdi" } };
dene("Çıkan oyuncu parkurdan düşüyor", function (d) { d.calistir(); d.gotur("Ece", -5.5, 8.5); d.cikis("Ece"); d.bekle(40); var e = d.giris("Ece"); d.bekle(4); d.olsun(!e._.defter.has("parkur") && !e._.defter.has("parkur_bas"), "Ece çıkıp döndü ama defterinde parkur satırları duruyor."); }, IKI);
dene("Çökmeden sonra da temiz", function (d) { d.calistir(); d.yenidenBaslat(60); d.bekle(4); d.olsun(!d.kisi("Ece")._.defter.has("parkur"), "Sunucu çökünce çıkış olayı gelmez. Ece yeniden girdi ama hâlâ parkurda görünüyor: girişte de temizle."); }, IKI);
dene("Oyuncunun başka kayıtlarına dokunmuyor", function (d) { d.calistir(); d.kisi("Ece")._.defter.setNumber("para", 250); d.cikis("Ece"); var e = d.giris("Ece"); d.olsun(e._.defter.getNumber("para") === 250, "Ece'nin 250 parası vardı, çıkıp dönünce " + e._.defter.getNumber("para") + " kaldı. Yalnız parkur satırlarını sil."); }, IKI);
dene("Çıkarken hemen siliniyor", function (d) { d.calistir(); var e = d.kisi("Ece"); d.cikis("Ece"); d.olsun(!e._.defter.has("parkur") && !e._.defter.has("parkur_bas"), "Ece çıktı ama defterinde parkur satırları kaldı. cikti(c) de temizle çağırmalı."); }, IKI);
```

## Zor hali: sıralama
ortam: {"dunya": "parkur", "gorus": 1, "taze": true, "oyuncular": [{"ad": "Ece", "x": 2.5, "z": 1.5, "yuruyen": [[1.7, 3.5], [-5, 9.6, 20], [6, 11.4, 20], [1.6, 17.1], [4.5, 19]]}, {"ad": "Mert", "x": -1.5, "z": 1.5, "yuruyen": [[-0.7, 3.5, 30], [-6.6, 8, 60], [4.6, 13.4, 40], [-0.7, 17], [-3, 19]]}, {"ad": "Ada", "x": 3.5, "z": 1.5, "yuruyen": [[1.5, 2.6, 60], [-4.6, 7.6, 20], [6.6, 12.8, 90], [1, 18.6], [1.5, 20]]}], "kontrol": [["git", -5.5, 8.5, "1. noktaya yürü"], ["git", 5.5, 12.5, "2. nokta"], ["git", 0.5, 17.5, "Bitiş"], ["fonk", "yeniden", "Yeniden başla"]]}
bravo: Herkesin en iyi süresi tek listede, hızlıdan yavaşa. Parkuru yirmi kez koşan da listede bir kez görünüyor.

Oyuncunun aşaması kişiye aitti, sıralama ise **herkese** ait. Onun yeri sunucunun defteridir.

Liste, JSON yazısı olarak tek satırda durur: `parkur_sira`. Her kayıt `{ ad, sure }`. Tekrar koşan oyuncu ikinci kez eklenmez, daha iyi yaptıysa süresi değişir.

Bir tuzak: `liste.sort()` kendi başına süreye bakmaz, kayıtları yazıya çevirip karşılaştırır. Neye göre dizeceğini sen söylemelisin.

```gorev
`siraya(c, ad, sure)` fonksiyonunu yaz: listeyi oku, oyuncuyu ekle ya da en iyi süresini koru, küçükten büyüğe diz, geri yaz. Sonra herkese `1. Ece 12.4 sn` biçiminde satır satır duyur.
```

```baslangic
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function siraya(c, ad, sure)
{

}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function bitir(c, p)
{
    var sure = gecen(p);

    temizle(p);
    siraya(c, p.getName(), sure);
}

function don(c, no)
{
    if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;

    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    if (kaldi) c.scheduleScript(1, function (c2) { don(c2, no); });
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    p.sendActionBar("§e" + hedef.ad + " §7için koş: §f" + gecen(p).toFixed(1) + " sn");

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function gir(c, p)
{
    basla(c, p);
    don(c, c.getServer().getStates().add("parkur_dongu", 1));
}

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function yeniden(c)
{
    gir(c, c.getSubject());
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```adimlar
1. Listeyi oku. Defter boşsa boş liste olsun: `JSON.parse(d.getString("parkur_sira") || "[]")`
2. Oyuncu listede var mı? `liste.filter(function (k) { return k.ad === ad; })[0]`
3. Yoksa `push`, varsa `eski.sure = Math.min(eski.sure, sure);`
4. Diz: `liste.sort(function (a, b) { return a.sure - b.sure; });`
5. `d.setString("parkur_sira", JSON.stringify(liste));`
6. `liste.forEach` ile her satırı `c.send` ile duyur. Süreyi `toFixed(1)` ile kısalt.
```

```cozum
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function siraya(c, ad, sure)
{
    var d = c.getServer().getStates(),
        liste = JSON.parse(d.getString("parkur_sira") || "[]"),
        eski = liste.filter(function (k) { return k.ad === ad; })[0];

    if (!eski) liste.push({ ad: ad, sure: sure });
    else eski.sure = Math.min(eski.sure, sure);

    liste.sort(function (a, b) { return a.sure - b.sure; });
    d.setString("parkur_sira", JSON.stringify(liste));

    c.send("§6Sıralama");
    liste.forEach(function (k, i)
    {
        c.send("§e" + (i + 1) + ". §f" + k.ad + " §7" + k.sure.toFixed(1) + " sn");
    });
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function bitir(c, p)
{
    var sure = gecen(p);

    temizle(p);
    siraya(c, p.getName(), sure);
}

function don(c, no)
{
    if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;

    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    if (kaldi) c.scheduleScript(1, function (c2) { don(c2, no); });
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    p.sendActionBar("§e" + hedef.ad + " §7için koş: §f" + gecen(p).toFixed(1) + " sn");

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function gir(c, p)
{
    basla(c, p);
    don(c, c.getServer().getStates().add("parkur_dongu", 1));
}

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function yeniden(c)
{
    gir(c, c.getSubject());
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```yanlis
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function siraya(c, ad, sure)
{
    var d = c.getServer().getStates(),
        liste = JSON.parse(d.getString("parkur_sira") || "[]"),
        eski = liste.filter(function (k) { return k.ad === ad; })[0];

    if (!eski) liste.push({ ad: ad, sure: sure });
    else eski.sure = Math.min(eski.sure, sure);

    liste.sort();
    d.setString("parkur_sira", JSON.stringify(liste));

    c.send("§6Sıralama");
    liste.forEach(function (k, i)
    {
        c.send("§e" + (i + 1) + ". §f" + k.ad + " §7" + k.sure.toFixed(1) + " sn");
    });
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function bitir(c, p)
{
    var sure = gecen(p);

    temizle(p);
    siraya(c, p.getName(), sure);
}

function don(c, no)
{
    if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;

    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    if (kaldi) c.scheduleScript(1, function (c2) { don(c2, no); });
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    p.sendActionBar("§e" + hedef.ad + " §7için koş: §f" + gecen(p).toFixed(1) + " sn");

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function gir(c, p)
{
    basla(c, p);
    don(c, c.getServer().getStates().add("parkur_dongu", 1));
}

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function yeniden(c)
{
    gir(c, c.getSubject());
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```yanlis
var NOKTA = [
    { ad: "başlangıç", x: 0.5, z: 3.5 },
    { ad: "1. nokta", x: -5.5, z: 8.5 },
    { ad: "2. nokta", x: 5.5, z: 12.5 },
    { ad: "bitiş", x: 0.5, z: 17.5 }
];

function siraya(c, ad, sure)
{
    var d = c.getServer().getStates(),
        liste = JSON.parse(d.getString("parkur_sira") || "[]"),
        eski = liste.filter(function (k) { return k.ad === ad; })[0];

    liste.push({ ad: ad, sure: sure });

    liste.sort(function (a, b) { return a.sure - b.sure; });
    d.setString("parkur_sira", JSON.stringify(liste));

    c.send("§6Sıralama");
    liste.forEach(function (k, i)
    {
        c.send("§e" + (i + 1) + ". §f" + k.ad + " §7" + k.sure.toFixed(1) + " sn");
    });
}

function main(c)
{
    var l = c.getServer().getAllPlayers();

    for (var i = 0; i < l.size(); i++) gir(c, l.get(i));
}

// ---- Hazır parçalar ----

function bitir(c, p)
{
    var sure = gecen(p);

    temizle(p);
    siraya(c, p.getName(), sure);
}

function don(c, no)
{
    if (c.getServer().getStates().getNumber("parkur_dongu") !== no) return;

    var l = c.getServer().getAllPlayers(),
        kaldi = 0;

    for (var i = 0; i < l.size(); i++)
    {
        if (!l.get(i).getStates().has("parkur")) continue;

        kaldi++;
        adim(c, l.get(i));
    }

    if (kaldi) c.scheduleScript(1, function (c2) { don(c2, no); });
}

function adim(c, p)
{
    var d = p.getStates(),
        asama = d.getNumber("parkur"),
        hedef = NOKTA[asama];

    p.sendActionBar("§e" + hedef.ad + " §7için koş: §f" + gecen(p).toFixed(1) + " sn");

    if (uzak(p, hedef) > 1.5) return;
    if (asama === NOKTA.length - 1) return bitir(c, p);

    d.setNumber("parkur", asama + 1);
    p.send("§a" + hedef.ad + " §7tamam");
}

function gir(c, p)
{
    basla(c, p);
    don(c, c.getServer().getStates().add("parkur_dongu", 1));
}

function basla(c, p)
{
    var d = p.getStates();

    d.setNumber("parkur", 1);
    d.setNumber("parkur_bas", Date.now());
    p.send("§6Parkur başladı");
}

function temizle(p)
{
    p.getStates().reset("parkur");
    p.getStates().reset("parkur_bas");
}

function gecen(p)
{
    return (Date.now() - p.getStates().getNumber("parkur_bas")) / 1000;
}

function yeniden(c)
{
    gir(c, c.getSubject());
}

function uzak(p, n)
{
    var k = p.getPosition();

    return Math.sqrt(Math.pow(k.x - n.x, 2) + Math.pow(k.z - n.z, 2));
}
```

```ipucu
Boş defterde `getString` boş yazı verir. `JSON.parse("")` hata verir, bu yüzden `|| "[]"` gerekir.
```

```ipucu
`filter(...)[0]` listede olan kaydın **kendisini** verir, kopyasını değil. `eski.sure` satırını değiştirince liste de değişir.
```

```denetim
var DORT = { oyuncular: [{ ad: "Ece", x: 2.5, z: 1.5 }, { ad: "Mert", x: -1.5, z: 1.5 }, { ad: "Ada", x: 3.5, z: 1.5 }] };
function tur(d, a) { [[-5.5, 8.5], [5.5, 12.5], [0.5, 17.5]].forEach(function (n) { if (a) d.gotur(a, n[0], n[1]); else d.isinla(n[0], n[1]); }); }
function satirlar(d) { return d.sohbet().map(duz).filter(function (s) { return /^\d+\./.test(s) && /sn/.test(s); }); }
dene("Hızlı olan önde", function (d) { d.calistir(); d.bekle(180); tur(d, "Mert"); d.bekle(40); d.temizle(); tur(d, "Ece"); var l = satirlar(d); d.olsun(l.length === 2 && /Mert/.test(l[0]) && /Ece/.test(l[1]), "Mert yaklaşık 10, Ece 12 saniyede bitirdi. Beklenen sıra Mert, Ece. Duyurulan: " + (l.join(" / ") || "hiçbir şey")); }, DORT);
dene("Kısa ve uzun süre karışmıyor", function (d) { d.ortam.defter.setString("parkur_sira", JSON.stringify([{ ad: "Ada", sure: 100.5 }, { ad: "Mert", sure: 9.8 }])); d.calistir(); d.bekle(380); d.temizle(); tur(d, "Ece"); var l = satirlar(d); d.olsun(l.length === 3 && /Mert/.test(l[0]) && /Ece/.test(l[1]) && /Ada/.test(l[2]), "Listede Ada 100.5 ve Mert 9.8 vardı, Ece 20 saniyede bitirdi. Sıra Mert, Ece, Ada olmalı. Duyurulan: " + (l.join(" / ") || "hiçbir şey")); }, DORT);
dene("Tekrar koşan listede bir kez", function (d) { d.calistir(); tur(d); d.calistir("yeniden"); d.bekle(100); d.temizle(); tur(d); var l = satirlar(d); d.olsun(l.length === 1, "Aynı oyuncu iki kez bitirdi, listede " + l.length + " satır var. 1 olmalı."); d.olsun(/ 0[.,]\d| 1[.,]\d/.test(l[0]), "İlk koşu daha hızlıydı, listede en iyi süre kalmalı. Yazan: " + l[0]); }, DORT);
dene("Daha iyi süre eskisinin yerine geçiyor", function (d) { d.ortam.defter.setString("parkur_sira", JSON.stringify([{ ad: d.oyuncu.getName(), sure: 99.5 }])); d.calistir(); d.temizle(); tur(d); var l = satirlar(d); d.olsun(l.length === 1 && !/99/.test(l[0]), "Eski süren 99.5 saniyeydi, bu kez çok daha hızlı bitirdin ama listede " + (l[0] || "hiçbir şey") + " yazıyor."); }, DORT);
```

## Son

- Makine bir tane, hal kişi başına. Kişiye ait olan `p.getStates()` içinde, herkese ait olan sunucunun defterinde durur.
- Tek döngü herkesi gezer. Her girişte jeton artar, en yeni döngü sürer.
- Çıkışta temizle, girişte de temizle. Çökme çıkış olayı göndermez.

Durum makinesi bitti: haller, geçişler, süreler ve oyuncu başına kopyalar. Sıradaki bölümde ekranda uçan bir şey yapacaksın. Asadan çıkan ilk ateş topunu bir sonraki derste havalandırıyorsun.
