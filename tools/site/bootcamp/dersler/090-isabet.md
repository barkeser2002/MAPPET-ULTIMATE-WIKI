# İsabet: kime değdi
slug: isabet
seviye: zor
bolum: Yetenek sistemi
sure: 14
simge: bow
ozet: Ateş topun zombiye değsin, canını yaksın, geri savursun. Sana ve takım arkadaşına dokunmasın.
hedef: Merminin değdiği varlığı bulacak, atanı ve dostu ayıklayacak, hasarı doğru kişinin adına vereceksin.

Karanlıkta el yordamıyla yürüyen biri her adımda durup kollarını açar: "Yakınımda bir şey var mı?" Mermin de öyle ilerleyecek. Her adımda çevresine soracak.

Sormak kolay, **doğru cevabı seçmek** zor. İlk bulduğu şey hedef olmayabilir. Hatta ilk bulduğu şey sensin.

## Elinde patlayan top
ortam: {"dunya": "atis", "tetik": "sagtik", "elde": "blaze_rod", "gorus": 1, "yandan": true, "taze": true, "gercekHasar": true, "hasarSayisi": true, "varliklar": [["item", 0.5, 5.5, {"esyasi": "bone"}], ["zombie", 0.5, 10.5, {"yaw": 180}]]}
bravo: Top önce seni, sonra yerdeki kemiği atladı ve zombiyi buldu.

`carpti` topun çevresindeki 1,5 blokta kim var diye bakıyor ve listenin ilkini veriyor. **Çalıştır**: top daha elinden çıkarken patlıyor. Yazan ad da senin adın.

Çünkü ilk adımda top gözünün bir blok önünde, yani sen hâlâ 1,5 blokluk dairenin içindesin. Merminin sorduğu "yakınımda kim var" sorusunun ilk cevabı hep **atandır**.

Yolda bir de kemik duruyor. Yere düşmüş eşya da bir varlıktır ve listede çıkar. Canı olmayanı da elemelisin.

```gorev
`carpti` yakındakileri tek tek gezsin. Atanı ve canlı olmayanı (`isLivingBase()` false) atlasın, kalan ilk varlığı versin. Kimse yoksa `null` dönsün.
```

