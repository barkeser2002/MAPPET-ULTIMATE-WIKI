# Koddan morph üret
slug: morph-uret
seviye: zor
bolum: Morph ve sahne
sure: 14
simge: name_tag
ozet: Bir köylünün görünüşünü oku, değiştir, öfkelendir ve sakinleşince eskisini aynen geri ver.
hedef: Morph verisini NBT olarak okuyup değiştirecek, yeni görünüm üretecek ve eskisine güvenle döneceksin.

Morph bir kostümdür. Kostümün bir de **künyesi** vardır: hangi model, hangi skin, kaç kat boy, hangi renk. Bu künye NBT biçimindedir: adı ve değeri olan alanlar.

Orta seviyede hazır künyeyi giydirdin. Şimdi künyeyi **koddan** düzenleyeceksin. Bunun için künyeyi baştan yazmazsın. Var olanı okur, bir iki alanını değiştirir, geri verirsin.

## Künyeyi oku
ortam: {"tetik": "npc", "kontrol": ["npcTik"], "npcler": [{"npc": "koylu", "x": 0.5, "z": 4.5, "ad": "§aÇoban", "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/koylu.png\"}"}]}
bravo: Olmayan alanı 0 sanmadın. Morph verisinde yazılmayan her alan "olağan değerinde" demektir.

`mappet.toNBT(morph)` morph'un o anki halinin **fotoğrafını** çeker. Fotoğraftan alanları okursun:

- `veri.getString("Name")`: modelin adı
- `veri.getFloat("Scale")`: boyu
- `veri.stringify()`: hepsi, tek metin olarak

**Tuzak:** morph, olağan değerdeki alanlarını künyeye **yazmaz**. Köylü 1 kat boyunda olduğu için `Scale` alanı hiç yoktur. Olmayan sayı alanı 0 okunur, hata çıkmaz. Önce `veri.has("Scale")` diye sorarsın.

Script köylüye bağlı. Burada `c.getSubject()` köylü, `c.getObject()` ona tıklayan oyuncu.

```gorev
`boyu(veri)` morph'un boyunu döndürsün. `Scale` alanı yoksa 1 döndürsün.
```

```baslangic
function boyu(veri)
{
    return veri.getFloat("Scale");
}

function main(c)
{
    var npc = c.getSubject();
    var p = c.getObject();
    var veri = mappet.toNBT(npc.getMorph());

    p.send("Model: " + veri.getString("Name"));
    p.send("Boy: " + boyu(veri));
    p.send("§7" + veri.stringify());
}
```

```cozum
function boyu(veri)
{
    return veri.has("Scale") ? veri.getFloat("Scale") : 1;
}

function main(c)
{
    var npc = c.getSubject();
    var p = c.getObject();
    var veri = mappet.toNBT(npc.getMorph());

    p.send("Model: " + veri.getString("Name"));
    p.send("Boy: " + boyu(veri));
    p.send("§7" + veri.stringify());
}
```

```ipucu
`veri.has("Scale")` alan yazılmışsa doğrudur. `? :` ile iki cevabı ayır.
```

```denetim
dene("Olağan boy 1", function (d) { d.npcle("koylu"); d.olsun(d.gordu("Boy: 1"), "Köylü olağan boyda ama sohbette \"" + (d.sohbet().filter(function (m) { return /Boy/.test(m); })[0] || "hiçbir şey") + "\" yazdı."); });
dene("Yazılmış boyu okuyor", function (d) { var n = d.fonk("boyu", d.ortam.mappet.createCompound("{Name:\"blockbuster.fred\",Scale:1.5f}")); d.olsun(n === 1.5, "Scale alanı 1.5 olan veri için " + n + " döndü."); });
dene("Alan yoksa boyu 1 diyor", function (d) { var n = d.fonk("boyu", d.ortam.mappet.createCompound("{Name:\"blockbuster.fred\"}")); d.olsun(n === 1, "Scale alanı olmayan veri için boyu " + n + " döndürdü, 1 beklenirdi. veri.has(\"Scale\") diye sor, yoksa 1 döndür."); });
```

```yanlis
function boyu(veri)
{
    return 1;
}

function main(c)
{
    var veri = mappet.toNBT(c.getSubject().getMorph());

    c.getObject().send("Boy: " + boyu(veri));
}
```

