# Gerçek sunucuya kur
slug: sunucuya-kur
seviye: zor
bolum: Sunucuya çıkış
sure: 15
simge: anvil
ozet: Boş klasörden oyuncunun girip görev yaptığı sunucuya: modlar, sözleşme, lisans, yetkiler, bağlantı.
hedef: Bir Mappet sunucusunu sıfırdan açacak, günlükteki hataları sırayla gidereceksin. Sonra her şeyi yetkisiz bir oyuncunun gözüyle deneyeceksin.

Tek oyunculu dünya, evdeki mutfağındır: dolapların yerini bilirsin, eksik varsa kendin tamamlarsın. Sunucu ise lokantadır. Kapıdan giren kişi mutfağı bilmez, eksiği göremez, yalnız önüne geleni görür.

Bu derste lokantayı açıyorsun. İki alışkanlık kazanacaksın: **günlükteki ilk hatayı okumak** ve **yetkisiz oyuncu gibi denemek**.

## İlk açılış: günlüğü oku
bravo: Hata iki kez değişti. Hatanın değişmesi ilerlemektir: bir duvarı geçtin, sonrakini gördün.
bolumler: scripts
ac: sunucu
ortam: {"kontrol": ["sunucu"]}

Mappet 1.12.2 modudur. Sunucun da **Forge 1.12.2** olmalı; 1.16 ya da 1.20 sunucusuna konmaz. Mappet tek başına da çalışmaz: **McLib** ve **Metamorph** modlarını ister, üçü de 1.12.2 için olmalı.

Aşağıdaki sunucu açılmıyor. Yöntem hep aynı:

1. Sunucuyu başlat.
2. Konsolda **ilk hatayı** bul ve yalnız onu gider.
3. Yeniden başlat. Bir sonraki hata görünür.

Tuzak: `mods` klasörüne ne bulduysan koymak. OptiFine gibi görüntü modları yalnız oyuncunun bilgisayarı içindir; sunucuda ekran yoktur, o modu yükleyen sunucu açılmadan kapanır.

```kurulum
{"scripts": {}, "sunucu": {"sunucu": {"acik": false, "lisansli": false, "dosya": {"forge-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "minecraft_server.1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mappet-1.3.451-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "eula.txt": {"ic": "# Mojang sözleşmesi: önce oku, sonra kabul et\neula=false", "gun": "dün"}}}, "indirilenler": {"tur": "klasor", "dosya": {"mclib-1.12.2-2.4.2.jar": {"boy": 1, "gun": "bugün"}, "metamorph-1.12.2-1.3.1.jar": {"boy": 1, "gun": "bugün"}, "metamorph-1.10.2-1.1.jar": {"boy": 1, "gun": "bugün"}, "OptiFine-1.12.2-HD.jar": {"boy": 1, "gun": "bugün"}, "anahtar.txt": {"ic": "Lisans anahtarın (kimseyle paylaşma):\nDERS-ICIN-UYDURMA-ANAHTAR", "gun": "bugün"}}}}}
```

```gorev
Hataları sırayla gider. Günlük sana lisans anahtarını sorduğunda bu adım bitmiştir.
```

```adimlar
1. **Sunucuyu başlat**. Konsoldaki kırmızı satırı oku: hangi modlar eksik?
2. `indirilenler` klasöründe doğru dosyayı seç, **Kopyala**. `sunucu` sekmesinde `mods` klasörüne gir, **Buraya yapıştır**. İkinci mod için de aynısını yap.
3. Yeniden başlat. Bu kez sözleşme satırı gelir: `eula.txt`, **Düzenle**, `eula=true`, **Dosyayı kaydet**.
4. Yeniden başlat ve son satırı oku.
```

```cozum
yap("sunucu:sunucu:baslat");
yap("sunucu:indirilenler:kopyala:mclib-1.12.2-2.4.2.jar>sunucu!mods/mclib-1.12.2-2.4.2.jar");
yap("sunucu:indirilenler:kopyala:metamorph-1.12.2-1.3.1.jar>sunucu!mods/metamorph-1.12.2-1.3.1.jar");
yap("sunucu:sunucu:baslat");
yap("sunucu:sunucu:yaz:eula.txt=# Mojang sözleşmesi: önce oku, sonra kabul et\neula=true");
yap("sunucu:sunucu:baslat");
```

```ipucu
Dosya adındaki `1.12.2` Minecraft sürümüdür, öteki sayı modun kendi sürümüdür. Yanlış dosyayı koyduysan seç ve **Sil**.
```

```ipucu
Sunucu başlamadan kapanıyorsa konsolda **Sunucu kapandı.** yazısının hemen üstündeki satıra bak.
```

```denetim
function mods(d) { return Object.keys(d.k.sunucu.sunucu.dosya).filter(function (y) { return /^mods\/.+\.jar$/.test(y); }).map(function (y) { return y.slice(5); }); }
dene("Mappet'in istediği modlar yerinde", function (d) { var m = mods(d); d.olsun(m.some(function (a) { return /^mclib/.test(a); }), "mods klasöründe McLib yok."); d.olsun(m.indexOf("metamorph-1.12.2-1.3.1.jar") >= 0, "mods klasöründe 1.12.2 için olan Metamorph yok."); });
dene("Fazla mod yok", function (d) { var f = mods(d).filter(function (a) { return /optifine|1\.10\.2/i.test(a); }); d.olsun(!f.length, "mods klasöründe sunucuya ait olmayan dosya var: " + f.join(", ") + "."); d.olsun(mods(d).length > 1, "mods klasöründe yalnız Mappet var."); });
dene("Sözleşme kabul edildi", function (d) { d.olsun(/eula\s*=\s*true/.test(String(d.dosya("sunucu", "eula.txt"))), "eula.txt içinde eula=true yazmıyor."); });
dene("Günlük lisansa kadar ilerledi", function (d) { d.olsun(d.konsolda("sunucu", /no_license_key/), "Konsolda daha lisans satırı görünmedi. Sunucuyu yeniden başlat, çıkan ilk hatayı oku."); });
```

