# Yedek al, geri al
slug: yedek-ve-geri-al
seviye: zor
bolum: Sunucuya çıkış
sure: 14
simge: chest_minecart
ozet: Yanlışlıkla silinen görev yedekten iki dakikada geri gelir. Hangi dosya, hangi günden, sunucu açıkken mi kapalıyken mi?
hedef: Bir görevi silip yedekten geri getirecek, öteki dosyalara dokunmadan doğru yedeği seçmeyi öğreneceksin.

Saat gece yarısı. Listede yanlış görevi seçip **Sil** dedin. İki haftalık iş gitti. "Geri al" düğmesi yok.

Ama sunucu bilgisayarında dünkü hali duruyor. Mappet her gün senin yerine bir kopya alır. Bu derste o kopyanın yerini, içindekileri ve onu bozmadan geri koymayı öğreneceksin.

## Yedekte ne var, ne yok?
bravo: Artık neyin kendiliğinden saklandığını, neyi senin saklaman gerektiğini biliyorsun.

Mappet'te kurduğun her şey dünyanın içindeki **`world/mappet`** klasöründedir: her görev bir dosya, her script bir dosya, sunucunun defteri `states.json`.

Mappet günde bir kez bu klasörü sıkıştırıp yanına koyar:

```text
world/mappet-backups/mappet-2026-12-22.zip
```

Yedek, sunucu açıldıktan 30 saniye sonra alınır. O günün yedeği varsa ikincisi alınmaz. En yeni 7 yedek durur, eskiler silinir. Sayıyı **Saklanacak yedek** ayarı belirler (`backups.keep`), `0` yedeği kapatır.

Tuzak: zip'e yalnız `world/mappet` girer, o da eksiksiz değil. Dünyanın blokları ve oyuncuların çantaları bu yedekte **yoktur**.

```gorev
Her parçayı doğru kutuya koy.
```

```tasi
- quests klasörü => Günlük zip'in içinde :: Görev, diyalog, NPC, olay ve öteki panel içeriğinin hepsi girer.
- .bak dosyaları => Zip'te yok, ayrı sakla :: Bunlar yalnız sunucu klasöründe durur.
- states.json => Günlük zip'in içinde :: Sunucunun defteri: açık kapılar, etkinlik puanı.
- audio klasörü => Zip'te yok, ayrı sakla :: Sesler büyük olduğu için dışarıda bırakılır.
- Oyuncuların state'leri ve çantası => Zip'te yok, ayrı sakla :: Oyuncunun kendi dosyasındadır: world/playerdata.
- scripts klasörü => Günlük zip'in içinde :: Kodların da ayarları da girer.
- Dünyadaki bloklar => Zip'te yok, ayrı sakla :: world/region içindedir. Bunun için bütün world klasörünü kopyalarsın.
```

## Bir önceki hal: .bak
bravo: Zip açmana bile gerek kalmadı. Bir önceki kayıt hep yanı başında durur.
bolumler: quests
ac: sunucu
ortam: {"kontrol": ["sunucu"]}

Panelde her **Kaydet** önce eski dosyanın kopyasını çıkarır: `kopru.json` yazılmadan önceki hali `kopru.json.bak` olur.

Az önce köprü görevinin hedefini ve ödülünü yanlışlıkla sildin ve kaydettin. Eski hali `.bak` dosyasında.

Geri koymak iki iştir: bozuk dosyayı kaldır, `.bak` dosyasının adını `kopru.json` yap. (Bu kopyada dosyanın içindeki alan adları Türkçe yazılmıştır, gerçek dosyada İngilizcedir.)

Tuzak: `.bak` yalnız **bir** önceki kaydı tutar. Panikle bir kez daha kaydedersen iyi hal silinir, `.bak` da bozuk olur. Yanlış kaydettiysen **dur**, panele dokunma. Paneldeki **Sil** ise `.bak` dosyasını da götürür.

