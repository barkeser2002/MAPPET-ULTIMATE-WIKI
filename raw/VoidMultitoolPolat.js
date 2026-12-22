// =====================================================
//  MODEL BLOK TAKİBİ - Mappet Script (v4)
//  Giriş fonksiyonu: main
//
//  * Scripti çalıştıran kişi otomatik GM3 (spectator) olur ve MORPH olur (pearlstudios:fallen)
//  * Bulunduğu yere artık KUM yerine blockbuster:model bloğu (fallen morph'lu) konur
//  * Blok kırılırsa (mesaj yok) script sessizce bekler
//  * Kum, kırıldıktan sonra tekrar konulunca - AYNI YERE ya da BAŞKA
//    BİR YERE - scripti çalıştıran kişi o bloğun koordinatına,
//    script başındaki bakış yönüyle otomatik IŞINLANIR
//  * Blok yere konunca blok (NBT) SİLİNİR; kişi eski oyun moduna döner, morph'u kalır
//  * Kişi yanarsa (çakmak vb.) ESKİ MORPH'una geri döner
//  * Blok yere konup ışınlanma olunca takip OTOMATİK kapanır (scripti tekrar çalıştırarak kapatılamaz)
//  * Başlangıçta oyuncu bloğun ÜSTÜNE alınır, böylece kamera blok içinde kalıp ekran siyah olmaz
//
//  Ek bir kurulum GEREKMEZ: başka yere konan kum, diğer oyuncuların
//  baktığı bölgedeki blok değişimlerini izleyerek algılanır.
//
//  İSTEĞE BAĞLI (daha kesin algılama): Mappet editöründe global tetikleyici
//  "On Block Placed" -> bu script, fonksiyon adı "kumKonuldu".
//
//  Sorun giderme: DEBUG = true yaparsan script neyi algıladığını sana yazar.
//
//  NOT: Kumun altı boşsa kum düşer. Düşen kum da dünyada yeni konumda
//  durur ama algılanması garanti değildir; kumu zemine/blok üstüne koyun.
// =====================================================

var BLOK_ID = "blockbuster:model";   // Takip edilecek blok (artik kum degil, Blockbuster model blogu)
var BLOK_META = -1;                  // -1 = meta fark etmez

// Blogun icindeki morph (oyuncunun morph'u asagida ayri: OYUNCU_MORPH_NBT)
var MORPH_NBT = '{EntityData:{ForgeCaps:{"wizardryutils:summonedcreaturedata":{followOwner:0b},"mahoutsukai:mahou":{MAHOUTSUKAI_PLAYER_PREV_YAW:0.0f,MAHOUTSUKAI_SHOW_MAHOU:1b,MAHOUTSUKAI_MANA_FULL:1b,MAHOUTSUKAI_MANA_UP_COUNTER:100,MAHOUTSUKAI_PLAYER_POSSESSING:0b,MAHOUTSUKAI_AUTHORITY_HIT:0b,MAHOUTSUKAI_LAST_RECIPE_CLOTH:0b,MAHOUTSUKAI_PLAYER_HAS_MAGIC:0b,MAHOUTSUKAI_PLAYER_CHARGE_RATE:0.1d,MAHOUTSUKAI_PLAYER_DAMAGE_EXCHANGE_USES:0,MAHOUTSUKAI_PLAYER_PREV_PITCH:0.0f,MAHOUTSUKAI_KODOKU_VALUE:0,MAHOUTSUKAI_PLAYER_MAX_MANA:100,MAHOUTSUKAI_PLAYER_STORED_MANA:100,MAHOUTSUKAI_PLAYER_OLD_DIMENSION:0,MAHOUTSUKAI_PLAYER_PROTECTIVE_DISPLACEMENT_USES:0,MAHOUTSUKAI_CANCEL_TIME:-1L,MAHOUTSUKAI_PLAYER_DEATH_COLLECTION_USES_LEFT:0.0f},"techguns:deathtype":{},"llibrary:extendedentitydatacapability":{"mm:living":{frozenYaw:0.0f,freezeProgress:0.0f,frozenPitch:0.0f,prevHasAI:0b,frozenYawHead:0.0f,frozenEntityID:-1,frozenLimbSwingAmount:0.0f,frozenRenderYawOffset:0.0f,frozenSwingProgress:0.0f}},"ancientspellcraft:deathmarkcapability":{}},PersistenceRequired:0b,AbsorptionAmount:0.0f,UpdateBlocked:0b,SurgeAABB:[-0.30000001192092896d,0.0d,-0.30000001192092896d,0.30000001192092896d,1.7999999523162842d,0.30000001192092896d]},Scale:1.0f,Name:"pearlstudios:fallen",ForcedSettings:0b}';
var BLOK_TILE_NBT = "{Morph:" + MORPH_NBT + "}";