```yanlis
function boyu(veri)
{
    return veri.getFloat("Scale") === null ? 1 : veri.getFloat("Scale");
}

function main(c)
{
    var veri = mappet.toNBT(c.getSubject().getMorph());

    c.getObject().send("Boy: " + boyu(veri));
}
```

```baska
function boyu(veri)
{
    return veri.getFloat("Scale") || 1;
}

function main(c)
{
    var veri = mappet.toNBT(c.getSubject().getMorph());

    c.getObject().send("Boy: " + boyu(veri));
}
```

## Bir alanı değiştir, geri giydir
ortam: {"taze": "kod", "tetik": "npc", "kontrol": ["npcTik"], "npcler": [{"npc": "koylu", "x": 0.5, "z": 4.5, "ad": "§aÇoban", "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/koylu.png\"}"}]}
bravo: Skin'e hiç dokunmadın, o yüzden aynı köylü. Yalnız künyedeki tek alan değişti.

Fotoğrafı düzenlemek NPC'yi değiştirmez. Üç adım gerekir:

1. Veriyi al: `var veri = mappet.toNBT(npc.getMorph());`
2. Alanı yaz: `veri.setFloat("Scale", 1.4);`
3. Morph yap ve giydir: `npc.setMorph(mappet.createMorph(veri));`

`createMorph` yalnız metin değil, veri de alır. Metne çevirip tırnaklarla uğraşman gerekmez.

```gorev
Tıklanan köylü 1.4 kat boyunda olsun. Skin'i aynı kalsın.
```

```baslangic
function main(c)
{
    var npc = c.getSubject();
    var veri = mappet.toNBT(npc.getMorph());

    veri.setFloat("Scale", 1.4);
}
```

```cozum
function main(c)
{
    var npc = c.getSubject();
    var veri = mappet.toNBT(npc.getMorph());

    veri.setFloat("Scale", 1.4);
    npc.setMorph(mappet.createMorph(veri));
}
```

```ipucu
`setMorph` veriyi kabul etmez, morph nesnesi ister. Araya `createMorph` gir.
```

```denetim
dene("Köylü büyüdü", function (d) { d.npcle("koylu"); var g = d.gor(d.npc("koylu")); d.olsun(g, "Köylü görünmez oldu. setMorph boş (null) morph almış."); d.olsun(Math.abs((g.olcek || 1) - 1.4) < 0.001, "Köylünün boyu " + (g.olcek || 1) + " kat."); });
dene("Hâlâ aynı köylü", function (d) { d.npcle("koylu"); d.npcle("koylu"); d.olsun(/koylu\.png/.test(d.morfMetni(d.npc("koylu"))), "Skin değişti: " + d.morfMetni(d.npc("koylu"))); d.olsun(Math.abs(d.gor(d.npc("koylu")).olcek - 1.4) < 0.001, "İkinci tıklamada boyu " + d.gor(d.npc("koylu")).olcek + " oldu."); });
```

```yanlis
function main(c)
{
    var npc = c.getSubject();
    var veri = mappet.toNBT(npc.getMorph());

    veri.setFloat("Scale", 1.4);
    npc.setMorph(veri);
}
```

```yanlis
function main(c)
{
    var npc = c.getSubject();

    npc.setMorph(mappet.createMorph('{Name:"blockbuster.fred",Scale:1.4f}'));
}
```

```baska
function main(c)
{
    var npc = c.getSubject();
    var veri = mappet.toNBT(npc.getMorph()).copy();

    veri.setFloat("Scale", 1.4);

    var m = mappet.createMorph(veri.stringify());

    if (m) npc.setMorph(m);
}
```

## Skin'i boya
ortam: {"taze": true, "tetik": "npc", "kontrol": ["npcTik"], "npcler": [{"npc": "koylu", "x": 0.5, "z": 4.5, "ad": "§aÇoban", "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/koylu.png\"}"}]}
bravo: Skin dosyası aynı, üstüne renkli bir cam kondu. Beyaz renk camı kaldırır.

`Skin` alanı bir adres de olabilir, bir **liste** de. Listede her katmanın kendi yolu ve rengi vardır:

```text
Skin:[{Path:"b.a:fred/skins/koylu.png",Color:-38037}]
```

`Color` resmin rengiyle çarpılır. `0xffff6b6b` biçiminde yazarsın: ilk `ff` tam görünürlük, sonraki altı hane bildiğin renk kodu. Listeyi `mappet.createList()` ile yaparsın.

NBT'deki tam sayı en çok 2147483647 olur, bu renk daha büyüktür. Bitişine `| 0` koyunca sayı o aralığa katlanır ve `-38037` olur. Renk aynı renktir.

```gorev
`boya` fonksiyonunu tamamla: parçayı listeye ekle (`addCompound`), listeyi `Skin` alanına koy (`setList`).
```

```baslangic
function boya(veri, renk)
{
    var parca = mappet.createCompound();
    var liste = mappet.createList();

    parca.setString("Path", veri.getString("Skin"));
    parca.setInt("Color", renk | 0);

    // Parçayı listeye ekle, listeyi Skin alanına koy
}

function main(c)
{
    var npc = c.getSubject();
    var veri = mappet.toNBT(npc.getMorph());

    boya(veri, 0xffff6b6b);
    npc.setMorph(mappet.createMorph(veri));
}
```

```cozum
function boya(veri, renk)
{
    var parca = mappet.createCompound();
    var liste = mappet.createList();

    parca.setString("Path", veri.getString("Skin"));
    parca.setInt("Color", renk | 0);

    liste.addCompound(parca);
    veri.setList("Skin", liste);
}

function main(c)
{
    var npc = c.getSubject();
    var veri = mappet.toNBT(npc.getMorph());

    boya(veri, 0xffff6b6b);
    npc.setMorph(mappet.createMorph(veri));
}
```

```ipucu
Listeye veri eklemek: `liste.addCompound(parca);`. Listeyi yerine koymak: `veri.setList("Skin", liste);`
```

```denetim
dene("Köylü kırmızıya boyandı", function (d) { d.npcle("koylu"); var g = d.gor(d.npc("koylu")); d.olsun(g, "Köylü görünmez oldu."); d.olsun(!/Skin:\{/.test(d.morfMetni(d.npc("koylu"))), "Skin alanına parçanın kendisi kondu, oyun orada liste bekler ve tek parçayı okumaz. Parçayı listeye ekle, listeyi koy."); d.olsun(g.boya, "Köylünün rengi değişmedi. Verisi: " + d.morfMetni(d.npc("koylu"))); d.olsun(g.boya[0] > g.boya[1] + 60, "Köylü boyandı ama kırmızı değil: " + g.boya.join(", ")); });
dene("Skin'i kaybolmadı", function (d) { d.npcle("koylu"); d.olsun(/koylu\.png/.test(d.morfMetni(d.npc("koylu"))), "Skin yolu kayboldu. Verisi: " + d.morfMetni(d.npc("koylu"))); });
```

```yanlis
function boya(veri, renk)
{
    veri.setInt("Color", renk | 0);
}

function main(c)
{
    var npc = c.getSubject();
    var veri = mappet.toNBT(npc.getMorph());

    boya(veri, 0xffff6b6b);
    npc.setMorph(mappet.createMorph(veri));
}
```

```yanlis
function boya(veri, renk)
{
    var parca = mappet.createCompound();

    parca.setString("Path", "koylu");
    parca.setInt("Color", renk | 0);
    veri.setCompound("Skin", parca);
}

function main(c)
{
    var npc = c.getSubject();
    var veri = mappet.toNBT(npc.getMorph());

    boya(veri, 0xffff6b6b);
    npc.setMorph(mappet.createMorph(veri));
}
```

```baska
function main(c)
{
    var npc = c.getSubject();
    var yol = mappet.toNBT(npc.getMorph()).getString("Skin");

    npc.setMorph(mappet.createMorph('{Name:"blockbuster.fred",Skin:[{Path:"' + yol + '",Color:' + (0xffff6b6b | 0) + '}]}'));
}
```

## Neden önce saklarsın
Köylü öfkelenecek, beş saniye sonra sakinleşecek. Eski görünümünü neden değiştirmeden **önce** saklarsın?