```baslangic
function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    return yakin.size() > 0 ? yakin.get(0) : null;
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function isabet(c, m, v, atan)
{
    patla(c, m);
    c.send("§cDeğdi: §f" + v.getName());
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```adimlar
1. Tek satırlık `return` yerine listeyi gez: `for (var i = 0; i < yakin.size(); i++)`
2. Kutuya al: `var v = yakin.get(i);`
3. Aranmayanı atla: `if (v.isSame(atan) || !v.isLivingBase()) continue;`
4. Buraya gelen hedeftir: `return v;`
5. Döngünün altına `return null;` yaz.
6. **Çalıştır**. "Değdi: Zombie" yazmalı.
```

```cozum
function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        return v;
    }

    return null;
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function isabet(c, m, v, atan)
{
    patla(c, m);
    c.send("§cDeğdi: §f" + v.getName());
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```baska
function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (!v.isSame(atan) && v.isLivingBase()) return v;
    }

    return null;
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function isabet(c, m, v, atan)
{
    patla(c, m);
    c.send("§cDeğdi: §f" + v.getName());
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```yanlis
function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v === atan || !v.isLivingBase()) continue;

        return v;
    }

    return null;
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function isabet(c, m, v, atan)
{
    patla(c, m);
    c.send("§cDeğdi: §f" + v.getName());
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```yanlis
function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v.isSame(atan)) continue;

        return v;
    }

    return null;
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function isabet(c, m, v, atan)
{
    patla(c, m);
    c.send("§cDeğdi: §f" + v.getName());
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```ipucu
`v === atan` burada çalışmaz. Mappet her aramada aynı oyuncu için yeni bir kutu verir, iki kutu birbirine eşit değildir. Aynı kişi mi diye `isSame` ile sorulur.
```

```ipucu
`return null;` döngünün **dışında**, en sonda durur. İçeride olursa yalnızca ilk varlığa bakılır.
```

```denetim
dene("Zombiye değiyor", function (d) { d.calistir(); d.bekle(25); var s = d.sonMesaj(); d.olsun(d.gordu("degdi: zombie"), "Zombiye değmeliydi. Yazan: \"" + (s || "hiçbir şey") + "\""); d.olsun(!d.gordu("degdi: oyuncu"), "Top atanın kendisine değdi."); }, { gercekHasar: true, varliklar: [["zombie", 0.5, 10.5]] });
dene("Yerdeki eşyayı geçiyor", function (d) { d.calistir(); d.bekle(25); d.olsun(d.gordu("degdi: zombie"), "Top yolda duran eşyaya takıldı. Canlı olmayanı atla."); }, { gercekHasar: true, varliklar: [["item", 0.5, 5.5, { esyasi: "bone" }], ["zombie", 0.5, 10.5]] });
dene("Kimse yoksa sönüp bitiyor", function (d) { d.calistir(); d.bekle(40); d.olsun(!d.gordu("degdi"), "Yol boştu ama \"" + d.sonMesaj() + "\" yazdı."); d.olsun(d.iz("largesmoke").length === 1, "Yol boşken top sonuna kadar gidip sönmeliydi."); }, { varliklar: [] });
dene("Yanında eşya duran zombiye de değiyor", function (d) { d.ortam.varliklar[0]._.y = 65; d.calistir(); d.bekle(25); d.olsun(d.gordu("degdi: zombie"), "Zombinin yanındaki taşın üstünde bir eşya duruyordu ve top zombiyi görmeden geçti. Atlamak için return değil continue yaz."); }, { gercekHasar: true, bloklar: [["stonebrick", 1, 64, 10]], varliklar: [["item", 1.4, 10.5, { esyasi: "bone" }], ["zombie", 0.5, 10.5]] });
```

## Kimin eseri?
ortam: {"ad": "Oyuncu", "dunya": "atis", "tetik": "sagtik", "elde": "blaze_rod", "gorus": 1, "yandan": true, "taze": true, "gercekHasar": true, "hasarSayisi": true, "varliklar": [["zombie", 0.5, 10.5, {"can": 12, "yaw": 180}]], "olaylar": {"entity_death": "oldu"}}
bravo: Zombi savruldu, ikinci topta düştü ve sunucu bunu senin hanene yazdı.

Top zombiye değiyor ve `damage(8)` canını yakıyor. Zombiyi indirmek için iki kez at. Sohbette ne yazdı? "Kimin yaptığı belli değil."

`damage` hasarı **sahipsiz** verir, boşluğa düşmek gibi. Öldürme görevi saymaz, ölüm mesajında adın geçmez, zombi sana kızmaz. Zırhı da hesaba katmaz. `damageAs(atan, 8)` ise "bunu o yaptı" der.

Vuruş bir de **hissedilmeli**: ses, parçacık ve itme. Sesi ve parçacığı `patla` veriyor. İtmeyi sen ekle: topun gittiği yöne ve biraz yukarı.

```gorev
`isabet` 8 hasarı `damageAs` ile atanın adına versin. Sonra varlığı topun yönünde (`m.yon.x` ve `m.yon.z`, 0.3 ile çarpılmış) ve 0.15 yukarı itsin.
```

```baslangic
function isabet(c, m, v, atan)
{
    patla(c, m);
    v.damage(8);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        return v;
    }

    return null;
}

function oldu(c)
{
    var vuran = c.getObject();

    if (vuran) c.send("§6" + vuran.getName() + " §fbir " + c.getSubject().getName() + " indirdi");
    else c.send("§7" + c.getSubject().getName() + " öldü, kimin yaptığı belli değil");
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```adimlar
1. `v.damage(8);` satırını değiştir: `v.damageAs(atan, 8);`. Önce kimin vurduğu, sonra ne kadar.
2. Altına itmeyi ekle: `v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);`
3. **Çalıştır**, bir saniye bekle, **Eşyaya sağ tıkla**. İkinci topta zombi düşer ve sohbette adın yazar.
```

```cozum
function isabet(c, m, v, atan)
{
    patla(c, m);
    v.damageAs(atan, 8);
    v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        return v;
    }

    return null;
}

function oldu(c)
{
    var vuran = c.getObject();

    if (vuran) c.send("§6" + vuran.getName() + " §fbir " + c.getSubject().getName() + " indirdi");
    else c.send("§7" + c.getSubject().getName() + " öldü, kimin yaptığı belli değil");
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```yanlis
function isabet(c, m, v, atan)
{
    patla(c, m);
    v.damage(8);
    v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        return v;
    }

    return null;
}