```baska
yap("sunucu:indirilenler:kopyala:mclib-1.12.2-2.4.2.jar>sunucu!mods/mclib-1.12.2-2.4.2.jar");
yap("sunucu:indirilenler:kopyala:metamorph-1.10.2-1.1.jar>sunucu!mods/metamorph-1.10.2-1.1.jar");
yap("sunucu:sunucu:baslat");
yap("sunucu:sunucu:sil:mods/metamorph-1.10.2-1.1.jar");
yap("sunucu:indirilenler:kopyala:metamorph-1.12.2-1.3.1.jar>sunucu!mods/metamorph-1.12.2-1.3.1.jar");
yap("sunucu:sunucu:yaz:eula.txt=eula=true");
yap("sunucu:sunucu:baslat");
```

```yanlis
yap("sunucu:sunucu:baslat");
```

```yanlis
yap("sunucu:indirilenler:kopyala:mclib-1.12.2-2.4.2.jar>sunucu!mods/mclib-1.12.2-2.4.2.jar");
yap("sunucu:indirilenler:kopyala:metamorph-1.12.2-1.3.1.jar>sunucu!mods/metamorph-1.12.2-1.3.1.jar");
yap("sunucu:indirilenler:kopyala:OptiFine-1.12.2-HD.jar>sunucu!mods/OptiFine-1.12.2-HD.jar");
yap("sunucu:sunucu:yaz:eula.txt=# Mojang sözleşmesi: önce oku, sonra kabul et\neula=true");
yap("sunucu:sunucu:baslat");
```

```yanlis
yap("sunucu:indirilenler:kopyala:mclib-1.12.2-2.4.2.jar>sunucu!mods/mclib-1.12.2-2.4.2.jar");
yap("sunucu:indirilenler:kopyala:metamorph-1.10.2-1.1.jar>sunucu!mods/metamorph-1.10.2-1.1.jar");
yap("sunucu:sunucu:yaz:eula.txt=# Mojang sözleşmesi: önce oku, sonra kabul et\neula=true");
yap("sunucu:sunucu:baslat");
```

```yanlis
yap("sunucu:indirilenler:kopyala:mclib-1.12.2-2.4.2.jar>sunucu!mods/mclib-1.12.2-2.4.2.jar");
yap("sunucu:indirilenler:kopyala:metamorph-1.12.2-1.3.1.jar>sunucu!mods/metamorph-1.12.2-1.3.1.jar");
yap("sunucu:sunucu:yaz:eula.txt=eula=evet");
yap("sunucu:sunucu:baslat");
```

## Lisans anahtarı
bravo: Sunucu açıldı. Bu satırı gördüysen modlar, sözleşme ve anahtar tamam demektir.
bolumler: scripts
ac: sunucu
ortam: {"kontrol": ["sunucu"]}

Mappet'i herkese açık bir sunucuda çalıştıran kişi bir **lisans anahtarı** kullanır. Anahtar yoksa sunucu bilerek kapanır; bu bir arıza değildir.

İlk denemede Mappet senin için bir dosya oluşturdu: `config/mappet_license.json`

- `license_key`: anahtarın, tırnakların arasına.
- `server_address`: yalnız lisansın bir adrese bağlıysa doldurulur. Değilse boş kalır.
- `grace_days`: lisans sunucusuna ulaşılamazsa kaç gün idare edeceği.

Tek oyunculu dünyada ve sunucuna giren oyuncularda anahtar gerekmez.

Tuzak: anahtar bir paroladır. Ekran görüntüsüne, sohbete, yedek diye paylaştığın zip'e girmesin. Açılıştan sonra oluşan `config/.mappet-license` klasörünü de silme; sunucunun kimliği oradadır.

```kurulum
{"scripts": {}, "sunucu": {"sunucu": {"acik": false, "dosya": {"forge-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "minecraft_server.1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mappet-1.3.451-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2-2.4.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2-1.3.1.jar": {"boy": 1, "gun": "1 Aralık"}, "eula.txt": {"ic": "# Mojang sözleşmesi: önce oku, sonra kabul et\neula=true", "gun": "dün"}, "server.properties": {"ic": "level-name=world\nonline-mode=true\nenable-command-block=false\nop-permission-level=4\nspawn-protection=16", "gun": "dün"}, "config/mappet_license.json": {"ic": {"license_key": "", "server_address": "", "grace_days": 7}, "gun": "bugün"}}, "konsol": ["> java -jar forge-1.12.2.jar nogui", "[Mappet-License] reject: no_license_key - no license_key in config/mappet_license.json", "[Mappet] License check failed (no_license_key: no license_key in config/mappet_license.json) - refusing to start. Configure config/mappet_license.json.", "Sunucu kapandı."]}, "indirilenler": {"tur": "klasor", "dosya": {"mclib-1.12.2-2.4.2.jar": {"boy": 1, "gun": "bugün"}, "metamorph-1.12.2-1.3.1.jar": {"boy": 1, "gun": "bugün"}, "metamorph-1.10.2-1.1.jar": {"boy": 1, "gun": "bugün"}, "OptiFine-1.12.2-HD.jar": {"boy": 1, "gun": "bugün"}, "anahtar.txt": {"ic": "Lisans anahtarın (kimseyle paylaşma):\nDERS-ICIN-UYDURMA-ANAHTAR", "gun": "bugün"}}}}}
```