```secenek
- [ ] Morph değişirken NPC kısa süre yok olur. :: NPC yerinde kalır, yalnız görünüşü değişir.
- [x] Değiştirdikten sonra eskisini bilmenin yolu kalmaz. :: Doğru. NPC tek bir morph taşır ve geçmişini tutmaz. Panele bakıp yeniden kurmaya kalkarsan da oradaki kayıt, bir scriptin sonradan değiştirdiğini bilmez.
- [ ] Mappet eskisini zaten saklar, bu yalnız bir tedbirdir. :: Saklamaz. Geri alma düğmesi yalnız panelde, senin düzenlemelerin içindir.
```

## Metin bozuksa
ortam: {"tetik": "npc", "kontrol": ["npcTik"], "npcler": [{"npc": "koylu", "x": 0.5, "z": 4.5, "ad": "§aÇoban", "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/koylu.png\"}"}]}
bravo: Bozuk metin köylüye hiç ulaşmadı. Hata görünmez köylü olarak değil, günlükte bir satır olarak çıktı.

Metni elle yazınca bir virgül ya da tırnak kaçar. Oyun bozuk metni kısmen okumaz: `createMorph` hata vermeden **null** döndürür.

Asıl zarar sonra gelir. `npc.setMorph(null)` oyuncuda insan görünüşü demektir, ama **NPC'nin altında bir insan yoktur**: köylü görünmez olur. Adı havada durur, tıklanır, ama kendisi yoktur.

En iyisi metni elle yazmamaktır: morph'u oyunda hazırla, **Morph NBT'sini yapıştır...** ile al. Yine de her `createMorph` cevabına bak.

```gorev
`giydir` metin bozuksa köylüye dokunmasın, günlüğe uyarı yazsın (`mappet.getLogger().warning(...)`) ve `false` döndürsün. Sağlamsa giydirip `true` döndürsün.
```

```baslangic
// Bu metinde bir virgül eksik
var BAYRAMLIK = '{Name:"blockbuster.fred" Skin:"b.a:fred/skins/tuccar.png"}';

function giydir(npc, metin)
{
    npc.setMorph(mappet.createMorph(metin));

    return true;
}

function main(c)
{
    if (giydir(c.getSubject(), BAYRAMLIK)) c.getObject().send("Köylü giyindi");
    else c.getObject().send("Köylü bayramlığını bulamadı");
}
```

```cozum
// Bu metinde bir virgül eksik
var BAYRAMLIK = '{Name:"blockbuster.fred" Skin:"b.a:fred/skins/tuccar.png"}';

function giydir(npc, metin)
{
    var m = mappet.createMorph(metin);

    if (!m)
    {
        mappet.getLogger().warning("Morph metni okunmadı: " + metin);
        return false;
    }

    npc.setMorph(m);

    return true;
}

function main(c)
{
    if (giydir(c.getSubject(), BAYRAMLIK)) c.getObject().send("Köylü giyindi");
    else c.getObject().send("Köylü bayramlığını bulamadı");
}
```

```ipucu
Dönen morph'u önce kutuya al: `var m = mappet.createMorph(metin);`. Boşsa yaz ve `return false;`
```

```denetim
var SAGLAM = "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/tuccar.png\"}", BOZUK = "{Name:\"blockbuster.fred\" Skin:\"b.a:fred/skins/tuccar.png\"}";
function dener(d, metin) { var y = d.fonk("giydir", d.npc("koylu"), metin); d.olsun(typeof y !== "string", "giydir \"" + y + "\" yazısını döndürdü, " + (metin === SAGLAM) + " beklenirdi. Tırnaksız yaz: return " + (y === "true" ? y : "false") + "; çünkü if her dolu yazıyı doğru sayar, \"false\" yazısını bile."); return y; }
dene("Bozuk metinde köylü yerinde", function (d) { var y = dener(d, BOZUK); d.olsun(/koylu\.png/.test(d.morfMetni(d.npc("koylu"))), "Bozuk metinden sonra köylü görünmez oldu."); d.olsun(y === false, "Bozuk metinde giydir " + y + " döndürdü, false beklenirdi."); });
dene("Günlük nedenini söylüyor", function (d) { dener(d, BOZUK); d.olsun(d.kayit("warning").length, "Bozuk metin için günlüğe uyarı yazılmadı."); });
dene("Sağlam metin giydiriliyor", function (d) { var y = dener(d, SAGLAM); d.olsun(/tuccar\.png/.test(d.morfMetni(d.npc("koylu"))), "Sağlam metin köylüye giydirilmedi."); d.olsun(y === true, "Sağlam metinde giydir " + y + " döndürdü, true beklenirdi."); }, {});
```