// Scripti calistiran OYUNCUNUN donusecegi morph (HP 300, ucma, gece gorusu ayarli)
var OYUNCU_MORPH_NBT = '{EntityData:{ForgeCaps:{"wizardryutils:summonedcreaturedata":{followOwner:0b},"mahoutsukai:mahou":{MAHOUTSUKAI_PLAYER_PREV_YAW:0.0f,MAHOUTSUKAI_SHOW_MAHOU:1b,MAHOUTSUKAI_MANA_FULL:1b,MAHOUTSUKAI_MANA_UP_COUNTER:100,MAHOUTSUKAI_PLAYER_POSSESSING:0b,MAHOUTSUKAI_AUTHORITY_HIT:0b,MAHOUTSUKAI_LAST_RECIPE_CLOTH:0b,MAHOUTSUKAI_PLAYER_HAS_MAGIC:0b,MAHOUTSUKAI_PLAYER_CHARGE_RATE:0.1d,MAHOUTSUKAI_PLAYER_DAMAGE_EXCHANGE_USES:0,MAHOUTSUKAI_PLAYER_PREV_PITCH:0.0f,MAHOUTSUKAI_KODOKU_VALUE:0,MAHOUTSUKAI_PLAYER_MAX_MANA:100,MAHOUTSUKAI_PLAYER_STORED_MANA:100,MAHOUTSUKAI_PLAYER_OLD_DIMENSION:0,MAHOUTSUKAI_PLAYER_PROTECTIVE_DISPLACEMENT_USES:0,MAHOUTSUKAI_CANCEL_TIME:-1L,MAHOUTSUKAI_PLAYER_DEATH_COLLECTION_USES_LEFT:0.0f},"techguns:deathtype":{},"llibrary:extendedentitydatacapability":{"mm:living":{frozenYaw:0.0f,freezeProgress:0.0f,frozenPitch:0.0f,prevHasAI:0b,frozenYawHead:0.0f,frozenEntityID:-1,frozenLimbSwingAmount:0.0f,frozenRenderYawOffset:0.0f,frozenSwingProgress:0.0f}},"ancientspellcraft:deathmarkcapability":{}},PersistenceRequired:0b,AbsorptionAmount:0.0f,UpdateBlocked:0b,SurgeAABB:[-0.30000001192092896d,0.0d,-0.30000001192092896d,0.30000001192092896d,1.7999999523162842d,0.30000001192092896d]},Scale:1.0f,Settings:{Hands:1b,Speed:0.120000005f,Action:"null",ShadowOption:0,Abilities:["fly","night_vision"],Updates:1b,HP:300,Attack:"null",Hostile:1b},Name:"pearlstudios:fallen",ForcedSettings:1b}';
var TICK_ARALIK = 2;              // Kontrol hızı (tick). 20 tick = 1 sn
var DEBUG = false;                // true yaparsan neyin algılandığını sana yazar (sorun giderme için)
var TARAMA_MENZIL = 8;            // Diğer oyuncuların baktığı yer en fazla kaç blok uzakta taransın