```kurulum
{"quests": {"pazar": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle, tüccara söyle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 4}], "oduller": [{"id": "emerald", "n": 4}], "kabul": [], "red": [], "bitti": []}, "kopru": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [], "oduller": [], "kabul": [], "red": [], "bitti": []}}, "sunucu": {"deneme": {"dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "server.properties": {"ic": "level-name=world\nonline-mode=true\nenable-command-block=true\nop-permission-level=4", "gun": "1 Aralık"}, "world/mappet/states.json": {"ic": {"kopru_acik": 1, "etkinlik_puani": 340}, "gun": "bugün"}, "world/mappet/npcs/bekci.json": {"ic": {"default": {"morph": "villager"}}, "gun": "14 Aralık"}, "world/mappet/audio/ruzgar.ogg": {"boy": 1, "gun": "3 Aralık"}, "world/mappet/quests/pazar.json": {"ic": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle, tüccara söyle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 4}], "oduller": [{"id": "emerald", "n": 4}], "kabul": [], "red": [], "bitti": []}, "gun": "bugün"}, "world/level.dat": {"boy": 1, "gun": "bugün"}, "world/playerdata/oyuncular.dat": {"boy": 1, "gun": "bugün"}, "world/region/r.0.0.mca": {"boy": 1, "gun": "bugün"}, "world/mappet-backups/mappet-2026-12-20.zip": {"zip": {"quests/kopru.json": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}], "oduller": [{"id": "diamond", "n": 1}], "kabul": [], "red": [], "bitti": []}, "quests/pazar.json": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 2}], "oduller": [{"id": "emerald", "n": 1}], "kabul": [], "red": [], "bitti": []}, "states.json": {"kopru_acik": 0, "etkinlik_puani": 120}, "npcs/bekci.json": {"default": {"morph": "villager"}}, "scripts/pano.js": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "gun": "20 Aralık"}, "world/mappet-backups/mappet-2026-12-21.zip": {"zip": {"quests/kopru.json": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}, "quests/pazar.json": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 2}], "oduller": [{"id": "emerald", "n": 1}], "kabul": [], "red": [], "bitti": []}, "states.json": {"kopru_acik": 1, "etkinlik_puani": 260}, "npcs/bekci.json": {"default": {"morph": "villager"}}, "scripts/pano.js": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "gun": "21 Aralık"}, "world/mappet-backups/mappet-2026-12-22.zip": {"zip": {"quests/kopru.json": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}, "quests/pazar.json": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 2}], "oduller": [{"id": "emerald", "n": 1}], "kabul": [], "red": [], "bitti": []}, "states.json": {"kopru_acik": 1, "etkinlik_puani": 340}, "npcs/bekci.json": {"default": {"morph": "villager"}}, "scripts/pano.js": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "gun": "bugün"}, "world/mappet/quests/kopru.json": {"ic": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [], "oduller": [], "kabul": [], "red": [], "bitti": []}, "gun": "bugün"}, "world/mappet/quests/kopru.json.bak": {"ic": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}, "gun": "bugün"}}, "konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\"", "[Mappet] Backup world/mappet-backups/mappet-2026-12-22.zip: 5 files, 0.1 MB"]}}}
```

```gorev
Köprü görevini bir önceki haline döndür: bozuk `kopru.json` gitsin, `kopru.json.bak` dosyasının adı `kopru.json` olsun.
```

```adimlar
1. Klasörde `world`, `mappet`, `quests` içine gir.
2. `kopru.json` ve `kopru.json.bak` dosyalarına bak: hangisinde hedef var?
3. Bozuk olanı **Sil**.
4. `.bak` dosyasını seç, **Yeniden adlandır**, adını `kopru.json` yap.
5. Kapat, panelde **Görevler** bölümünde sonucu gör.
```

```cozum
yap("sunucu:deneme:sil:world/mappet/quests/kopru.json");
yap("sunucu:deneme:adlandir:world/mappet/quests/kopru.json.bak>world/mappet/quests/kopru.json");
```

```ipucu
Aynı adda iki dosya olamaz. Önce bozuk `kopru.json` gitmeli, sonra `.bak` onun adını alabilir.
```

```denetim
dene("Görev yerinde", function (d) { d.olsun(d.k.quests.kopru, "Panelde kopru adında görev yok. Dosyanın adı tam olarak kopru.json olmalı; sonunda .bak kalmasın."); });
dene("Hedef ve ödül geri geldi", function (d) { var g = d.k.quests.kopru || { hedefler: [], oduller: [] }; d.olsun(g.hedefler.length && g.hedefler[0].n === 5, "Görevin hedefi yok. Bozuk dosyayı geri koymuş olabilirsin."); d.olsun(g.oduller.length && g.oduller[0].n === 3, "Görevin ödülü eksik."); });
dene("Öteki görev aynı", function (d) { d.olsun(d.k.quests.pazar && d.k.quests.pazar.oduller[0].n === 4, "Pazar borcu görevi değişmiş. Yalnız kopru dosyasına dokun."); });
```

```baska
yap("sunucu:deneme:cikar:world/mappet-backups/mappet-2026-12-22.zip!quests/kopru.json");
```

```baska
yap("sunucu:deneme:kopyala:world/mappet/quests/kopru.json.bak>world/mappet/quests/kopru.json");
```

```yanlis
yap("sunucu:deneme:sil:world/mappet/quests/kopru.json.bak");
```