```yanlis
function giydir(npc, metin)
{
    try
    {
        npc.setMorph(mappet.createMorph(metin));
        return true;
    }
    catch (e)
    {
        mappet.getLogger().warning("Morph metni okunmadı: " + metin);
        return false;
    }
}

function main(c)
{
}
```

```yanlis
function giydir(npc, metin)
{
    var m = mappet.createMorph(metin);

    npc.setMorph(m);

    if (!m) mappet.getLogger().warning("Morph metni okunmadı");

    return m !== null;
}

function main(c)
{
}
```

## Öfkelenen köylü
ortam: {"taze": "kod", "tetik": "npc", "kontrol": ["npcTik"], "npcler": [{"npc": "koylu", "x": 0.5, "z": 4.5, "ad": "§aÇoban", "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/koylu.png\"}"}]}
bravo: Köylü beş saniye öfkelendi, sonra eski hali harfi harfine geri geldi. Üst üste tıklamak da bozmadı.

Şimdi hepsi bir arada: tıklanan köylü büyür, kızarır, homurdanır. Beş saniye sonra eski haline döner.

İki tuzak var:

**Eskiyi nesne olarak tutma.** `getMorph()` sana köylünün **üstündeki** morph'u verir, onun kopyasını değil. Yeni bir Blockbuster morph'u giydirdiğinde oyun eskisini atmaz, yenisinin alanlarını onun içine yazar. Elindeki `eski` de öfkeli köylü oluverir. Sakladığın şey **metin** olsun.

**Öfkeliyken yeniden tıklama.** O anda "eskisi" diye öfkeli hali saklarsın. Kayıt varsa çık.

```gorev
`main`: kayıt varsa çık; yoksa morph metnini NPC'nin `eski` state'ine yaz, `ofkeliHal` ile giydir, 100 tick sonra metinden eskisini geri giydir ve kaydı sil.
```

```baslangic
function boya(veri, renk)
{
    var parca = mappet.createCompound();
    var liste = mappet.createList();

    parca.setString("Path", veri.getString("Skin"));
    parca.setInt("Color", renk | 0);
    liste.addCompound(parca);
    veri.setList("Skin", liste);
}

function ofkeliHal(metin)
{
    var veri = mappet.createCompound(metin);

    veri.setFloat("Scale", 1.4);
    boya(veri, 0xffff6b6b);

    return mappet.createMorph(veri);
}

function main(c)
{
    var npc = c.getSubject();
    var yer = npc.getPosition();
    var eski = npc.getMorph();

    npc.setMorph(ofkeliHal(mappet.toNBT(eski).stringify()));
    c.getWorld().playSound("minecraft:entity.villager.no", yer.x, yer.y, yer.z, 1, 0.7);

    c.scheduleScript(100, function (c2)
    {
        npc.setMorph(eski);
    });
}
```

```cozum
function boya(veri, renk)
{
    var parca = mappet.createCompound();
    var liste = mappet.createList();

    parca.setString("Path", veri.getString("Skin"));
    parca.setInt("Color", renk | 0);
    liste.addCompound(parca);
    veri.setList("Skin", liste);
}

function ofkeliHal(metin)
{
    var veri = mappet.createCompound(metin);

    veri.setFloat("Scale", 1.4);
    boya(veri, 0xffff6b6b);

    return mappet.createMorph(veri);
}

function main(c)
{
    var npc = c.getSubject();
    var yer = npc.getPosition();
    var defter = npc.getStates();

    if (defter.has("eski")) return;

    var metin = mappet.toNBT(npc.getMorph()).stringify();

    defter.setString("eski", metin);
    npc.setMorph(ofkeliHal(metin));
    c.getWorld().playSound("minecraft:entity.villager.no", yer.x, yer.y, yer.z, 1, 0.7);

    c.scheduleScript(100, function (c2)
    {
        npc.setMorph(mappet.createMorph(metin));
        defter.reset("eski");
    });
}
```