// Oyuncu state anahtarları
var K_AKTIF = "kum_aktif";        // takip açık mı (1/0)
var K_LOOP = "kum_loop";          // döngü kimliği
var K_KIRIK = "kum_kirik";        // takip edilen kum kırıldı mı (1/0)
var K_X = "kum_x";                // takip edilen kumun koordinatları
var K_Y = "kum_y";
var K_Z = "kum_z";
var K_PITCH = "kum_pitch";        // script başındaki bakış yönü
var K_YAW = "kum_yaw";
var K_YAWHEAD = "kum_yawhead";
var K_ESKI_GM = "kum_eski_gm";    // scripti acmadan onceki oyun modu
var K_YANMA = "kum_yanma";        // yanma beklemesi aktif mi (1/0)
var K_YLOOP = "kum_yloop";        // yanma dongusu kimligi
var MORPH_YOK = "__yok__";
var BASLANGIC_BLOK = true;        // true: script blok koyar, sen kirip tekrar koyunca (ILK koyusunda) gm0 + tp. false: script blok koymaz, ilk konulan blok tetikler
var BASLANGIC_GM3 = true;         // true: script baslayinca GM3 (spectator, blok kiramazsin). false: modun degismez, blogu kirip elne alabilirsin
var YERE_KOYUNCA_GM = 0;          // blok konunca gecilecek oyun modu (0 = survival)
var YANMA_TICK = 2;               // yanma kontrol hizi (tick)

// Bir bloğun kendisi + 6 komşusu (yeni konan blok, bakılan bloğun komşusundadır)
var KOMSULAR = [[0, 0, 0], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];

// ---------------------------------------------------
//  YARDIMCI FONKSİYONLAR
// ---------------------------------------------------

function hataYaz(yer, err)
{
    mappet.getLogger().error("kum_takip " + yer + ": " + err);
}

function debug(player, mesaj)
{
    if (DEBUG)
    {
        player.send("§8[kum-debug] " + mesaj);
    }
}

function blokKoy(world, id, meta, x, y, z)
{
    try
    {
        var durum = mappet.createBlockState(id, meta < 0 ? 0 : meta);

        world.setBlock(durum, x, y, z);

        // Blogun icindeki morph (tile entity verisi)
        try { world.setTileEntity(x, y, z, durum, mappet.createCompound(BLOK_TILE_NBT)); }
        catch (err2) { hataYaz("blokKoy (setTileEntity)", err2); }

        return true;
    }
    catch (err)
    {
        hataYaz("blokKoy", err);

        return false;
    }
}

// Verilen konumda takip edilen blok var mı?
function blokVarMi(world, x, y, z)
{
    try
    {
        var b = world.getBlock(x, y, z);

        return String(b.getBlockId()) === BLOK_ID && (BLOK_META < 0 || b.getMeta() === BLOK_META);
    }
    catch (err)
    {
        return false;
    }
}

// Hasar korumasi: dusme/bogulma vb. hasari engeller (direnc 255 = tam bagisiklik) + dusme mesafesi sifirlanir
function koru(c, player, sn)
{
    try { player.setFallDistance(0); } catch (err) {}

    try { c.executeCommand("/effect " + player.getName() + " minecraft:resistance " + sn + " 255 true"); }
    catch (err2) { hataYaz("koru", err2); }
}

function gm3(c, player)
{
    try
    {
        player.setGameMode(3);
    }
    catch (err)
    {
        hataYaz("gm3 (setGameMode)", err);

        try { c.executeCommand("/gamemode 3 " + player.getName()); } catch (err2) { hataYaz("gm3 (komut)", err2); }
    }
}