```gorev
`indirilenler/anahtar.txt` içindeki anahtarı lisans dosyasına yaz ve sunucuyu aç.
```

```adimlar
1. `indirilenler` sekmesinde `anahtar.txt` dosyasını seç, ikinci satırdaki anahtarı kopyala.
2. `sunucu` sekmesinde `config`, `mappet_license.json`, **Düzenle**.
3. `"license_key": ""` satırında anahtarı iki tırnağın arasına yapıştır. **Dosyayı kaydet**.
4. **Sunucuyu başlat**, konsolda `license ok` ve `Done` satırlarını bul.
```

```cozum
yap("sunucu:sunucu:yaz:config/mappet_license.json={\"license_key\": \"DERS-ICIN-UYDURMA-ANAHTAR\", \"server_address\": \"\", \"grace_days\": 7}");
yap("sunucu:sunucu:baslat");
```

```ipucu
Satır böyle görünmeli: `"license_key": "DERS-ICIN-UYDURMA-ANAHTAR",` Tırnaklar ve sondaki virgül durur.
```

```denetim
dene("Dosya okunabiliyor", function (d) { var l = d.dosya("sunucu", "config/mappet_license.json"); d.olsun(l !== null, "mappet_license.json silinmiş. Sunucuyu başlat, Mappet dosyayı boş anahtarla yeniden yazar."); d.olsun(l && typeof l === "object", "mappet_license.json bozuldu: bir tırnak, virgül ya da süslü parantez eksik. Mappet okuyamadığı dosyayı anahtarsız sayar."); });
dene("Anahtar doğru satırda", function (d) { var l = d.dosya("sunucu", "config/mappet_license.json"), a = l && l.license_key || ""; d.olsun(a.trim() === "DERS-ICIN-UYDURMA-ANAHTAR", a ? "license_key şu oldu: " + a + ". Anahtarı harfi harfine yaz." : "license_key hâlâ boş."); });
dene("Sunucu açık", function (d) { d.olsun(d.k.sunucu.sunucu.acik, "Sunucu kapalı. Dosyayı kaydettikten sonra yeniden başlat."); });
```

```baska
yap("sunucu:sunucu:yaz:config/mappet_license.json={ \"license_key\": \"DERS-ICIN-UYDURMA-ANAHTAR\" }");
yap("sunucu:sunucu:baslat");
```

```yanlis
yap("sunucu:sunucu:baslat");
```

```yanlis
yap("sunucu:sunucu:yaz:config/mappet_license.json={\"license_key\": \"\", \"server_address\": \"DERS-ICIN-UYDURMA-ANAHTAR\", \"grace_days\": 7}");
yap("sunucu:sunucu:baslat");
```

```yanlis
yap("sunucu:sunucu:yaz:config/mappet_license.json={\n    \"license_key\": DERS-ICIN-UYDURMA-ANAHTAR,\n    \"server_address\": \"\",\n    \"grace_days\": 7\n}");
yap("sunucu:sunucu:baslat");
```

```yanlis
yap("sunucu:sunucu:yaz:config/mappet_license.json={\"license_key\": \"DERS-ICIN-UYDURMA-ANAHTAR\", \"server_address\": \"\", \"grace_days\": 7}");
```

## Hangi dosya nereye?
bravo: Sunucuyu taşırken bu dört yeri ayrı ayrı sayarsan hiçbir şey unutulmaz.

Sunucu açıldı ama boş. Şimdi içerik gelecek. Dört yer var ve her birinin işi ayrı:

- `mods`: modların `.jar` dosyaları.
- `config`: modların ayarları. Dünya silinse de kalır.
- `world/mappet`: senin içeriğin. Görevler, scriptler, sesler, dokular ve sunucunun defteri.
- Sunucu klasörünün kendisi: Minecraft'ın ayarları.

Tuzak: sesi ya da dokuyu kendi bilgisayarındaki oyun klasörüne koymak. Sende çalar, oyuncuda çalmaz. Mappet'in ses ve doku klasörleri **sunucudadır**; oyuncu gereken dosyayı oradan kendiliğinden indirir.

```gorev
Her dosyayı yerine koy.
```

```tasi
- Metamorph .jar dosyası => mods :: Mod dosyası. Aynısı oyuncularda da olmalı.
- Güvenlik panelinin kararları => config :: config/mappet_security.json. Paketle birlikte taşınmaz.
- demirci.js => world/mappet :: world/mappet/scripts klasörü.
- enable-command-block => Sunucu klasörünün kendisi :: server.properties içinde bir satır.
- bayrak.png => world/mappet :: world/mappet/textures klasörü.
- Lisans anahtarı => config :: config/mappet_license.json
- eula.txt => Sunucu klasörünün kendisi :: Forge dosyasının yanında durur.
- ors.ogg => world/mappet :: world/mappet/audio klasörü.
```

## Komut bloğu ve yetkiler
bravo: Kaptan her şeyi yapabilir, geri kalan herkes yalnız oynayabilir. Kurulu bir sunucunun başlangıç hali budur.
bolumler: scripts
ac: sunucu
ortam: {"kontrol": ["sunucu"]}

Yeni açılan sunucuda iki şey seni şaşırtır.

**Komut blokları çalışmaz.** `server.properties` içinde `enable-command-block=false` yazar. Bu dosya yalnız **açılışta** okunur; değiştirince sunucuyu yeniden başlatırsın.

**Kimse yetkili değildir.** `op` komutu oyuncuya op yetkisi verir. `op-permission-level=4` en yüksek seviyedir. `/mp` komutları en az 2 ister, komut blokları da 2 ile çalışır.

Koruma kapalıyken op vermek iki kapıyı birden açar: bütün Minecraft komutları ve Mappet paneli. İkisini ayırmak için önce güvenlik sahibi yazılır:

```text
op Kaptan
mp security owner Kaptan
```

Sahibi yazdıktan sonra oyuna girip **Güvenlik** bölümünden korumayı açar, yardımcılarına tek tek izin verirsin. O paneli öğrendin; burada yalnız sahibi yazacağız.

Tuzak: "çalışsın diye" herkese op vermek.

```kurulum
{"scripts": {}, "guvenlik": {"ben": "Kaptan", "acik": false, "opler": [], "sahip": ""}, "sunucu": {"sunucu": {"dosya": {"forge-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "minecraft_server.1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mappet-1.3.451-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2-2.4.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2-1.3.1.jar": {"boy": 1, "gun": "1 Aralık"}, "eula.txt": {"ic": "# Mojang sözleşmesi: önce oku, sonra kabul et\neula=true", "gun": "dün"}, "server.properties": {"ic": "level-name=world\nonline-mode=true\nenable-command-block=false\nop-permission-level=4\nspawn-protection=16", "gun": "dün"}, "config/mappet_license.json": {"ic": {"license_key": "DERS-ICIN-UYDURMA-ANAHTAR", "server_address": "", "grace_days": 7}, "gun": "dün"}, "world/level.dat": {"boy": 1, "gun": "bugün"}}, "konsol": ["[Mappet-License] license ok", "[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""]}}}
```

```gorev
Komut bloklarını aç (`server.properties` içinde `enable-command-block=true`, sonra yeniden başlat). Yalnız `Kaptan` op ve güvenlik sahibi olsun.
```

```adimlar
1. `server.properties` dosyasını seç, **Düzenle**. `enable-command-block=true` yap, **Dosyayı kaydet**.
2. **Sunucuyu durdur**, sonra **Sunucuyu başlat**.
3. Konsola `op Kaptan` yaz, sonra `mp security owner Kaptan`.
```

```cozum
yap("sunucu:sunucu:yaz:server.properties=level-name=world\nonline-mode=true\nenable-command-block=true\nop-permission-level=4\nspawn-protection=16");
yap("sunucu:sunucu:durdur");
yap("sunucu:sunucu:baslat");
yap("sunucu:sunucu:konsol:op Kaptan");
yap("sunucu:sunucu:konsol:mp security owner Kaptan");
```

```ipucu
Konsolda komutun başına `/` yazmana gerek yok. Kapalı sunucu komut almaz; önce başlat.
```

```denetim
dene("Komut blokları çalışıyor", function (d) { var s = d.k.sunucu.sunucu; d.olsun(/^enable-command-block=true\s*$/m.test(String(d.dosya("sunucu", "server.properties"))), "server.properties içinde enable-command-block=true yazmıyor."); d.olsun(s.acik, "Sunucu kapalı kaldı."); d.olsun(/^enable-command-block=true\s*$/m.test(s.ozellik), "Dosyada true yazıyor ama çalışan sunucu eski ayarla açılmıştı. Durdur ve yeniden başlat."); });
dene("Op yalnız Kaptan", function (d) { var o = d.k.sunucu.sunucu.opler; d.olsun(o.indexOf("Kaptan") >= 0, "Kaptan op değil. Konsola: op Kaptan"); d.olsun(o.length === 1, "Şu oyuncular da op: " + o.filter(function (x) { return x !== "Kaptan"; }).join(", ") + ". Geri almak için: deop <ad>"); });
dene("Güvenlik sahibi yazılı", function (d) { d.olsun(d.k.guvenlik.sahip === "Kaptan", d.k.guvenlik.sahip ? "Güvenlik sahibi " + d.k.guvenlik.sahip + " oldu, Kaptan olmalı." : "Güvenlik sahibi boş. Konsola: mp security owner Kaptan"); });
```

```baska
yap("sunucu:sunucu:konsol:mp security owner Kaptan");
yap("sunucu:sunucu:konsol:op Naz");
yap("sunucu:sunucu:konsol:deop Naz");
yap("sunucu:sunucu:konsol:op Kaptan");
yap("sunucu:sunucu:konsol:stop");
yap("sunucu:sunucu:yaz:server.properties=level-name=world\nonline-mode=true\nenable-command-block=true\nop-permission-level=4\nspawn-protection=0");
yap("sunucu:sunucu:baslat");
```

```yanlis
yap("sunucu:sunucu:yaz:server.properties=level-name=world\nonline-mode=true\nenable-command-block=true\nop-permission-level=4\nspawn-protection=16");
yap("sunucu:sunucu:konsol:op Kaptan");
yap("sunucu:sunucu:konsol:mp security owner Kaptan");
```

```yanlis
yap("sunucu:sunucu:yaz:server.properties=level-name=world\nonline-mode=true\nenable-command-block=true\nop-permission-level=4\nspawn-protection=16");
yap("sunucu:sunucu:durdur");
yap("sunucu:sunucu:baslat");
yap("sunucu:sunucu:konsol:op Kaptan");
yap("sunucu:sunucu:konsol:op Naz");
yap("sunucu:sunucu:konsol:mp security owner Kaptan");
```

```yanlis
yap("sunucu:sunucu:yaz:server.properties=level-name=world\nonline-mode=true\nenable-command-block=true\nop-permission-level=4\nspawn-protection=16");
yap("sunucu:sunucu:durdur");
yap("sunucu:sunucu:baslat");
yap("sunucu:sunucu:konsol:op Kaptan");
```

## Bağlantı denemesi
bravo: Naz sunucuda. Bundan sonra Mappet'i güncellediğin gün, dosyayı aynı anda oyunculara da vereceksin.
bolumler: scripts
ac: sunucu
ortam: {"kontrol": ["sunucu"]}