```ipucu
`var metin = mappet.toNBT(npc.getMorph()).stringify();` Bu bir fotoğraftır, sonradan değişmez.
```

```ipucu
Geri verirken yeni bir morph üret: `npc.setMorph(mappet.createMorph(metin));`
```

```denetim
function gorunen(d) { return d.gor(d.npc("koylu")) || {}; }
dene("Öfkelenince büyüyor ve kızarıyor", function (d) { d.npcle("koylu"); d.bekle(5); var g = gorunen(d); d.olsun(g.olcek > 1.2, "Tıklanan köylünün boyu " + (g.olcek || 1) + " kat."); d.olsun(g.boya && g.boya[0] > g.boya[1] + 60, "Tıklanan köylü kızarmadı."); d.bekle(70); d.olsun(gorunen(d).boya, "Köylü beş saniye dolmadan sakinleşti."); });
dene("Beş saniye sonra aynen eski hali", function (d) { var once = d.morfMetni(d.npc("koylu")); d.npcle("koylu"); d.bekle(115); var son = d.morfMetni(d.npc("koylu")); d.olsun(son, "Köylü geri dönmedi, görünmez oldu."); d.olsun(son === once, "Geri gelen hali eskisiyle aynı değil: " + son); });
dene("Öfkeliyken tıklamak bozmuyor", function (d) { var once = d.morfMetni(d.npc("koylu")); d.npcle("koylu"); d.bekle(40); d.npcle("koylu"); d.bekle(40); d.npcle("koylu"); d.bekle(300); d.olsun(d.morfMetni(d.npc("koylu")) === once, "Üst üste tıklanan köylü bir daha sakinleşemedi."); });
dene("İkinci öfke de çalışıyor", function (d) { d.npcle("koylu"); d.bekle(130); d.npcle("koylu"); d.bekle(5); d.olsun(gorunen(d).boya, "Sakinleşen köylü ikinci kez öfkelenmedi. Geri dönünce eski kaydını sil."); });
```

```yanlis
function main(c)
{
    var npc = c.getSubject();
    var metin = mappet.toNBT(npc.getMorph()).stringify();

    npc.setMorph(mappet.createMorph('{Name:"blockbuster.fred",Scale:1.4f,Skin:[{Path:"b.a:fred/skins/koylu.png",Color:-38037}]}'));

    c.scheduleScript(100, function (c2)
    {
        npc.setMorph(mappet.createMorph(metin));
    });
}
```

```yanlis
function main(c)
{
    var npc = c.getSubject();

    if (npc.getStates().has("eski")) return;

    npc.getStates().setNumber("eski", 1);
    npc.setMorph(mappet.createMorph('{Name:"blockbuster.fred",Scale:1.4f,Skin:[{Path:"b.a:fred/skins/koylu.png",Color:-38037}]}'));

    c.scheduleScript(100, function (c2)
    {
        npc.setMorph(null);
        npc.getStates().reset("eski");
    });
}
```

```baska
function main(c)
{
    var npc = c.getSubject();
    var eski = mappet.toNBT(npc.getMorph());

    if (npc.getStates().getNumber("ofkeli")) return;

    npc.getStates().setNumber("ofkeli", 1);

    var veri = eski.copy();

    veri.setFloat("Scale", 1.4);
    veri.setList("Skin", mappet.createCompound('{a:[{Path:"' + eski.getString("Skin") + '",Color:-38037}]}').getList("a"));
    npc.setMorph(mappet.createMorph(veri));

    c.scheduleScript(100, function (c2)
    {
        npc.setMorph(mappet.createMorph(eski));
        npc.getStates().setNumber("ofkeli", 0);
    });
}
```

## Zor hali: yavaş yavaş kızar
ortam: {"taze": true, "tetik": "npc", "kontrol": ["npcTik"], "npcler": [{"npc": "koylu", "x": 0.5, "z": 4.5, "ad": "§aÇoban", "morph": "{Name:\"blockbuster.fred\",Skin:\"b.a:fred/skins/koylu.png\"}"}]}
bravo: On küçük değişiklik, göze tek bir akış gibi göründü.

Öfke bir anda gelmesin. On adımda, her adım arası 2 tick olacak şekilde beyazdan kırmızıya geçsin.