// Oyuncuyu konuma + bakış yönüne ışınlar.
// /tp komutu birincil: istemciye gerçek ışınlanma paketi gönderir (spectator'da da çalışır).
// Komut başarısız olursa setPosition/setRotations denenir.
function isinlan(c, player, x, y, z, pitch, yaw, yawHead)
{
    var basarili = false;

    try
    {
        var r = c.executeCommand("/tp " + player.getName() + " " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2) + " " + yaw.toFixed(1) + " " + pitch.toFixed(1));

        basarili = r > 0;
        debug(player, "/tp sonucu: " + r);
    }
    catch (err)
    {
        hataYaz("isinlan (/tp)", err);
    }

    if (!basarili)
    {
        try
        {
            player.setPosition(x, y, z);
            player.setRotations(pitch, yaw, yawHead);
            debug(player, "/tp olmadı, setPosition kullanıldı");
        }
        catch (err)
        {
            hataYaz("isinlan (setPosition/setRotations)", err);
        }
    }
}

function morphMetni(p)
{
    try
    {
        var m = p.getMorph();

        return m ? String(mappet.toNBT(m).stringify()) : MORPH_YOK;
    }
    catch (err)
    {
        return MORPH_YOK;
    }
}

function eskiMorphaDon(player)
{
    try
    {
        var metin = String(player.getStates().getString("kum_eski_morph"));

        if (metin === MORPH_YOK || metin === "" || metin === "null") player.setMorph(null);
        else player.setMorph(mappet.createMorph(metin));
    }
    catch (err)
    {
        hataYaz("eskiMorphaDon", err);
    }
}

// Yanma beklemesi: oyuncu yanarsa eski morph'una doner
function yanmaBekle(c, ad, kimlik)
{
    var player = c.getServer().getPlayer(ad);

    if (!player) return;

    var st = player.getStates();

    if (st.getNumber(K_YANMA) !== 1 || st.getNumber(K_YLOOP) !== kimlik) return;

    try
    {
        if (player.isBurning())
        {
            eskiMorphaDon(player);
            st.setNumber(K_YANMA, 0);

            // Eski morph'a donunce ucma kapanir (eski modu yaratici ise kalir)
            try
            {
                var egm = st.getNumber(K_ESKI_GM);

                if (egm !== 1 && egm !== 3) player.setFlyingEnabled(false);
            }
            catch (e8) { hataYaz("ucma kapat", e8); }

            // Yanarsa tum efektler temizlenir (paralysis dahil)
            try { c.executeCommand("/effect " + player.getName() + " clear"); }
            catch (e9) { hataYaz("effect clear", e9); }

            return;
        }
    }
    catch (err)
    {
        hataYaz("yanmaBekle", err);
    }

    c.scheduleScript(YANMA_TICK, function (c2)
    {
        yanmaBekle(c2, ad, kimlik);
    });
}

// Takibi yeni kumun koordinatına taşır ve oyuncuyu oraya, kayıtlı bakış yönüyle ışınlar.
function yeniKonumaIsinla(c, player, x, y, z)
{
    var st = player.getStates();

    st.setNumber(K_X, x);
    st.setNumber(K_Y, y);
    st.setNumber(K_Z, z);
    st.setNumber(K_KIRIK, 0);

    isinlan(c, player, x + 0.5, y + 1, z + 0.5, st.getNumber(K_PITCH), st.getNumber(K_YAW), st.getNumber(K_YAWHEAD));

    // Blok yere konup isinlanma olunca takip OTOMATIK kapanir
    st.setNumber(K_AKTIF, 0);
    st.add(K_LOOP, 1);

    // Konulan model blogu (NBT) SIL
    try { player.getWorld().setBlock(mappet.createBlockState("minecraft:air", 0), x, y, z); }
    catch (err) { hataYaz("blok silme", err); }

    // GM0'a gec (spectator'da yanilamayacagi icin) - hasar almamak icin once koruma
    koru(c, player, 10);

    try { player.setGameMode(YERE_KOYUNCA_GM); }
    catch (err2) { hataYaz("eski gm", err2); }

    // Morph'tayken UCMA: GM3'ten cikinca void'e dusmeyelim (cift ziplama ile ucarsin)
    try { player.setFlyingEnabled(true); }
    catch (errF) { hataYaz("ucma ac", errF); }

    // Yere konunca direnc efektini sil
    try { c.executeCommand("/effect " + player.getName() + " minecraft:resistance 0"); }
    catch (err3) { hataYaz("direnc silme", err3); }

    // Yanarsa eski morph'a donmek icin bekle
    st.setNumber(K_YANMA, 1);
    st.add(K_YLOOP, 1);

    var yk = st.getNumber(K_YLOOP);
    var yad = String(player.getName());

    c.scheduleScript(YANMA_TICK, function (c2)
    {
        yanmaBekle(c2, yad, yk);
    });
}