function oldu(c)
{
    var vuran = c.getObject();

    if (vuran) c.send("§6" + vuran.getName() + " §fbir " + c.getSubject().getName() + " indirdi");
    else c.send("§7" + c.getSubject().getName() + " öldü, kimin yaptığı belli değil");
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```yanlis
function isabet(c, m, v, atan)
{
    patla(c, m);
    v.damageAs(atan, 8);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        return v;
    }

    return null;
}

function oldu(c)
{
    var vuran = c.getObject();

    if (vuran) c.send("§6" + vuran.getName() + " §fbir " + c.getSubject().getName() + " indirdi");
    else c.send("§7" + c.getSubject().getName() + " öldü, kimin yaptığı belli değil");
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```yanlis
function isabet(c, m, v, atan)
{
    patla(c, m);
    v.damageAs(v, 8);
    v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        return v;
    }

    return null;
}

function oldu(c)
{
    var vuran = c.getObject();

    if (vuran) c.send("§6" + vuran.getName() + " §fbir " + c.getSubject().getName() + " indirdi");
    else c.send("§7" + c.getSubject().getName() + " öldü, kimin yaptığı belli değil");
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```ipucu
`damageAs` iki şey ister: `v.damageAs(atan, 8)`. Hasarı yiyen noktanın solunda, vuran parantezin içinde.
```

```ipucu
`setMotion` eski hareketi siler, `addMotion` üstüne ekler. İtme için ikincisi iyidir: `damageAs` zaten biraz savurmuştur, sen üstüne koyarsın.
```

```denetim
var HEDEF = { gercekHasar: true, varliklar: [["zombie", 0.5, 10.5, { can: 12 }]], olaylar: { entity_death: "oldu" } };
dene("Hasar atanın hanesine yazılıyor", function (d) { var z = d.ortam.varliklar[0]._, tepe = z.y; d.calistir(); for (var i = 0; i < 30; i++) { d.bekle(1); tepe = Math.max(tepe, z.y); } d.olsun(tepe < 66.3, "Top zombiyi " + (tepe - 64).toFixed(1) + " blok havaya fırlattı. Yukarı itme 0.15 olmalı."); d.olsun(12 - z.can < 0.5 || 12 - z.can > 6.5, "İlk top yalnız " + (12 - z.can).toFixed(1) + " can götürdü. damageAs(atan, 8) ile 8 hasar ver."); d.olsun(d.ortam.varliklar.length === 1 && d.ortam.varliklar[0]._.can < 12, "İlk top zombinin canını yakmalı ama öldürmemeli."); d.calistir(); d.bekle(30); d.olsun(d.gordu("indirdi"), "İki top zombiyi indirdi ama sohbette \"" + (d.sonMesaj() || "hiçbir şey") + "\" yazdı. Hasarı atanın adına ver."); d.olsun(d.gordu("oyuncu bir zombie"), "Ölüm atanın adına yazılmadı: \"" + d.sonMesaj() + "\""); }, HEDEF);
dene("Zombi topun yönünde savruluyor", function (d) { var z = d.ortam.varliklar[0]._; d.calistir(); d.bekle(35); d.olsun(z.z - 10.5 > 4.6, "Zombi " + (z.z - 10.5).toFixed(1) + " blok geri gitti. damageAs biraz savurur, addMotion eklenince 5 bloktan fazla gitmeli."); }, HEDEF);
dene("Çapraz atınca çapraz savruluyor", function (d) { var z = d.ortam.varliklar[0]._; z.x = 7.5; z.z = 7.5; d.ben.yaw = -45; d.calistir(); d.bekle(35); var x = z.x - 7.5, y = z.z - 7.5; d.olsun(x > 3 && x < 6 && Math.abs(x - y) < 0.7, "Çapraz atılan top zombiyi x yönünde " + x.toFixed(1) + ", z yönünde " + y.toFixed(1) + " blok itti; ikisi de 4 civarı olmalı. addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3)"); }, HEDEF);
```

## Neden damageAs?
Öldürme görevi olan bir oyuncu, zombiyi senin ateş topunla indirdi. Script `v.damage(8)` kullanıyor. Görev sayacı artar mı?

```secenek
- [ ] Artar, zombi öldü ya. :: Zombi öldü ama kimin öldürdüğü bilinmiyor. Görev, ölümün arkasındaki oyuncuya bakar.
- [x] Artmaz, çünkü ölümün sahibi yok. :: Doğru. `damage` sahipsizdir. `damageAs(atan, 8)` yazınca ölümün kimin eseri olduğu bilinir ve görev sayar.
- [ ] Artar ama zombinin zırhı hasarı azaltır. :: Tam tersi: `damage` zırha bakmaz, `damageAs` bakar. Görev ise ikisinden yalnız `damageAs` ile sayar.
```

## Delip geçen top
ortam: {"dunya": "atis", "tetik": "sagtik", "elde": "blaze_rod", "gorus": 1, "yandan": true, "taze": true, "gercekHasar": true, "hasarSayisi": true, "varliklar": [["zombie", 0.5, 6.5, {"yaw": 180}], ["zombie", 0.5, 10.5, {"yaw": 180}], ["zombie", 0.5, 14.5, {"yaw": 180}]]}
bravo: Üç zombi, üç vuruş. Top aynı zombinin yanında birkaç tick kalsa da onu bir kez sayıyor.

Bu top ilk hedefte durmuyor, yolundaki herkese değiyor. **Çalıştır** ve sese kulak ver: her zombide birden çok patlama var, zombiler de fazla uçuyor.

Top bir blok ilerlediğinde aynı zombi hâlâ 1,5 blok içinde. Bu yüzden art arda birkaç tick bulunuyor. Canı yalnızca bir kez azaldı, çünkü Minecraft yeni vurulan varlığı kısa süre korur ("sayılmadı" yazısı). Ama ses, parçacık ve itme her seferinde yeniden işledi.

Çare, topun cebine bir **vurulanlar listesi** koymak. Listeye varlığın kendisini değil, değişmeyen kimlik numarasını yaz.

```gorev
`tara` her varlığa topun bütün yolculuğunda **bir kez** `isabet` çağırsın. Vurduklarının kimliğini `m.vurulan` listesinde tut.
```

```baslangic
function tara(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        isabet(c, m, v, atan);
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20, vurulan: [] }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);
    tara(c, m, atan);

    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function isabet(c, m, v, atan)
{
    patla(c, m);
    v.damageAs(atan, 5);
    v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```adimlar
1. Kimliği yazıya çevirip al: `var kim = String(v.getUniqueId());`
2. Listede varsa atla: `if (m.vurulan.indexOf(kim) >= 0) continue;`
3. Yoksa ekle: `m.vurulan.push(kim);`. Sonra `isabet` çalışsın.
4. **Çalıştır**. Üç zombi, üç patlama.
```

```cozum
function tara(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        var kim = String(v.getUniqueId());

        if (m.vurulan.indexOf(kim) >= 0) continue;

        m.vurulan.push(kim);
        isabet(c, m, v, atan);
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20, vurulan: [] }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);
    tara(c, m, atan);

    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function isabet(c, m, v, atan)
{
    patla(c, m);
    v.damageAs(atan, 5);
    v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```yanlis
function tara(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        var kim = v;

        if (m.vurulan.indexOf(kim) >= 0) continue;

        m.vurulan.push(kim);
        isabet(c, m, v, atan);
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20, vurulan: [] }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);
    tara(c, m, atan);

    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function isabet(c, m, v, atan)
{
    patla(c, m);
    v.damageAs(atan, 5);
    v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```yanlis
function tara(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        if (m.vurulan.length) continue;

        m.vurulan.push(String(v.getUniqueId()));
        isabet(c, m, v, atan);
    }
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20, vurulan: [] }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);
    tara(c, m, atan);

    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function isabet(c, m, v, atan)
{
    patla(c, m);
    v.damageAs(atan, 5);
    v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```ipucu
`m.vurulan.push(v)` işe yaramaz. Sonraki tickte aynı zombi için yeni bir kutu gelir ve `indexOf` onu listede bulamaz.
```

```ipucu
Liste topun kaydında durur, scriptin tepesinde değil. Yeni top, boş listeyle doğar ve aynı zombiye yeniden vurabilir.
```

```denetim
var UC = { gercekHasar: true, varliklar: [["zombie", 0.5, 6.5], ["zombie", 0.5, 10.5], ["zombie", 0.5, 14.5]] };
function patlama(d) { return d.iz("lava").length; }
dene("Üç zombi, üç vuruş", function (d) { d.calistir(); d.bekle(30); d.olsun(patlama(d) === 3, "Üç zombi vardı, " + patlama(d) + " patlama oldu. Her zombiye bir kez."); var c = d.ortam.varliklar.map(function (v) { return v._.can; }); d.olsun(c.every(function (n) { return n < 20; }), "Bazı zombiler hiç hasar almadı. Kalan canlar: " + c.map(function (n) { return n.toFixed(0); }).join(", ")); }, UC);
dene("Yeni top yeniden vuruyor", function (d) { d.calistir(); d.bekle(30); var z = d.ortam.varliklar[1]._; z.x = 0.5; z.z = 10.5; z.vx = z.vz = 0; var c = z.can; d.temizle(); d.calistir(); d.bekle(30); d.olsun(z.can < c, "İkinci top zombiye hasar vermedi. Liste her topta boş başlamalı."); }, UC);
dene("Dip dibe duran iki zombi", function (d) { d.calistir(); d.bekle(30); var c = d.ortam.varliklar.map(function (v) { return v._.can; }); d.olsun(c.every(function (n) { return n < 20; }), "Dip dibe duran zombilerden biri hiç hasar almadı. Daha önce vurulanı atlarken return değil continue yaz, yoksa ötekilere bakılmaz."); }, { gercekHasar: true, varliklar: [["zombie", 0.5, 6.5], ["zombie", 0.5, 7.6], ["zombie", 0.5, 8.4]] });
```

## Dostu tanıyan top
ortam: {"dunya": "atis", "tetik": "sagtik", "elde": "blaze_rod", "gorus": 1, "yandan": true, "taze": true, "gercekHasar": true, "hasarSayisi": true, "varliklar": [["zombie", 0.5, 10.5, {"yaw": 180}]], "defter": {"takim": "mavi"}, "oyuncular": [{"ad": "Ece", "x": 0.9, "z": 5.5, "yaw": 0, "defterde": {"takim": "mavi"}}]}
bravo: Top Ece'nin yanından geçti, zombiyi savurdu. Atan ve dost güvende, hedef değil.

Ece senin takımında ve tam atış yolunda duruyor. Takım, oyuncuların defterinde `takim` satırında yazıyor. İkinizde de `mavi`.

Dostu ayıklarken iki tuzak var:

- Zombinin defteri yoktur: `getStates()` ona `null` verir. Önce `isPlayer()` diye sor.
- Takımı olmayan iki oyuncunun satırı da boştur, `"" === ""` doğru çıkar ve ikisi "dost" sayılır. Boş takım dostluk değildir.

```gorev
Üç parçayı da yaz. `hedefMi(v, atan)`: canlıysa, atan değilse ve atanın takımından değilse `true`. `carpti`: 1.5 blok içindeki ilk hedefi ya da `null` versin. `isabet`: patlat, atanın adına 6 hasar ver, `addMotion` ile topun yönünde (0.3 ile çarpılmış) ve 0.15 yukarı it.
```

```baslangic
function hedefMi(v, atan)
{

}

function carpti(c, m, atan)
{

}

function isabet(c, m, v, atan)
{

}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```adimlar
1. `hedefMi` ilk satırı: atan ya da cansızsa `return false;`
2. Oyuncu değilse hedeftir: `if (!v.isPlayer()) return true;`
3. Oyuncuysa takımını oku. Boşsa ya da seninkinden farklıysa hedeftir: `return !takim || takim !== atan.getStates().getString("takim");`
4. `carpti` listeyi gezsin, `hedefMi` diyen ilk varlığı versin.
5. `isabet` içinde üç satır: `patla`, `damageAs`, `addMotion`.
6. **Çalıştır**. Ece kımıldamamalı, zombi savrulmalı.
```

```cozum
function hedefMi(v, atan)
{
    if (v.isSame(atan) || !v.isLivingBase()) return false;
    if (!v.isPlayer()) return true;

    var takim = v.getStates().getString("takim");

    return !takim || takim !== atan.getStates().getString("takim");
}

function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (hedefMi(yakin.get(i), atan)) return yakin.get(i);
    }

    return null;
}