```yanlis
yap("sunucu:deneme:sil:world/mappet/quests/kopru.json");
```

```yanlis
yap("sunucu:deneme:cikar:world/mappet-backups/mappet-2026-12-22.zip!");
```

## Görev: silineni geri getir
bravo: Tek dosya, doğru günden, sunucu kapalıyken. Bugün yaptığın pazar değişikliği de duruyor.
bolumler: quests
ortam: {"kontrol": ["sunucu"]}

Bu kez görev **silindi**. `.bak` da gitti. Geriye günlük zip'ler kalıyor. Karar vereceğin üç şey var:

- **Hangi gün?** En yenisi değil, sağlam olan en yenisi. Üç zip'in içine de bak.
- **Ne kadarı?** Yalnız kaybolan dosya. Bütün klasörü geri koyarsan yedekten sonra yaptığın her şey de geri gider. Bugün öğleden sonra pazar görevinin ödülünü 4 zümrüte çıkardın; sabahki yedekte o hâlâ 1.
- **Sunucu açık mı?** Kapat. Açık sunucu bazı dosyaları bellekte tutar ve kapanırken üstüne yazar.

Tuzak: "Hepsini çıkar, en kolayı o." Bir görevi kurtarırken yirmi görevi eskitirsin.

```kurulum
{"quests": {"pazar": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle, tüccara söyle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 4}], "oduller": [{"id": "emerald", "n": 4}], "kabul": [], "red": [], "bitti": []}, "kopru": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}}, "sunucu": {"deneme": {"dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "server.properties": {"ic": "level-name=world\nonline-mode=true\nenable-command-block=true\nop-permission-level=4", "gun": "1 Aralık"}, "world/mappet/states.json": {"ic": {"kopru_acik": 1, "etkinlik_puani": 340}, "gun": "bugün"}, "world/mappet/npcs/bekci.json": {"ic": {"default": {"morph": "villager"}}, "gun": "14 Aralık"}, "world/mappet/audio/ruzgar.ogg": {"boy": 1, "gun": "3 Aralık"}, "world/mappet/quests/pazar.json": {"ic": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle, tüccara söyle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 4}], "oduller": [{"id": "emerald", "n": 4}], "kabul": [], "red": [], "bitti": []}, "gun": "bugün"}, "world/level.dat": {"boy": 1, "gun": "bugün"}, "world/playerdata/oyuncular.dat": {"boy": 1, "gun": "bugün"}, "world/region/r.0.0.mca": {"boy": 1, "gun": "bugün"}, "world/mappet-backups/mappet-2026-12-20.zip": {"zip": {"quests/kopru.json": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}], "oduller": [{"id": "diamond", "n": 1}], "kabul": [], "red": [], "bitti": []}, "quests/pazar.json": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 2}], "oduller": [{"id": "emerald", "n": 1}], "kabul": [], "red": [], "bitti": []}, "states.json": {"kopru_acik": 0, "etkinlik_puani": 120}, "npcs/bekci.json": {"default": {"morph": "villager"}}, "scripts/pano.js": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "gun": "20 Aralık"}, "world/mappet-backups/mappet-2026-12-21.zip": {"zip": {"quests/kopru.json": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}, "quests/pazar.json": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 2}], "oduller": [{"id": "emerald", "n": 1}], "kabul": [], "red": [], "bitti": []}, "states.json": {"kopru_acik": 1, "etkinlik_puani": 260}, "npcs/bekci.json": {"default": {"morph": "villager"}}, "scripts/pano.js": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "gun": "21 Aralık"}, "world/mappet-backups/mappet-2026-12-22.zip": {"zip": {"quests/kopru.json": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}, "quests/pazar.json": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 2}], "oduller": [{"id": "emerald", "n": 1}], "kabul": [], "red": [], "bitti": []}, "states.json": {"kopru_acik": 1, "etkinlik_puani": 340}, "npcs/bekci.json": {"default": {"morph": "villager"}}, "scripts/pano.js": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "gun": "bugün"}, "world/mappet/quests/kopru.json": {"ic": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}, "gun": "bugün"}}, "konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\"", "[Mappet] Backup world/mappet-backups/mappet-2026-12-22.zip: 5 files, 0.1 MB"]}}}
```

```gorev
Köprü görevini panelden sil, sonra yalnız onu yedekten geri getir. Son hali 5 zombi ve 3 elmastı: hangi günün yedeğinde olduğuna bak. Pazar görevinin bugünkü hali kalsın.
```