// ---------------------------------------------------
//  AÇ / KAPAT
// ---------------------------------------------------
function main(c)
{
    var player = c.getSubject();

    if (!player || !player.isPlayer())
    {
        return;
    }

    var states = player.getStates();

    // Zaten açıksa scripti tekrar çalıştırmak KAPATMAZ (sadece blok yere konunca kapanır)
    if (states.getNumber(K_AKTIF) === 1)
    {
        return;
    }

    var world = player.getWorld();
    var pos = player.getPosition();

    // Bakış yönünü kaydet (GM3'e geçmeden önce)
    var pitch = player.getPitch();
    var yaw = player.getYaw();
    var yawHead = player.getYawHead();

    var bx = Math.floor(pos.x);
    var bz = Math.floor(pos.z);
    var by = Math.floor(pos.y + 0.01);

    // Kum havada düşmesin diye altı boşsa yere kadar in (en fazla 40 blok)
    var indi = 0;

    while (by > 1 && indi < 40 && world.getBlock(bx, by - 1, bz).isAir())
    {
        by--;
        indi++;
    }

    // Eski oyun modu ve morph'u kaydet
    states.setNumber(K_ESKI_GM, player.getGameMode());
    states.setString("kum_eski_morph", morphMetni(player));
    states.setNumber(K_YANMA, 0);
    states.add(K_YLOOP, 1);

    // Önce koruma + GM3 + morph, sonra blok
    koru(c, player, 10);

    try { c.executeCommand("/effect " + player.getName() + " ebwizardry:paralysis 9999 255 true"); }
    catch (errP) { hataYaz("paralysis", errP); }

    if (BASLANGIC_GM3) gm3(c, player);

    try { player.setMorph(mappet.createMorph(OYUNCU_MORPH_NBT)); }
    catch (errM) { hataYaz("main (morph)", errM); }

    if (BASLANGIC_BLOK)
    {
        blokKoy(world, BLOK_ID, BLOK_META, bx, by, bz);

        // Blok oyuncunun bulundugu hucreye kondu: kamera blogun icinde kalip ekran SIYAH olmasin diye
        // oyuncuyu blogun USTUNE al (ayni bakis yonuyle)
        isinlan(c, player, bx + 0.5, by + 1, bz + 0.5, pitch, yaw, yawHead);

        // Tile entity (morph) konmadiysa komutla dene
        try
        {
            if (!world.hasTileEntity(bx, by, bz))
            {
                c.executeCommand("/setblock " + bx + " " + by + " " + bz + " " + BLOK_ID + " 0 replace " + BLOK_TILE_NBT);
            }
        }
        catch (errT) { hataYaz("main (setblock komutu)", errT); }

        if (!blokVarMi(world, bx, by, bz))
        {
            player.send("§cModel blok konamadı! Konsoldaki hatayı kontrol et.");

            return;
        }
    }

    states.setNumber(K_AKTIF, 1);
    states.add(K_LOOP, 1);
    if (BASLANGIC_BLOK)
    {
        states.setNumber(K_KIRIK, 0);
        states.setNumber(K_X, bx);
        states.setNumber(K_Y, by);
        states.setNumber(K_Z, bz);
    }
    else
    {
        // Baslangic blogu yok: ILK konulan model blogu direkt tetikler (once kirma gerekmez)
        states.setNumber(K_KIRIK, 1);
        states.setNumber(K_X, 0);
        states.setNumber(K_Y, -1000);
        states.setNumber(K_Z, 0);
    }
    states.setNumber(K_PITCH, pitch);
    states.setNumber(K_YAW, yaw);
    states.setNumber(K_YAWHEAD, yawHead);

    var kimlik = states.getNumber(K_LOOP);
    var ad = String(player.getName());
    var tarama = { cache: {}, adet: 0 };

    c.scheduleScript(TICK_ARALIK, function (ctx)
    {
        kumTick(ctx, ad, kimlik, tarama);
    });

    player.send(BASLANGIC_BLOK
        ? "§aSpectator moduna geçtin. Model blok: §f" + bx + ", " + by + ", " + bz + " §a- kırılıp bir yere konunca oraya ışınlanacaksın ve takip otomatik kapanacak."
        : "§aSpectator moduna geçtin. İlk konulan model bloğuna ışınlanıp GM0'a geçeceksin.");
}