function isabet(c, m, v, atan)
{
    patla(c, m);
    v.damageAs(atan, 6);
    v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```yanlis
function hedefMi(v, atan)
{
    if (v.isSame(atan) || !v.isLivingBase()) return false;

    var takim = v.getStates().getString("takim");

    return !takim || takim !== atan.getStates().getString("takim");
}

function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (hedefMi(yakin.get(i), atan)) return yakin.get(i);
    }

    return null;
}

function isabet(c, m, v, atan)
{
    patla(c, m);
    v.damageAs(atan, 6);
    v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```yanlis
function hedefMi(v, atan)
{
    if (v.isSame(atan) || !v.isLivingBase()) return false;
    if (!v.isPlayer()) return true;

    var takim = v.getStates().getString("takim");

    return takim !== atan.getStates().getString("takim");
}

function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (hedefMi(yakin.get(i), atan)) return yakin.get(i);
    }

    return null;
}

function isabet(c, m, v, atan)
{
    patla(c, m);
    v.damageAs(atan, 6);
    v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```yanlis
function hedefMi(v, atan)
{
    if (v.isSame(atan) || !v.isLivingBase()) return false;
    if (!v.isPlayer()) return true;

    return false;
}

function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        if (hedefMi(yakin.get(i), atan)) return yakin.get(i);
    }

    return null;
}

function isabet(c, m, v, atan)
{
    patla(c, m);
    v.damageAs(atan, 6);
    v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```ipucu
"Kime vurulur" kuralını tek fonksiyonda tut. Yarın şehir içinde vurmayı kapatmak istersen bir satır eklersin, bütün mermilerin aynı kurala uyar.
```

```ipucu
Sıra önemli: önce `isPlayer()`, sonra `getStates()`. Tersini yazarsan zombide script durur.
```

```denetim
function ORT(ece, sen) { return { gercekHasar: true, defter: sen ? { takim: sen } : {}, varliklar: [["zombie", 0.5, 10.5]], oyuncular: [{ ad: "Ece", x: 0.9, z: 5.5, defterde: ece ? { takim: ece } : {} }] }; }
function can(d) { return d.kisi("Ece")._.can; }
dene("Dostu geçip zombiye değiyor", function (d) { d.calistir(); d.bekle(30); d.olsun(can(d) === 20, "Ece aynı takımda ama top ona değdi, canı " + can(d).toFixed(0) + " kaldı."); var z = d.ortam.varliklar[0]._; d.olsun(z.can > 19.5 || z.can < 15, "Zombinin canı yalnız " + (20 - z.can).toFixed(1) + " azaldı. damageAs(atan, 6) ile 6 hasar ver."); d.olsun(z.can < 15, "Zombi hasar almadı, canı " + z.can.toFixed(0) + "."); d.olsun(z.z < 11.3 || z.z > 12.5, "Zombi yalnız " + (z.z - 10.5).toFixed(1) + " blok kaydı. damage canı yakar ama savurmaz; damageAs(atan, 6) hem atanın adına yazar hem savurur."); d.olsun(z.z > 12.5, "Zombi hasar aldı ama savrulmadı."); }, ORT("mavi", "mavi"));
dene("Rakip takım hedeftir", function (d) { d.calistir(); d.bekle(30); d.olsun(can(d) < 20, "Ece kırmızı takımda, sen mavi. Top ona değmeliydi."); }, ORT("kirmizi", "mavi"));
dene("Takımı olmayanlar dost sayılmıyor", function (d) { d.calistir(); d.bekle(30); d.olsun(d.ben.can === 20, "İkinizin de takımı yok ve top daha çıkarken sana değdi, canın " + d.ben.can.toFixed(0) + " kaldı. hedefMi içinde v.isSame(atan) sor."); d.olsun(can(d) < 20, "İkinizin de takımı yok ama top Ece'yi dost sayıp geçti. Boş takımı ayrıca ele."); }, ORT("", ""));
dene("Eşyayı geçiyor, değdiğinde patlayıp itiyor", function (d) { d.ben.yaw = -45; d.calistir(); d.bekle(35); var v = d.ortam.varliklar[1]._, x = v.x - 7.5, z = v.z - 7.5; d.olsun(v.can < 15, "Zombi hasar almadı. Yerdeki eşya hedef değildir: v.isLivingBase() sor."); d.olsun(d.iz("lava").length === 1, "Top değdiği yerde bir kez patlamalıydı, " + d.iz("lava").length + " patlama oldu."); d.olsun(x > 3 && x < 6 && Math.abs(x - z) < 0.7, "Çapraz atılan top zombiyi x yönünde " + x.toFixed(1) + ", z yönünde " + z.toFixed(1) + " blok itti; ikisi de 4 civarı olmalı. addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3)"); }, { gercekHasar: true, varliklar: [["item", 4, 4, { esyasi: "bone" }], ["zombie", 7.5, 7.5]], oyuncular: [] });
dene("Dostla zombi yan yanayken zombiyi buluyor", function (d) { d.calistir(); d.bekle(30); d.olsun(d.ortam.varliklar[0]._.can < 15, "Dostun zombinin yanındayken top ikisini de geçti. carpti, yakındaki ilk varlık hedef değilse ötekilere de bakmalı: return null döngüden sonra gelir."); d.olsun(can(d) === 20, "Dostun zombinin yanındaydı ve top ona değdi, canı " + can(d).toFixed(0) + " kaldı."); }, { gercekHasar: true, defter: { takim: "mavi" }, varliklar: [["zombie", 0.5, 10.5]], oyuncular: [{ ad: "Ece", x: 0.9, z: 10.5, defterde: { takim: "mavi" } }] });
dene("Menzil ve itme görevdeki kadar", function (d) { var l = d.ortam.varliklar, u = l[0]._, y = l[1]._, tepe = y.y; d.calistir(); for (var i = 0; i < 30; i++) { d.bekle(1); tepe = Math.max(tepe, y.y); } d.olsun(u.can === 20, "Yolun 1.7 blok yanındaki zombi vuruldu. getEntities yarıçapı 1.5 olmalı."); d.olsun(y.can < 20, "Top 1.2 blok yanından geçtiği zombiye değmedi. getEntities yarıçapı 1.5 olmalı."); d.olsun(tepe < 66.3, "Top zombiyi " + (tepe - 64).toFixed(1) + " blok havaya fırlattı. Yukarı itme 0.15 olmalı."); }, { gercekHasar: true, varliklar: [["zombie", 2.2, 5.5], ["zombie", -0.7, 9.5]], oyuncular: [] });
```

## Zor hali: kafadan vuruş
ortam: {"dunya": "atis", "tetik": "sagtik", "elde": "blaze_rod", "gorus": 1, "yandan": true, "taze": true, "gercekHasar": true, "hasarSayisi": true, "varliklar": [["zombie", 0.5, 8.5, {"can": 60, "yaw": 180}]], "kontrol": [["bak", 0, 0, "Kafaya nişan al"], ["bak", 0, 7, "Gövdeye nişan al"]]}
bravo: Göz hizasına gelen top iki kat vuruyor, atan da bunu görüyor ve duyuyor.

Topun değdiği andaki yüksekliği belli: `m.y`. Varlığın gözü de belli: konumu artı `getEyeHeight()`. Top gözün en çok çeyrek blok altındaysa ya da üstündeyse kafadır.

Sabit bir sayı yazma. Zombinin gözü 1,74 blokta, örümceğinki 0,65 blokta. `getEyeHeight()` her varlık için doğrusunu verir.

```gorev
Kafaya değen top 12, gövdeye değen 6 hasar versin. Göz hizasının 0.25 altından yukarısı kafa sayılsın. Kafa vuruşunda atanın ekranına (action bar) `KAFADAN!` yazsın.
```

```baslangic
function isabet(c, m, v, atan)
{
    patla(c, m);
    v.damageAs(atan, 6);
    v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        return v;
    }

    return null;
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```adimlar
1. En üste soruyu koy: `var kafa = m.y > v.getPosition().y + v.getEyeHeight() - 0.25;`
2. Hasarı ona göre seç: `v.damageAs(atan, kafa ? 12 : 6);`
3. Kafaysa haber ver: `if (kafa) atan.sendActionBar("§6§lKAFADAN!");`. İstersen bir de ses çal.
4. **Kafaya nişan al** ve sağ tıkla, sonra **Gövdeye nişan al** ve sağ tıkla. Sayıları karşılaştır.
```

```cozum
function isabet(c, m, v, atan)
{
    var kafa = m.y > v.getPosition().y + v.getEyeHeight() - 0.25;

    patla(c, m);
    v.damageAs(atan, kafa ? 12 : 6);
    v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);

    if (!kafa) return;

    atan.sendActionBar("§6§lKAFADAN!");
    atan.playSound("minecraft:entity.experience_orb.pickup", m.x, m.y, m.z, 1, 1.6);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        return v;
    }

    return null;
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```yanlis
function isabet(c, m, v, atan)
{
    var kafa = m.y > v.getEyeHeight() - 0.25;

    patla(c, m);
    v.damageAs(atan, kafa ? 12 : 6);
    v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);

    if (!kafa) return;

    atan.sendActionBar("§6§lKAFADAN!");
    atan.playSound("minecraft:entity.experience_orb.pickup", m.x, m.y, m.z, 1, 1.6);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        return v;
    }

    return null;
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```yanlis
function isabet(c, m, v, atan)
{
    var kafa = m.y > v.getPosition().y + v.getEyeHeight() - 0.25;

    patla(c, m);
    v.damageAs(atan, 6);
    if (kafa) v.damageAs(atan, 6);
    v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);

    if (!kafa) return;

    atan.sendActionBar("§6§lKAFADAN!");
    atan.playSound("minecraft:entity.experience_orb.pickup", m.x, m.y, m.z, 1, 1.6);
}

function main(c)
{
    ates(c, c.getSubject());
}

// ---- Hazır parçalar ----

function ates(c, p)
{
    var k = p.getPosition();

    ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20 }, p);
}

function ilerle(c, m, atan)
{
    m.x += m.yon.x;
    m.y += m.yon.y;
    m.z += m.yon.z;
    m.omur--;

    iz(c, m);

    var v = carpti(c, m, atan);

    if (v) return isabet(c, m, v, atan);
    if (m.omur <= 0) return son(c, m);

    c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });
}

function carpti(c, m, atan)
{
    var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);

    for (var i = 0; i < yakin.size(); i++)
    {
        var v = yakin.get(i);

        if (v.isSame(atan) || !v.isLivingBase()) continue;

        return v;
    }

    return null;
}

function parcacik(c, ad, m, n, yayil)
{
    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);
}

function iz(c, m)
{
    parcacik(c, "flame", m, 14, 0.1);
    parcacik(c, "smoke", m, 2, 0.05);
}

function son(c, m)
{
    parcacik(c, "largesmoke", m, 15, 0.2);
    c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);
}

function patla(c, m)
{
    parcacik(c, "lava", m, 20, 0.3);
    c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);
}
```