```adimlar
1. **Paneli aç ( = )**, **Görevler**, `kopru`, **Sil**. Paneli kapat.
2. **Sunucu bilgisayarı**, **Sunucuyu durdur**.
3. `world/mappet-backups` içindeki zip'leri aç, `quests/kopru.json` dosyalarını karşılaştır.
4. Doğru günden yalnız bu dosyayı **world/mappet içine çıkar**.
5. **Sunucuyu başlat**, panelde iki göreve de bak.
```

```cozum
delete k.quests.kopru;
yap("sunucu:deneme:durdur");
yap("sunucu:deneme:cikar:world/mappet-backups/mappet-2026-12-22.zip!quests/kopru.json");
yap("sunucu:deneme:baslat");
```

```ipucu
Zip'i seç, **Zip'i aç**, `quests` klasörüne gir, `kopru.json` dosyasına tıkla. Çıkar düğmesi seçili dosya içindir; dosya seçili değilken **Hepsini** çıkarır.
```

```denetim
dene("Köprü görevi doğru haliyle geldi", function (d) { var y = d.k.yapilan || []; d.olsun(y.some(function (x) { return /:cikar:/.test(x); }), "Önce görevi panelden sil, sonra zip'in içinden geri çıkar."); var g = d.k.quests.kopru; d.olsun(g, "Panelde kopru görevi yok."); d.olsun(g.hedefler[0].n === 5 && g.oduller[0].n === 3, "Gelen görev eski: " + g.hedefler[0].n + " zombi, " + g.oduller[0].n + " elmas. Son hali 5 zombi ve 3 elmastı."); });
dene("Bugünkü pazar değişikliği duruyor", function (d) { var g = d.k.quests.pazar; d.olsun(g && g.oduller[0].n === 4, "Pazar görevinin ödülü " + (g ? g.oduller[0].n : 0) + " zümrüte dönmüş, bugün 4 yapmıştın. Yedeğin hepsini değil, yalnız kaybolan dosyayı çıkar."); });
dene("Sunucu kapalıyken yaptın", function (d) { var y = d.k.yapilan || [], i = y.map(function (x) { return /:cikar:/.test(x); }).lastIndexOf(true), o = y.slice(0, i).filter(function (x) { return /:(durdur|baslat)$|:konsol:stop$/.test(x); }).pop(); d.olsun(i >= 0, "Daha yedekten bir dosya çıkarmadın."); d.olsun(o && !/baslat$/.test(o), "Dosyayı sunucu açıkken koydun. Önce Sunucuyu durdur, sonra çıkar."); });
dene("Sunucu yeniden açık", function (d) { d.olsun(d.k.sunucu.deneme.acik, "Sunucu kapalı kaldı. Sunucuyu başlat."); });
dene("Önce sildin", function (d) { d.olsun((d.k.sunucu.deneme.silinen || []).some(function (y) { return /quests\/kopru\.json$/.test(y); }), "Köprü görevi hiç silinmedi, yani geri getirilecek bir şey yoktu. Görevler bölümünde kopru görevini sil, sonra aynı yolu yürü."); });
```

```baska
delete k.quests.kopru;
yap("sunucu:deneme:konsol:stop");
yap("sunucu:deneme:cikar:world/mappet-backups/mappet-2026-12-21.zip!quests/kopru.json");
yap("sunucu:deneme:baslat");
```

```yanlis
delete k.quests.kopru;
yap("sunucu:deneme:durdur");
yap("sunucu:deneme:cikar:world/mappet-backups/mappet-2026-12-22.zip!");
yap("sunucu:deneme:baslat");
```

```yanlis
delete k.quests.kopru;
yap("sunucu:deneme:cikar:world/mappet-backups/mappet-2026-12-22.zip!quests/kopru.json");
yap("sunucu:deneme:durdur");
yap("sunucu:deneme:baslat");
```

```yanlis
delete k.quests.kopru;
yap("sunucu:deneme:durdur");
yap("sunucu:deneme:cikar:world/mappet-backups/mappet-2026-12-20.zip!quests/kopru.json");
yap("sunucu:deneme:baslat");
```

## Defter neden geri gelmedi?
bravo: Defter kapanırken yazılır. Önce kapat, sonra dosyayı koy: sıra buydu.
bolumler: quests
ac: sunucu
ortam: {"kontrol": ["sunucu"]}

Birisi konsolda yanlış komut yazdı ve `etkinlik_puani` satırı silindi. Dün akşam 340'tı. Dosya basit: `states.json`. Açık sunucuda üstüne koyup "yeniden başlatırım, okur" diyorsun.

Olmaz. Sunucunun defteri **bellekte** yaşar. Mappet `states.json` dosyasını yalnız açılışta okur. Kapanırken de bellektekini dosyanın üstüne yazar:

1. Sen iyi dosyayı koyarsın.
2. Sunucuyu kapatırsın, kapanırken bellekteki eksik defteri yazar.
3. Açılır ve az önce yazdığı eksik dosyayı okur.

Panel içeriği (görev, diyalog) bu kadar katı değildir, dosya değişince Mappet yenisini okur. Hangisi hangisiydi diye ezberleme. Tek kural yeter: **dosyaya dokunacaksan önce sunucuyu kapat.**

```kurulum
{"quests": {"pazar": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle, tüccara söyle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 4}], "oduller": [{"id": "emerald", "n": 4}], "kabul": [], "red": [], "bitti": []}, "kopru": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}}, "sunucu": {"deneme": {"dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "server.properties": {"ic": "level-name=world\nonline-mode=true\nenable-command-block=true\nop-permission-level=4", "gun": "1 Aralık"}, "world/mappet/states.json": {"ic": {"kopru_acik": 1}, "gun": "bugün"}, "world/mappet/npcs/bekci.json": {"ic": {"default": {"morph": "villager"}}, "gun": "14 Aralık"}, "world/mappet/audio/ruzgar.ogg": {"boy": 1, "gun": "3 Aralık"}, "world/mappet/quests/pazar.json": {"ic": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle, tüccara söyle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 4}], "oduller": [{"id": "emerald", "n": 4}], "kabul": [], "red": [], "bitti": []}, "gun": "bugün"}, "world/level.dat": {"boy": 1, "gun": "bugün"}, "world/playerdata/oyuncular.dat": {"boy": 1, "gun": "bugün"}, "world/region/r.0.0.mca": {"boy": 1, "gun": "bugün"}, "world/mappet-backups/mappet-2026-12-20.zip": {"zip": {"quests/kopru.json": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}], "oduller": [{"id": "diamond", "n": 1}], "kabul": [], "red": [], "bitti": []}, "quests/pazar.json": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 2}], "oduller": [{"id": "emerald", "n": 1}], "kabul": [], "red": [], "bitti": []}, "states.json": {"kopru_acik": 0, "etkinlik_puani": 120}, "npcs/bekci.json": {"default": {"morph": "villager"}}, "scripts/pano.js": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "gun": "20 Aralık"}, "world/mappet-backups/mappet-2026-12-21.zip": {"zip": {"quests/kopru.json": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}, "quests/pazar.json": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 2}], "oduller": [{"id": "emerald", "n": 1}], "kabul": [], "red": [], "bitti": []}, "states.json": {"kopru_acik": 1, "etkinlik_puani": 260}, "npcs/bekci.json": {"default": {"morph": "villager"}}, "scripts/pano.js": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "gun": "21 Aralık"}, "world/mappet-backups/mappet-2026-12-22.zip": {"zip": {"quests/kopru.json": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}, "quests/pazar.json": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 2}], "oduller": [{"id": "emerald", "n": 1}], "kabul": [], "red": [], "bitti": []}, "states.json": {"kopru_acik": 1, "etkinlik_puani": 340}, "npcs/bekci.json": {"default": {"morph": "villager"}}, "scripts/pano.js": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "gun": "bugün"}, "world/mappet/quests/kopru.json": {"ic": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}, "gun": "bugün"}}, "konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\"", "[Mappet] Backup world/mappet-backups/mappet-2026-12-22.zip: 5 files, 0.1 MB"]}}}
```

```gorev
`etkinlik_puani` yeniden 340 olsun ve sunucu açıkken de öyle kalsın.
```

```adimlar
1. Konsola `mp state print ~` yaz: `etkinlik_puani` satırı yok.
2. **Sunucuyu durdur**.
3. Bugünün zip'inden yalnız `states.json` dosyasını çıkar.
4. **Sunucuyu başlat**, konsola yine `mp state print ~` yaz.
```

```cozum
yap("sunucu:deneme:durdur");
yap("sunucu:deneme:cikar:world/mappet-backups/mappet-2026-12-22.zip!states.json");
yap("sunucu:deneme:baslat");
yap("sunucu:deneme:konsol:mp state print ~");
```

```ipucu
Dosyayı koydun ve kayboldu mu? Yeniden dene ama bu kez **önce** durdur.
```