Modlar **iki tarafta da** olmalı: sunucuda ve her oyuncunun bilgisayarında. Mappet bir adım daha katıdır: iki taraftaki **sürüm de aynı** olmalı. Farklıysa oyuncu içeri alınmaz.

`naz` sekmesi Naz'ın oyun klasörü. Onda OptiFine da var; sorun değil, o yalnız kendi görüntüsünü değiştirir.

Tuzak: yeni `.jar` dosyasını eskisinin yanına koymak. Aynı moddan iki dosya varsa oyun hiç açılmaz. Önce eskisini sil.

Oyuncuya yalnız modları verirsin. Lisans dosyası, güvenlik dosyası ve dünya klasörü sunucuda kalır.

```kurulum
{"scripts": {}, "sunucu": {"sunucu": {"dosya": {"forge-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "minecraft_server.1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mappet-1.3.451-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2-2.4.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2-1.3.1.jar": {"boy": 1, "gun": "1 Aralık"}, "eula.txt": {"ic": "# Mojang sözleşmesi: önce oku, sonra kabul et\neula=true", "gun": "dün"}, "server.properties": {"ic": "level-name=world\nonline-mode=true\nenable-command-block=false\nop-permission-level=4\nspawn-protection=16", "gun": "dün"}, "config/mappet_license.json": {"ic": {"license_key": "DERS-ICIN-UYDURMA-ANAHTAR", "server_address": "", "grace_days": 7}, "gun": "dün"}, "world/level.dat": {"boy": 1, "gun": "bugün"}}, "konsol": ["[Mappet-License] license ok", "[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\""], "yedeksiz": true}, "naz": {"tur": "istemci", "oyuncu": "Naz", "dosya": {"mods/mappet-1.3.402-1.12.2.jar": {"boy": 1, "gun": "Ekim"}, "mods/mclib-1.12.2-2.4.2.jar": {"boy": 1, "gun": "Ekim"}, "mods/OptiFine-1.12.2-HD.jar": {"boy": 1, "gun": "Ekim"}, "options.txt": {"ic": "fov=70\nrenderDistance=10", "gun": "dün"}}}}}
```

```gorev
Naz'ın oyun klasörünü düzelt ve sunucuya bağlan.
```

```adimlar
1. `naz` sekmesinde **Sunucuya bağlan**. Oyunun günlüğündeki satırı oku.
2. Eksik modu `sunucu` sekmesindeki `mods` klasöründen kopyala, `naz` sekmesindeki `mods` klasörüne yapıştır.
3. Yeniden bağlan, yeni satırı oku. Mappet sürümü farklıysa eskisini **Sil**, sunucudakini kopyala.
4. **Bağlandın.** yazana kadar sürdür.
```

```cozum
yap("sunucu:naz:baslat");
yap("sunucu:sunucu:kopyala:mods/metamorph-1.12.2-1.3.1.jar>naz!mods/metamorph-1.12.2-1.3.1.jar");
yap("sunucu:naz:baslat");
yap("sunucu:naz:sil:mods/mappet-1.3.402-1.12.2.jar");
yap("sunucu:sunucu:kopyala:mods/mappet-1.3.451-1.12.2.jar>naz!mods/mappet-1.3.451-1.12.2.jar");
yap("sunucu:naz:baslat");
```

```ipucu
Sürüm, dosya adındaki ilk sayıdır: `mappet-1.3.451-1.12.2.jar` için 1.3.451.
```

```denetim
dene("Naz bağlandı", function (d) { var s = d.k.sunucu.naz, l = s.konsol[s.konsol.length - 1]; d.olsun(s.acik, l ? "Naz daha giremedi. Günlükteki son satır: " + l : "Bağlanmayı daha denemedin. naz sekmesinde Sunucuya bağlan."); });
dene("Sunucunun sırları sunucuda", function (d) { var f = Object.keys(d.k.sunucu.naz.dosya).filter(function (y) { return /license|security|states/.test(y); }); d.olsun(!f.length, "Naz'ın klasöründe sunucuya ait dosya var: " + f.join(", ") + "."); d.olsun(d.k.sunucu.naz.konsol.length, "Daha hiçbir şey denemedin."); });
```

```baska
yap("sunucu:naz:sil:mods");
yap("sunucu:sunucu:kopyala:mods/mappet-1.3.451-1.12.2.jar>naz!mods/mappet-1.3.451-1.12.2.jar");
yap("sunucu:sunucu:kopyala:mods/mclib-1.12.2-2.4.2.jar>naz!mods/mclib-1.12.2-2.4.2.jar");
yap("sunucu:sunucu:kopyala:mods/metamorph-1.12.2-1.3.1.jar>naz!mods/metamorph-1.12.2-1.3.1.jar");
yap("sunucu:naz:baslat");
```

```yanlis
yap("sunucu:naz:baslat");
```

```yanlis
yap("sunucu:sunucu:kopyala:mods/metamorph-1.12.2-1.3.1.jar>naz!mods/metamorph-1.12.2-1.3.1.jar");
yap("sunucu:naz:baslat");
```

```yanlis
yap("sunucu:sunucu:kopyala:mods/metamorph-1.12.2-1.3.1.jar>naz!mods/metamorph-1.12.2-1.3.1.jar");
yap("sunucu:sunucu:kopyala:mods/mappet-1.3.451-1.12.2.jar>naz!mods/mappet-1.3.451-1.12.2.jar");
yap("sunucu:naz:baslat");
```

```yanlis
yap("sunucu:sunucu:kopyala:mods/metamorph-1.12.2-1.3.1.jar>naz!mods/metamorph-1.12.2-1.3.1.jar");
yap("sunucu:naz:sil:mods/mappet-1.3.402-1.12.2.jar");
yap("sunucu:sunucu:kopyala:mods/mappet-1.3.451-1.12.2.jar>naz!mods/mappet-1.3.451-1.12.2.jar");
yap("sunucu:sunucu:kopyala:config/mappet_license.json>naz!config/mappet_license.json");
yap("sunucu:naz:baslat");
```