`renk(k)` hazır: `k` 0 iken beyaz, 1 iken kırmızı verir. Her adımda **temiz** metinden başla. Boyanmış veriyi yeniden boyarsan `getString("Skin")` listeyi okuyamaz, boş yazı döner ve skin kaybolur.

```gorev
`main` içinde on iş bekletmeye al: 2. tickte `renk(0.1)`, 4. tickte `renk(0.2)`, ... 20. tickte `renk(1)`.
```

```baslangic
function renk(k)
{
    var solan = Math.round(255 - 148 * k);

    return 0xffff0000 | solan << 8 | solan;
}

function boyali(metin, r)
{
    var veri = mappet.createCompound(metin);
    var parca = mappet.createCompound();
    var liste = mappet.createList();

    parca.setString("Path", veri.getString("Skin"));
    parca.setInt("Color", r);
    liste.addCompound(parca);
    veri.setList("Skin", liste);

    return mappet.createMorph(veri);
}

function main(c)
{
    var npc = c.getSubject();
    var defter = npc.getStates();

    if (defter.has("eski")) return;

    var metin = mappet.toNBT(npc.getMorph()).stringify();

    defter.setString("eski", metin);

    npc.setMorph(boyali(metin, renk(1)));

    c.scheduleScript(120, function (c2)
    {
        npc.setMorph(mappet.createMorph(metin));
        defter.reset("eski");
    });
}
```

```cozum
function renk(k)
{
    var solan = Math.round(255 - 148 * k);

    return 0xffff0000 | solan << 8 | solan;
}

function boyali(metin, r)
{
    var veri = mappet.createCompound(metin);
    var parca = mappet.createCompound();
    var liste = mappet.createList();

    parca.setString("Path", veri.getString("Skin"));
    parca.setInt("Color", r);
    liste.addCompound(parca);
    veri.setList("Skin", liste);

    return mappet.createMorph(veri);
}

function adim(c, npc, metin, i)
{
    c.scheduleScript(i * 2, function (c2)
    {
        npc.setMorph(boyali(metin, renk(i / 10)));
    });
}

function main(c)
{
    var npc = c.getSubject();
    var defter = npc.getStates();

    if (defter.has("eski")) return;

    var metin = mappet.toNBT(npc.getMorph()).stringify();

    defter.setString("eski", metin);

    for (var i = 1; i <= 10; i++) adim(c, npc, metin, i);

    c.scheduleScript(120, function (c2)
    {
        npc.setMorph(mappet.createMorph(metin));
        defter.reset("eski");
    });
}
```

```ipucu
Döngü 1'den 10'a: `for (var i = 1; i <= 10; i++)`. Gecikme `i * 2`, renk `renk(i / 10)`.
```

```ipucu
Döngünün içinde doğrudan bekletme kurarsan on iş de aynı `i` kutusunu görür ve hepsi son değeri okur. Bekletmeyi ayrı bir fonksiyona al, `i` ona bilgi olarak gitsin.
```

```denetim
function yesil(d) { var g = d.gor(d.npc("koylu")); d.olsun(g, "Köylü görünmez oldu."); return g.boya ? g.boya[1] : 255; }
dene("Renk azar azar değişiyor", function (d) { var l = [], n = 0, i; d.npcle("koylu"); for (i = 0; i < 26; i++) { l.push(yesil(d)); d.bekle(1); } for (i = 1; i < l.length; i++) if (l[i] !== l[i - 1]) n++; d.olsun(n >= 8, "Renk yalnız " + n + " kez değişti, on ara renk bekleniyordu."); d.olsun(l.every(function (x, j) { return !j || x <= l[j - 1]; }), "Renk ileri geri zıpladı: " + l.join(", ")); });
dene("Sonunda tam kırmızı", function (d) { d.npcle("koylu"); d.bekle(24); d.olsun(yesil(d) === 107, "Bir saniye sonra yeşil payı " + yesil(d) + ", 107 olmalıydı. renk(1) son adımda gelmeli."); });
dene("Skin duruyor, eski hali geliyor", function (d) { var once = d.morfMetni(d.npc("koylu")); d.npcle("koylu"); d.bekle(11); d.olsun(/koylu\.png/.test(d.morfMetni(d.npc("koylu"))), "Geçişin ortasında skin kayboldu. Her adımda temiz metinden başla."); d.bekle(130); d.olsun(d.morfMetni(d.npc("koylu")) === once, "Köylü eski haline dönmedi: " + d.morfMetni(d.npc("koylu"))); });
dene("İki tickte bir adım", function (d) { d.npcle("koylu"); d.bekle(10); var y = yesil(d); d.olsun(y > 170 && y < 200, "Yarım saniye sonra köylü yarı yolda olmalıydı, yeşil payı 255'ten 181'e inmeliydi, şu an " + y + ". i. adımın zamanı i * 2 tick."); });
```