```denetim
dene("Sunucu 340 diyor", function (d) { var s = d.k.sunucu.deneme; d.olsun(s.acik, "Sunucu kapalı. Başlat ki defteri okusun."); d.olsun((s.bellek || {}).etkinlik_puani === 340, d.yapti(/:cikar:.*states\.json/) || d.yapti(/zip!$/) ? (s.bellek || {}).etkinlik_puani ? "Defterde etkinlik_puani = " + s.bellek.etkinlik_puani + ". Bu daha eski bir günün hali, son hali 340'tı." : "Çalışan sunucunun defterinde etkinlik_puani yok. Dosyayı sunucu açıkken koyduysan sunucu kapanırken üstüne yazmıştır." : "etkinlik_puani hâlâ yok. Bugünün zip'inde states.json dosyasına bak."); });
dene("Kapanınca da kalıyor", function (d) { var s = d.k.sunucu.deneme; if (s.acik) d.sunucuYap("sunucu:deneme:durdur"); d.olsun((d.dosya("deneme", "world/mappet/states.json") || {}).etkinlik_puani === 340, "Sunucu kapanınca states.json içinde etkinlik_puani 340 olmuyor."); });
dene("Pazar görevi eskimedi", function (d) { d.olsun(d.k.quests.pazar && d.k.quests.pazar.oduller[0].n === 4, "Defteri kurtarırken görevleri de eskittin. Yalnız states.json çıkar."); });
```

```baska
yap("sunucu:deneme:konsol:mp state set ~ etkinlik_puani 340");
```

```yanlis
yap("sunucu:deneme:cikar:world/mappet-backups/mappet-2026-12-22.zip!states.json");
yap("sunucu:deneme:durdur");
yap("sunucu:deneme:baslat");
```

```yanlis
yap("sunucu:deneme:durdur");
yap("sunucu:deneme:cikar:world/mappet-backups/mappet-2026-12-22.zip!");
yap("sunucu:deneme:baslat");
```

```yanlis
yap("sunucu:deneme:durdur");
yap("sunucu:deneme:cikar:world/mappet-backups/mappet-2026-12-20.zip!states.json");
yap("sunucu:deneme:baslat");
```

## Yedek var, içim rahat

Sunucunun altı aydır her gün yedeği alınıyor. Hiçbiri bir kez bile açılmadı, geri konmadı.

Bu yedekler ne kadar güvenli?

```secenek
- [x] Bilinmez. Geri yüklemeyi denemeden yedeğin çalıştığını bilemezsin. :: Zip boş, eksik ya da yanlış klasörün olabilir. Bunu öğrenmenin kötü zamanı, ona muhtaç olduğun gecedir.
- [ ] Çok güvenli; altı aylık yedek var. :: Mappet son 7 zip'i tutar. Ayrıca sayı, sağlamlığı göstermez.
- [ ] Güvenli, çünkü Mappet hata verirse söylerdi. :: Zip düzgün yazılsa bile içinde ihtiyacın olan şey olmayabilir: ses dosyaları, oyuncular ve bloklar zaten yok.
```

## Zor hali: yedeği önceden dene
bravo: Yedeğin çalıştığını artık biliyorsun, çünkü çalıştırdın. Canlı sunucu bunun farkına bile varmadı.
bolumler: quests
ac: sunucu
ortam: {"kontrol": ["sunucu"]}

Geri yüklemeyi **deneme dünyasında** prova et. Deneme sunucusu, oyuncusu olmayan ikinci bir kopyadır; orada bir şey bozulursa kimse görmez.

İki sunucu var: `canli` açık ve içinde oyuncular var. `deneme` kapalı ve boş. Canlının bugünkü yedeği denemede açılıyor mu, içinden görevler ve defter çıkıyor mu?

Denemeyi erken başlatırsan o da kendi boş yedeğini aynı adla alır. Yapıştırınca "burada zaten var" yazısı çıkar: **Üzerine yaz** de.

Tuzak: provayı canlıda yapma. "Aynı dosyaları geri koyuyorum, ne olacak" dediğin anda bugün yapılan her şey sabaha döner.