```ipucu
`getEyeHeight()` yerden değil, varlığın ayağından ölçer. Ayağın yüksekliğini eklemeyi unutma: `v.getPosition().y + v.getEyeHeight()`
```

```ipucu
Ek hasarı ikinci bir `damageAs` ile hemen arkasından verme. Yeni vurulan varlık eşit hasarı saymaz ve ek kaybolur. Nedenini üç ders sonra göreceksin.
```

```denetim
var K = { gercekHasar: true, varliklar: [["zombie", 0.5, 8.5, { can: 60 }]] };
function giden(d) { return 60 - d.ortam.varliklar[0]._.can; }
dene("Kafadan vuruş iki kat", function (d) { d.calistir(); d.bekle(30); d.olsun(giden(d) > 11, "Göz hizasından değen top " + giden(d).toFixed(1) + " can götürdü, 12 civarı olmalı."); d.olsun(d.aksiyon().some(function (s) { return /kafadan/i.test(duz(s)); }), "Kafadan vuruldu ama ekranda \"KAFADAN!\" yazmadı."); }, K);
dene("Gövdeye vuruş normal", function (d) { d.ben.pitch = 7; d.calistir(); d.bekle(30); d.olsun(giden(d) > 5 && giden(d) < 7, "Gövdeye değen top " + giden(d).toFixed(1) + " can götürdü, 6 civarı olmalı."); d.olsun(!d.aksiyon().length, "Gövdeye değdi ama ekranda \"" + duz(d.aksiyon()[0] || "") + "\" yazdı."); }, K);
dene("Başka boydaki varlıkta da doğru", function (d) { d.ben.pitch = 9; d.calistir(); d.bekle(30); var s = d.ortam.varliklar[0]._; d.olsun(60 - s.can > 11, "Örümceğin gözü alçaktadır, o yükseklikten değen top kafadan sayılmalı. Giden can: " + (60 - s.can).toFixed(1)); }, { gercekHasar: true, varliklar: [["spider", 0.5, 8.5, { can: 60 }]] });
```