## Bende çalışıyordu

Script tek oyunculu dünyanda kusursuzdu. Sunucuya koydun, günlükte hata var ya da hiçbir şey olmuyor. Kod aynı, dosya aynı.

Tek oyunculuda çalışan script sunucuda neden durabilir?

```secenek
- [x] İstemciye ait sınıflar sunucuda yoktur; ayrıca yetkiler farklıdır. :: Tek oyunculuda oyun ve sunucu aynı bilgisayardadır, sen de hile açıkken yetkilisin. Sunucuda ekran, tuş ve görüntü sınıfları bulunmaz; oyuncu da op değildir.
- [ ] Sunucu daha yavaş olduğu için bazı satırları atlar. :: Yavaş sunucu geç çalışır ama satır atlamaz.
- [ ] Scriptin sunucu için yeniden yazılması gerekir, Java kullanmak şarttır. :: Aynı JavaScript dosyası iki tarafta da çalışır. Fark ortamdadır: sınıflar, yetkiler, eksik state ve dosyalar.
```

## Görev: yetkisiz oyuncu da alsın
bravo: Sen de Naz da ekmeğinizi aldınız. Denemeyi yetkisiz hesapla yaptığın için bunu sen gördün, oyuncun değil.
ortam: {"op": true}

Önce **Çalıştır**'a bas: bu dünyada sen opsun, üç ekmek gelir. Naz'da ise yalnız mesaj geldi, ekmek gelmedi.

`p.executeCommand` komutu **oyuncunun kendisi yazmış gibi** çalıştırır. Sen `/give` yazabilirsin, Naz yazamaz. Kod hata vermez, yalnız iş olmaz.

Tuzak: bunu yalnız op hesabınla denersen hiç görmezsin. Hatayı ilk gören kişi oyuncun olur.

Çözüm yolu hep aynı soruyla başlar: bu işi komutsuz yapabilir miyim? Eşya için `p.giveItem(mappet.createItem("minecraft:bread", 3))` kimsenin yetkisine bakmaz.

```gorev
Yolluk scripti yetkisiz oyuncuya da 3 ekmek versin. Mesaj kalsın.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.executeCommand("/give @p minecraft:bread 3");
    p.send("§aYolluğun hazır.");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.giveItem(mappet.createItem("minecraft:bread", 3));
    p.send("§aYolluğun hazır.");
}
```

```ipucu
`mappet.createItem("minecraft:bread", 3)` eşyayı hazırlar, `p.giveItem(...)` oyuncuya verir.
```

```denetim
dene("Yetkili sen alıyorsun", function (d) { d.calistir(); d.olsun(d.esya("bread") === 3, "Sana " + d.esya("bread") + " ekmek geldi, 3 olmalı." + (d.esya("bread") ? " Ekmek geliyor ama sayısı yanlış: createItem içinde addan sonra 3 yaz." : "")); });
dene("Yetkisiz Naz alıyor", function (d) { d.calistir(); d.olsun(d.esya("bread") === 3, "Naz'a " + d.esya("bread") + " ekmek geldi, 3 olmalı." + (d.esya("bread") ? " Ekmek geliyor ama sayısı yanlış: createItem içinde addan sonra 3 yaz." : " Naz op değil: onun adına yazılan /give komutu reddedilir.")); }, { ad: "Naz", op: false });
dene("Yetki dağıtılmıyor", function (d, kod) { d.calistir(); var k = d.komut().filter(function (y) { return /^\/?\s*(op|deop)\b/.test(y); }); d.olsun(!k.length, "Script oyuncuya op vermeye çalışıyor: " + k[0] + ". Bir an bile olsa oyuncu her komutu yazabilir."); }, { ad: "Naz", op: false });
dene("Mesaj duruyor", function (d) { d.calistir(); d.olsun(d.gordu("Yolluğun hazır"), "Sohbette 'Yolluğun hazır.' yazısı yok."); }, { ad: "Naz", op: false });
```

```baska
function main(c)
{
    var p = c.getSubject();

    c.executeCommand("/give " + p.getName() + " minecraft:bread 3");
    p.send("§aYolluğun hazır.");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    p.executeCommand("/give " + p.getName() + " minecraft:bread 3");
    p.send("§aYolluğun hazır.");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    c.executeCommand("/op " + p.getName());
    p.executeCommand("/give @p minecraft:bread 3");
    c.executeCommand("/deop " + p.getName());
    p.send("§aYolluğun hazır.");
}
```

## Zor hali: on maddelik deneme
bravo: On maddenin onu da geçti. Yedinciyi yalnız yetkisiz hesap gösterebilirdi; op hesabın onu hep gizledi.
bolumler: scripts
ac: sunucu
ortam: {"kontrol": ["sunucu"]}

Naz op değil. Eline on maddelik bir liste verdin, sırayla denedi. Geri gelen kâğıt bu:

| | Deneme | Sonuç |
|---|---|---|
| 1 | Sunucuya giriş | geçti |
| 2 | `=` tuşu paneli açmıyor | geçti, açmamalı |
| 3 | `/mp` yazınca reddediliyor | geçti, reddedilmeli |
| 4 | Görev, J defterinde görünüyor | geçti |
| 5 | Demirciyle konuşma | **kaldı**: "Ocak daha yanmıyor" |
| 6 | Örs sesi | **kaldı**: ses yok |
| 7 | Meydandaki kol | **kaldı**: Naz basamıyor, Kaptan basabiliyor |
| 8 | Kapıdaki komut bloğu | **kaldı**: kimsede çalışmıyor |
| 9 | Sandık arayüzü | geçti |
| 10 | Ölüp doğunca eşya ve puan | geçti |