```yanlis
function renk(k)
{
    var solan = Math.round(255 - 148 * k);

    return 0xffff0000 | solan << 8 | solan;
}

function boyali(metin, r)
{
    return mappet.createMorph(metin.replace('Skin:"b.a:fred/skins/koylu.png"', 'Skin:[{Path:"b.a:fred/skins/koylu.png",Color:' + r + '}]'));
}

function main(c)
{
    var npc = c.getSubject();
    var metin = mappet.toNBT(npc.getMorph()).stringify();

    for (var i = 1; i <= 10; i++)
    {
        c.scheduleScript(i * 2, function (c2)
        {
            npc.setMorph(boyali(metin, renk(i / 10)));
        });
    }

    c.scheduleScript(120, function (c2)
    {
        npc.setMorph(mappet.createMorph(metin));
    });
}
```

```yanlis
function renk(k)
{
    var solan = Math.round(255 - 148 * k);

    return 0xffff0000 | solan << 8 | solan;
}

function boyali(veri, r)
{
    var parca = mappet.createCompound();
    var liste = mappet.createList();

    parca.setString("Path", veri.getString("Skin"));
    parca.setInt("Color", r);
    liste.addCompound(parca);
    veri.setList("Skin", liste);

    return mappet.createMorph(veri);
}

function adim(c, npc, i)
{
    c.scheduleScript(i * 2, function (c2)
    {
        npc.setMorph(boyali(mappet.toNBT(npc.getMorph()), renk(i / 10)));
    });
}

function main(c)
{
    var npc = c.getSubject();
    var metin = mappet.toNBT(npc.getMorph()).stringify();

    for (var i = 1; i <= 10; i++) adim(c, npc, i);

    c.scheduleScript(120, function (c2)
    {
        npc.setMorph(mappet.createMorph(metin));
    });
}
```

## Kendi oyununda yap
Kendi NPC'nle dene. Blockbuster modeli giyen bir NPC seç, kurt gibi canlılarda boy ve renk alanları yoktur.

```liste
- Künyesini yazdır :: NPC'nin etkileşim tetikleyicisine birinci adımdaki scripti bağla, NPC'ye sağ tıkla, sohbetteki metni oku.
- Oyunda hazırla, karşılaştır :: Morph menüsünde NPC'nin boyunu ya da skin rengini değiştir, metni bir daha yazdır. Hangi alanın eklendiğini kendi gözünle görürsün; alan adlarını ezberlemen gerekmez.
- Öfkeyi bağla :: Altıncı adımdaki scripti etkileşime bağla. Tıkla, beş saniye bekle, eski hali aynen gelmeli.
- Sunucu yeniden başlarsa :: Öfkeliyken sunucu kapanırsa bekletilen iş kaybolur, NPC öfkeli kalır. `eski` kaydı defterde durduğu için düzeltmek kolaydır: o metni giydirip kaydı silen küçük bir script yaz, gerekince NPC'ye karşı çalıştır.
```

## Son
Kuralı aklında tut: **veriyi al, kopyasını değiştir, morph yap, giydir.** Eskisini de metin olarak sakla.

Köylünün rengi ve boyu artık senin elinde. Kolları ve başı hâlâ kendi bildiğini yapıyor. Sonraki derste onları tek tek döndüreceksin.

Daha fazlası: [createMorph](api/IScriptFactory/createMorph.md), [toNBT](api/IScriptFactory/toNBT.md), [morph yedekleme](teknikler/morph-yedekle.md), [morph oluşturma](rehberler/morph/morph-olusturma.md)