## Kendi oyununda yap
Geçen dersteki `atestopu` scriptine isabeti ekle.

```liste
- `hedefMi`, `carpti` ve `isabet` fonksiyonlarını scriptine koy, `ilerle` içinde çağır, kaydet :: `ates` artık atanı da taşımalı: `ilerle(c, m, p)`.
- Bir zombi çağır ve vur :: `/summon zombie ~ ~ ~8`. Gündüz yanmasın diye başına bir miğfer koyabilir ya da geceyi seçebilirsin.
- Uçan top seni itiyorsa ya da elinde patlıyorsa atanı eleyen satıra bak :: Karşılaştırma `isSame` ile yapılmalı.
- Öldürme görevi verip topla zombi indir :: Sayaç artmıyorsa `damage` kalmıştır, `damageAs` yap.
- Bir arkadaşınla takım satırını dene :: `/mp state set Ad takim mavi` ikinizin defterine de aynı takımı yazar.
```

## Son

- Her adımda çevrene sor, sonra ayıkla: atan, cansızlar, dostlar.
- Aynı varlık mı diye `isSame` ya da `getUniqueId()` ile sor. `===` iki ayrı aramada tutmaz.
- `damageAs` hasara sahip verir. Görev, ölüm mesajı ve öfke buna bakar.
- Delip geçen mermi, vurduklarını kendi cebinde taşır.

Bir eksiği kaldı: top duvarın içinden de geçiyor. Sıradaki derste duvarda patlayacak ve uzaktakine daha az hasar verecek.