Yedinci madde yeni: `spawn-protection=16`, doğma noktasının 16 blok çevresinde op olmayanların bloklara dokunmasını engeller. Meydanın oradaysa kolun, sandığın, butonun çalışmaz. `0` yazınca bu koruma kapanır; meydanı bölge ve scriptlerle kendin korursun.

Tuzak: Naz'a op verip "düzeldi" demek. Sorun kalır, yalnız görünmez olur.

```kurulum
{"scripts": {"demirci": "function main(c)\n{\n    var p = c.getSubject(),\n        dunya = c.getServer().getStates();\n\n    if (dunya.getNumber(\"demirci_acik\") !== 1)\n    {\n        p.send(\"§7Demirci: Ocak daha yanmıyor, sonra gel.\");\n        return;\n    }\n\n    var yer = p.getPosition();\n    p.playSound(\"mp.sounds:ors\", yer.x, yer.y, yer.z);\n    p.send(\"§eDemirci: Bana 5 demir getir.\");\n}\n"}, "guvenlik": {"ben": "Kaptan", "acik": true, "opler": ["Kaptan"], "sahip": "Kaptan"}, "sunucu": {"sunucu": {"dosya": {"forge-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "minecraft_server.1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mappet-1.3.451-1.12.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/mclib-1.12.2-2.4.2.jar": {"boy": 1, "gun": "1 Aralık"}, "mods/metamorph-1.12.2-1.3.1.jar": {"boy": 1, "gun": "1 Aralık"}, "eula.txt": {"ic": "# Mojang sözleşmesi: önce oku, sonra kabul et\neula=true", "gun": "dün"}, "server.properties": {"ic": "level-name=world\nonline-mode=true\nenable-command-block=false\nop-permission-level=4\nspawn-protection=16", "gun": "dün"}, "config/mappet_license.json": {"ic": {"license_key": "DERS-ICIN-UYDURMA-ANAHTAR", "server_address": "", "grace_days": 7}, "gun": "dün"}, "world/level.dat": {"boy": 1, "gun": "bugün"}, "world/mappet/audio": {"klasor": true}, "world/mappet/states.json": {"ic": {"acilis_sayisi": 3}, "gun": "bugün"}}, "konsol": ["[Mappet-License] license ok", "[Server thread/INFO]: Done (4.812s)! For help, type \"help\" or \"?\"", "[Server thread/INFO]: Naz joined the game"], "yedeksiz": true}, "tek-oyunculu": {"tur": "klasor", "dosya": {"world/mappet/audio/ors.ogg": {"boy": 1, "gun": "dün"}, "world/mappet/scripts/demirci.js": {"ic": "function main(c)\n{\n    var p = c.getSubject(),\n        dunya = c.getServer().getStates();\n\n    if (dunya.getNumber(\"demirci_acik\") !== 1)\n    {\n        p.send(\"§7Demirci: Ocak daha yanmıyor, sonra gel.\");\n        return;\n    }\n\n    var yer = p.getPosition();\n    p.playSound(\"mp.sounds:ors\", yer.x, yer.y, yer.z);\n    p.send(\"§eDemirci: Bana 5 demir getir.\");\n}\n", "gun": "dün"}, "world/mappet/states.json": {"ic": {"demirci_acik": 1, "demirci_puan": 84}, "gun": "dün"}}}}}
```

```gorev
Dört sorunu gider. `tek-oyunculu` klasörü, demirciyi yaptığın eski dünyandır.

- 5: Demirci "Ocak daha yanmıyor" diyor. Scripti `demirci_acik` satırını sunucunun defterinde arıyor; yalnız o satırı yaz (`mp state set ~ ...`).
- 6: Örs sesi yok. `ors.ogg` eski dünyanın `world/mappet/audio` klasöründe kalmış.
- 7: Naz kola basamıyor. `server.properties` içinde `spawn-protection=0` olsun.
- 8: Komut bloğu çalışmıyor. `enable-command-block=true` olsun.

Sunucu sonunda açık kalsın.
```

```adimlar
1. 6. madde: `tek-oyunculu` klasöründe `world/mappet/audio/ors.ogg` dosyasını kopyala, sunucuda aynı klasöre yapıştır.
2. 7. ve 8. madde: `server.properties` içinde `spawn-protection=0` ve `enable-command-block=true` yap.
3. 5. madde: konsola `mp state set ~ demirci_acik 1` yaz.
4. Ayar dosyası açılışta okunur: sunucuyu durdur ve yeniden başlat.
```

```cozum
yap("sunucu:tek-oyunculu:kopyala:world/mappet/audio/ors.ogg>sunucu!world/mappet/audio/ors.ogg");
yap("sunucu:sunucu:yaz:server.properties=level-name=world\nonline-mode=true\nenable-command-block=true\nop-permission-level=4\nspawn-protection=0");
yap("sunucu:sunucu:konsol:mp state set ~ demirci_acik 1");
yap("sunucu:sunucu:durdur");
yap("sunucu:sunucu:baslat");
```

```ipucu
Önce belirtiyi oku. **Kimsede** çalışmıyorsa ayar ya da eksik dosyadır, **yalnız op olmayanda** çalışmıyorsa yetki ya da korumadır.
```

```ipucu
State satırını sunucu açıkken konsoldan yaz. Kapanırken dosyaya kaydedilir, açılınca geri gelir.
```