```kurulum
{"quests": {"pazar": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle, tüccara söyle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 4}], "oduller": [{"id": "emerald", "n": 4}], "kabul": [], "red": [], "bitti": []}, "kopru": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}}, "sunucu": {"canli": {"dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "server.properties": {"ic": "level-name=world\nonline-mode=true\nenable-command-block=true\nop-permission-level=4", "gun": "1 Aralık"}, "world/mappet/states.json": {"ic": {"kopru_acik": 1, "etkinlik_puani": 340}, "gun": "bugün"}, "world/mappet/npcs/bekci.json": {"ic": {"default": {"morph": "villager"}}, "gun": "14 Aralık"}, "world/mappet/audio/ruzgar.ogg": {"boy": 1, "gun": "3 Aralık"}, "world/mappet/quests/pazar.json": {"ic": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle, tüccara söyle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 4}], "oduller": [{"id": "emerald", "n": 4}], "kabul": [], "red": [], "bitti": []}, "gun": "bugün"}, "world/level.dat": {"boy": 1, "gun": "bugün"}, "world/playerdata/oyuncular.dat": {"boy": 1, "gun": "bugün"}, "world/region/r.0.0.mca": {"boy": 1, "gun": "bugün"}, "world/mappet-backups/mappet-2026-12-20.zip": {"zip": {"quests/kopru.json": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 3}], "oduller": [{"id": "diamond", "n": 1}], "kabul": [], "red": [], "bitti": []}, "quests/pazar.json": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 2}], "oduller": [{"id": "emerald", "n": 1}], "kabul": [], "red": [], "bitti": []}, "states.json": {"kopru_acik": 0, "etkinlik_puani": 120}, "npcs/bekci.json": {"default": {"morph": "villager"}}, "scripts/pano.js": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "gun": "20 Aralık"}, "world/mappet-backups/mappet-2026-12-21.zip": {"zip": {"quests/kopru.json": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}, "quests/pazar.json": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 2}], "oduller": [{"id": "emerald", "n": 1}], "kabul": [], "red": [], "bitti": []}, "states.json": {"kopru_acik": 1, "etkinlik_puani": 260}, "npcs/bekci.json": {"default": {"morph": "villager"}}, "scripts/pano.js": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "gun": "21 Aralık"}, "world/mappet-backups/mappet-2026-12-22.zip": {"zip": {"quests/kopru.json": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}, "quests/pazar.json": {"baslik": "Pazar borcu", "oyku": "Örümcekleri temizle.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:spider", "n": 2}], "oduller": [{"id": "emerald", "n": 1}], "kabul": [], "red": [], "bitti": []}, "states.json": {"kopru_acik": 1, "etkinlik_puani": 340}, "npcs/bekci.json": {"default": {"morph": "villager"}}, "scripts/pano.js": "function main(c)\n{\n    c.getSubject().send(\"§eGörev panosuna bak.\");\n}\n"}, "gun": "bugün"}, "world/mappet/quests/kopru.json": {"ic": {"baslik": "Köprü bekçisi", "oyku": "Köprüdeki zombileri temizle, sonra bekçiye dön.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}, "gun": "bugün"}}, "konsol": ["[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\"", "[Mappet] Backup world/mappet-backups/mappet-2026-12-22.zip: 5 files, 0.1 MB"]}, "deneme": {"acik": false, "konsol": ["Sunucu kapandı."], "dosya": {"mods/mappet-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "world/level.dat": {"boy": 1, "gun": "10 Aralık"}, "world/mappet-backups": {"klasor": true}, "world/mappet/quests/ornek.json": {"ic": {"baslik": "Örnek", "oyku": "Deneme.", "iptal": true, "aninda": false, "gorunur": true, "hedefler": [{"tur": "oldur", "varlik": "minecraft:zombie", "n": 5}], "oduller": [{"id": "diamond", "n": 3}], "kabul": [], "red": [], "bitti": []}, "gun": "10 Aralık"}, "world/mappet/states.json": {"ic": {}, "gun": "10 Aralık"}}}}}
```

```gorev
1. Canlının bugünkü yedeğini `deneme` sunucusuna kopyala.
2. Hepsini orada `world/mappet` içine çıkar, **sonra** denemeyi başlat.
3. Deneme konsolunda `mp state print ~` yaz, defteri oku.

Canlı hiç durmasın.
```

```adimlar
1. `canli` seçiliyken `world/mappet-backups` içinde bugünün zip'ini seç, **Kopyala**.
2. Üstten `deneme` sunucusuna geç, `world/mappet-backups` klasörüne gir, **Buraya yapıştır**.
3. Zip'i aç, bir şey seçmeden **Hepsini world/mappet içine çıkar**.
4. `deneme` sunucusunu başlat, konsoluna `mp state print ~` yaz.
```

```cozum
yap("sunucu:canli:kopyala:world/mappet-backups/mappet-2026-12-22.zip>deneme!world/mappet-backups/mappet-2026-12-22.zip");
yap("sunucu:deneme:cikar:world/mappet-backups/mappet-2026-12-22.zip!");
yap("sunucu:deneme:baslat");
yap("sunucu:deneme:konsol:mp state print ~");
```

```ipucu
Çıkarma seçili dosyanın yanındaki düğmedir. Zip'i açınca hiçbir şey seçmezsen düğmede **Hepsini** yazar.
```