// ---------------------------------------------------
//  KONTROL DÖNGÜSÜ
// ---------------------------------------------------
function kumTick(c, ad, kimlik, tarama)
{
    var player = c.getServer().getPlayer(ad);

    if (!player)
    {
        return; // oyuncu çıktı, döngü biter
    }

    var states = player.getStates();

    if (states.getNumber(K_AKTIF) !== 1 || states.getNumber(K_LOOP) !== kimlik)
    {
        return; // kapatıldı ya da yeni bir döngü başladı
    }

    try
    {
        var bx = states.getNumber(K_X);
        var by = states.getNumber(K_Y);
        var bz = states.getNumber(K_Z);
        var kirik = states.getNumber(K_KIRIK) === 1;
        var varMi = blokVarMi(player.getWorld(), bx, by, bz);

        // Blok kirilmadan ONCE de cevreyi tara: komsu hucrelerin 'bos' oldugu bilinsin ki
        // ILK koyulus hemen algilansin (eskiden ilk koyus algilanmayip 2. koyus algilaniyordu)
        if (!kirik)
        {
            yeniKumAra(c, player, tarama, true);
        }

        if (!kirik && !varMi)
        {
            // Kum KIRILDI (mesaj yok) - yeni konulmasını beklemeye başla
            states.setNumber(K_KIRIK, 1);
            debug(player, "kum kırıldı algılandı, yeni konulması bekleniyor");
        }
        else if (kirik && varMi)
        {
            // Kum AYNI YERE geri konuldu
            yeniKonumaIsinla(c, player, bx, by, bz);
        }
        else if (kirik)
        {
            // Kum BAŞKA BİR YERE konulmuş olabilir: diğer oyuncuların baktığı yerleri tara
            var yeni = yeniKumAra(c, player, tarama, false);

            if (yeni)
            {
                debug(player, "yeni kum bulundu: " + yeni.x + ", " + yeni.y + ", " + yeni.z);
                yeniKonumaIsinla(c, player, yeni.x, yeni.y, yeni.z);
            }
        }
    }
    catch (err)
    {
        hataYaz("kumTick", err);
    }

    c.scheduleScript(TICK_ARALIK, function (c2)
    {
        kumTick(c2, ad, kimlik, tarama);
    });
}