```denetim
function s(d) { var x = d.k.sunucu.sunucu; d.olsun(x.acik, "Sunucu kapalı kaldı."); return x; }
function oz(d, ad, v, m) { var x = s(d), r = new RegExp("^" + ad + "=" + v + "\\s*$", "m"); d.olsun(r.test(String(d.dosya("sunucu", "server.properties"))), m); d.olsun(r.test(x.ozellik), "Dosyada " + ad + "=" + v + " yazıyor ama sunucu eski ayarla çalışıyor. Yeniden başlat."); }
dene("5 ve 6: demirci konuşuyor, örs çalıyor", function (d) { var x = s(d); d.olsun(x.bellek.demirci_acik === 1, "Sunucunun defterinde demirci_acik = 1 yok."); d.olsun(x.bellek.demirci_puan === undefined, "Tek oyunculu dünyanın bütün defteri gelmiş: demirci_puan = " + x.bellek.demirci_puan + ". Yalnız gereken satırı yaz."); d.olsun(x.dosya["world/mappet/audio/ors.ogg"], "world/mappet/audio içinde ors.ogg yok."); });
dene("7: Naz kola basabiliyor", function (d) { d.olsun(s(d).opler.indexOf("Naz") < 0, "Naz artık op. Sorun çözülmedi, gizlendi: öteki oyuncular hâlâ basamıyor."); oz(d, "spawn-protection", "0", "spawn-protection hâlâ 0 değil: doğma noktasının çevresinde op olmayan kimse bloğa basamaz."); });
dene("8: komut bloğu çalışıyor", function (d) { oz(d, "enable-command-block", "true", "server.properties içinde enable-command-block=true yazmıyor."); });
```

```baska
yap("sunucu:sunucu:durdur");
yap("sunucu:sunucu:yaz:server.properties=level-name=world\nonline-mode=true\nenable-command-block=true\nop-permission-level=4\nspawn-protection=0");
yap("sunucu:tek-oyunculu:kopyala:world/mappet/audio/ors.ogg>sunucu!world/mappet/audio/ors.ogg");
yap("sunucu:sunucu:yaz:world/mappet/states.json={ \"acilis_sayisi\": 3, \"demirci_acik\": 1 }");
yap("sunucu:sunucu:baslat");
```

```yanlis
yap("sunucu:tek-oyunculu:kopyala:world/mappet/audio/ors.ogg>sunucu!world/mappet/audio/ors.ogg");
yap("sunucu:sunucu:konsol:mp state set ~ demirci_acik 1");
yap("sunucu:sunucu:konsol:op Naz");
yap("sunucu:sunucu:yaz:server.properties=level-name=world\nonline-mode=true\nenable-command-block=true\nop-permission-level=4\nspawn-protection=16");
yap("sunucu:sunucu:durdur");
yap("sunucu:sunucu:baslat");
```

```yanlis
yap("sunucu:sunucu:yaz:server.properties=level-name=world\nonline-mode=true\nenable-command-block=true\nop-permission-level=4\nspawn-protection=0");
yap("sunucu:sunucu:durdur");
yap("sunucu:tek-oyunculu:kopyala:world/mappet/states.json>sunucu!world/mappet/states.json");
yap("sunucu:tek-oyunculu:kopyala:world/mappet/audio/ors.ogg>sunucu!world/mappet/audio/ors.ogg");
yap("sunucu:sunucu:baslat");
```

```yanlis
yap("sunucu:tek-oyunculu:kopyala:world/mappet/audio/ors.ogg>sunucu!world/mappet/audio/ors.ogg");
yap("sunucu:sunucu:yaz:server.properties=level-name=world\nonline-mode=true\nenable-command-block=true\nop-permission-level=4\nspawn-protection=0");
yap("sunucu:sunucu:konsol:mp state set ~ demirci_acik 1");
```

## Kendi oyununda yap

Bir arkadaşa ihtiyacın yok: kendi bilgisayarında, ayrı bir klasörde bir deneme sunucusu aç. İnternete açman gerekmez; oyunun çok oyunculu ekranında sunucu adresi olarak `localhost` yaz.

```liste
- Forge 1.12.2 sunucusunu boş bir klasöre kur, `Done` satırını gör :: Önce modsuz aç. Forge'un kendisi çalışıyor mu bilmiş olursun.
- Mappet, McLib ve Metamorph dosyalarını koy, lisans satırını oku :: Anahtarın yoksa sunucu burada durur; dosyanın yerini ve satırı görmen yeter. Kalan maddeleri hileleri kapalı bir tek oyunculu dünyada deneyebilirsin; orada sen de yetkisizsin.
- Paketini içe al, sesleri ve dokuları ayrıca kopyala :: Ses: world/mappet/audio, doku: world/mappet/textures
- Kendini op yap ve güvenlik sahibi yaz :: Konsol: op adın, sonra mp security owner adın
- `deop` ile kendini yetkisiz yap ve on maddelik listeyi dene :: Giriş, panel, /mp, görev, konuşma, ses, kol ve kapı, komut bloğu, arayüz, ölüp doğma.
- Her kalan maddenin yanına nedenini yaz: yetki, ayar, eksik dosya, eksik state :: Bu liste ileride her yayından önce işine yarar.
```

## Son
Sunucuyu boş klasörden açtın. Artık bildiklerin:

- Mappet için Forge 1.12.2, McLib ve Metamorph gerekir; oyuncudaki Mappet sürümü sunucudakiyle aynı olmalıdır.
- Açılışta ilk hatayı giderir, yeniden başlatırsın.
- `server.properties` ve lisans dosyası yalnız açılışta okunur.
- Op hesabın sorunları gizler. Son denemeyi hep yetkisiz oyuncu yapar.

Sunucu açık, oyuncular içeride. Bundan sonra her değişiklik onların önünde olacak. Sıradaki ders **Yayınla ve bak**: değişikliği kimseyi bozmadan yayınlamayı, sorun çıkınca bir düğmeyle geri çekmeyi göreceksin.