```denetim
dene("Görevler denemede var", function (d) { d.olsun(d.dosya("deneme", "world/mappet/quests/kopru.json") && d.dosya("deneme", "world/mappet/quests/pazar.json"), "Deneme sunucusunun world/mappet/quests klasöründe kopru ve pazar yok. Zip'i oraya kopyalayıp hepsini çıkar."); });
dene("Deneme açıldı, defteri dolu", function (d) { var s = d.k.sunucu.deneme; d.olsun(s.acik, "Deneme sunucusu kapalı. Yedeğin çalıştığını ancak açınca görürsün."); d.olsun((s.bellek || {}).etkinlik_puani === 340, "Deneme açık ama defterinde etkinlik_puani 340 değil. Dosyaları sunucu kapalıyken çıkar, sonra başlat."); });
dene("Baktın, varsaymadın", function (d) { d.olsun(d.konsolda("deneme", /^> mp state print/), "Deneme konsolunda mp state print ~ yazıp defteri oku."); });
dene("Canlı hiç etkilenmedi", function (d) { var s = d.k.sunucu.canli; d.olsun(s.acik && !d.yapti(/^sunucu:canli:(durdur|cikar|sil)/), "Canlı sunucuya dokundun. Prova yalnız denemede yapılır."); d.olsun(d.dosya("canli", "world/mappet/quests/pazar.json").oduller[0].n === 4, "Canlıdaki pazar görevi eski haline dönmüş."); });
```

```baska
yap("sunucu:canli:kopyala:world/mappet-backups/mappet-2026-12-22.zip>deneme!yedek.zip");
yap("sunucu:deneme:cikar:yedek.zip!");
yap("sunucu:deneme:baslat");
yap("sunucu:deneme:konsol:mp state print ~");
```

```yanlis
yap("sunucu:canli:durdur");
yap("sunucu:canli:cikar:world/mappet-backups/mappet-2026-12-22.zip!");
yap("sunucu:canli:baslat");
yap("sunucu:canli:konsol:mp state print ~");
```

```yanlis
yap("sunucu:deneme:baslat");
yap("sunucu:canli:kopyala:world/mappet-backups/mappet-2026-12-22.zip>deneme!world/mappet-backups/mappet-2026-12-22.zip");
yap("sunucu:deneme:cikar:world/mappet-backups/mappet-2026-12-22.zip!");
yap("sunucu:deneme:konsol:mp state print ~");
```

## Yedek planı
bravo: Dört satırlık plan, altı aylık umuttan iyidir.

Son iş plan yapmak: ne sıklıkta, nereye, kim deneyecek? Mappet'in kendi yedeği işin yalnız bir parçasıdır. Aynı diskte durduğu için disk bozulursa o da gider.

```gorev
Her işi zamanına koy.
```

```tasi
- Mappet'in günlük zip'i => Kendiliğinden, her gün :: Sen yalnız Saklanacak yedek sayısının 0 olmadığına bakarsın.
- Bütün world klasörünü başka bilgisayara kopyalamak => Haftada bir, sen :: Bloklar, oyuncular ve sesler yalnız burada saklanır. Kopya aynı diskte durmasın.
- Yedeği deneme sunucusunda açmak => Ayda bir, adı belli bir kişi :: "Biri dener" demek "kimse denemez" demektir. Ad yaz.
- world/mappet klasörünün elle kopyası => Büyük değişiklikten hemen önce :: Günlük zip sabahın halidir. Öğleden sonraki işini o bilmez.
```

## Kendi oyununda yap

Bunu önce **deneme dünyanda** yap. Tek oyunculu dünyada klasör `saves/<dünya adı>/mappet` altındadır.

```liste
- `world/mappet-backups` klasörünü aç. Bugünün zip'i var mı? :: Yoksa sunucu bugün 30 saniyeden uzun açık kalmamış ya da `backups.keep` 0 olabilir.
- Deneme dünyanda önemsiz bir görev kaydet, sil, sunucuyu kapat, zip'ten yalnız o dosyayı geri koy. :: Zip sabahın hali olduğu için yeni yaptığın görev içinde olmayabilir. Bir gün önceki bir görev seç.
- `world` klasörünün tamamını başka bir diske kopyala. :: Sunucu kapalıyken.
- Sunucu günlüğünde `.corrupt-` geçen bir satır görürsen dosyayı silme. :: Mappet okuyamadığı dosyayı bu adla kenara koyar ve `.bak` dosyasını kullanır. Bozuk dosya sana sebebi anlatır.
- Yedek planını yaz: ne, ne sıklıkta, nerede, kim. :: Yanına son denemenin tarihini de yaz.
```

## Son
- `.bak` bir önceki kayıttır, günlük zip sabahın halidir.
- Yalnız kaybolanı geri koy, en yeni **sağlam** yedekten.
- Dosyaya dokunacaksan önce sunucuyu kapat.
- Denenmemiş yedek, umuttur.

Sıradaki ders **İçerik paketi**: aynı dosyaları bu kez kurtarmak için değil, başka bir dünyaya taşımak için toplayacaksın.