// Takip edilen oyuncu dışındaki herkesin baktığı bloğu ve komşularını inceler.
// Bir hücre bir önceki taramada "kum değildi", şimdi "kum" ise yeni kum konmuştur.
function yeniKumAra(c, player, tarama, sadeceGuncelle)
{
    var sunucuListe = c.getServer().getAllPlayers();
    var bulunan = null;

    for (var i = 0; i < sunucuListe.size() && !bulunan; i++)
    {
        var o = sunucuListe.get(i);

        // Kumu koyan kişi scripti çalıştıran kişinin kendisi de olabilir, o yüzden
        // kimseyi atlamıyoruz (sadece farklı boyutta olanları).
        if (o.getDimension() !== player.getDimension())
        {
            continue;
        }

        var ray = o.rayTraceBlock(TARAMA_MENZIL);

        if (!ray || !ray.isBlock())
        {
            continue;
        }

        var hb = ray.getBlock();
        var hx = Math.floor(hb.x);
        var hy = Math.floor(hb.y);
        var hz = Math.floor(hb.z);
        var dunya = o.getWorld();

        for (var k = 0; k < KOMSULAR.length; k++)
        {
            var x = hx + KOMSULAR[k][0];
            var y = hy + KOMSULAR[k][1];
            var z = hz + KOMSULAR[k][2];
            var anahtar = x + "," + y + "," + z;
            var simdi = blokVarMi(dunya, x, y, z);

            if (tarama.cache[anahtar] === false && simdi && !sadeceGuncelle)
            {
                bulunan = { x: x, y: y, z: z };
                break;
            }

            if (tarama.cache[anahtar] === undefined)
            {
                tarama.adet++;
            }

            tarama.cache[anahtar] = simdi;
        }
    }

    // Hafızayı şişirmemek için
    if (tarama.adet > 3000)
    {
        tarama.cache = {};
        tarama.adet = 0;
    }

    return bulunan;
}

// ---------------------------------------------------
//  İSTEĞE BAĞLI: "On Block Placed" tetikleyicisi (daha kesin algılama)
// ---------------------------------------------------
function kumKonuldu(c)
{
    var blok = c.getValue("block");

    if (blok === null || blok === undefined)
    {
        return;
    }

    var b = String(blok);

    // "minecraft:sandstone" ile karışmasın diye tam eşleşme (ya da "[...]" ekli)
    if (b !== BLOK_ID && b.indexOf(BLOK_ID + "[") !== 0)
    {
        return;
    }

    var yerlestiren = c.getSubject();

    // Blok dünyaya tam otursun diye 2 tick sonra bak
    c.scheduleScript(2, function (ctx)
    {
        konulanYereIsinla(ctx, yerlestiren);
    });
}

function konulanYereIsinla(c, yerlestiren)
{
    var world = c.getWorld();
    var aday = null;

    try
    {
        var vx = c.getValue("x");
        var vy = c.getValue("y");
        var vz = c.getValue("z");

        if (vx !== null && vx !== undefined && vy !== null && vy !== undefined && vz !== null && vz !== undefined)
        {
            var ax = Math.floor(vx), ay = Math.floor(vy), az = Math.floor(vz);

            if (!isNaN(ax) && !isNaN(ay) && !isNaN(az) && blokVarMi(world, ax, ay, az))
            {
                aday = { x: ax, y: ay, z: az };
            }
        }
    }
    catch (err)
    {
        hataYaz("konulanYereIsinla (x/y/z)", err);
    }

    if (!aday && yerlestiren)
    {
        try
        {
            var ray = yerlestiren.rayTraceBlock(10);

            if (ray && ray.isBlock())
            {
                var rb = ray.getBlock();
                var rx = Math.floor(rb.x), ry = Math.floor(rb.y), rz = Math.floor(rb.z);

                if (blokVarMi(world, rx, ry, rz))
                {
                    aday = { x: rx, y: ry, z: rz };
                }
            }
        }
        catch (err)
        {
            hataYaz("konulanYereIsinla (rayTrace)", err);
        }
    }

    if (!aday)
    {
        return;
    }

    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        var o = liste.get(i);
        var st = o.getStates();

        if (st.getNumber(K_AKTIF) !== 1 || st.getNumber(K_KIRIK) !== 1)
        {
            continue;
        }

        yeniKonumaIsinla(c, o, aday.x, aday.y, aday.z);
    }
}