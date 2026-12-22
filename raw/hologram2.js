// ==========================================
// Hologram Modu (GM3 + Her Tick Kopyalanan Kendi Hologramim)
// Mappet 0.9 / Minecraft 1.12.2
// ==========================================
//
// Scripti calistirinca:
// - Oyuncu spectator (GM3) moduna gecer -> duvarlarin/bloklarin icinden
//   gecebilir, ucabilir.
// - Spectator'da oyuncu DIGER oyunculara GORUNMEZ (vanilla kisitlamasi),
//   bu yuzden onun YERINE, gercek konumunda ve gercek yonunde duran,
//   kendi morph'uyla bir hologram HER 1 TICK'TE bir yeniden cizilir
//   (displayMorph + closure tabanli scheduleScript deseni).
//
// Scripti TEKRAR calistirinca: hologram dongusu durur, onceki oyun
// moduna geri doner, morph sifirlanir.
//
// PERFORMANS NOTU: 1 tick'te bir displayMorph cagirmak (saniyede 20 kez)
// agir olabilir. Sorun yasarsan FRAME_TICKS'i 2'ye cikarabilirsin -
// yine de cok akici olur.

var FRAME_TICKS = -1.0000000000000001;  // hologramin kac tick'te bir yeniden cizilecegi
var RANGE       = 64; // kac blok uzaktaki oyunculara gosterilsin

function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer())
    {
        return;
    }

    var durumlar = oyuncu.getStates();
    var acik = durumlar.has("hologram_gm3_acik") && durumlar.getNumber("hologram_gm3_acik") === 1;
    var isim = oyuncu.getName();

    if (acik)
    {
        // --- KAPAT: normal moda ve ESKI moprha don ---
        durumlar.setNumber("hologram_gm3_acik", 0);

        var oncekiMod = durumlar.has("hologram_onceki_mod") ? durumlar.getString("hologram_onceki_mod") : "survival";

        c.executeCommand('/gamemode ' + oncekiMod + ' ' + isim);

        var eskiMorphVardi = durumlar.getNumber("hologram_eski_morph_var") === 1;

        try
        {
            if (eskiMorphVardi)
            {
                var eskiNbt = durumlar.getString("hologram_eski_morph_nbt");

                oyuncu.setMorph(mappet.createMorph(eskiNbt));
            }
            else
            {
                oyuncu.setMorph(null);
            }
        }
        catch (e)
        {
            // Bazi Mappet surumlerinde setMorph(null) desteklenmeyebilir, yoksay.
        }

        oyuncu.send("§aHologram modu kapatıldı, normal haline döndün!");
    }
    else
    {
        // --- AC: acmadan onceki morph'u kaydet, sonra GM3 + surekli kendi hologramin ---
        var oncekiModKaydet = "survival";

        try
        {
            oncekiModKaydet = oyuncu.getGameMode().toString().toLowerCase();
        }
        catch (e)
        {
            // getGameMode() bu surumde yoksa varsayilan "survival" kullanilir.
        }

        durumlar.setString("hologram_onceki_mod", oncekiModKaydet);
        durumlar.setNumber("hologram_gm3_acik", 1);

        // Acmadan ONCEKI gercek morph'u kaydet (kapaninca tam olarak buna donulecek)
        var mevcutMorph = oyuncu.getMorph();

        if (mevcutMorph)
        {
            durumlar.setString("hologram_eski_morph_nbt", mappet.toNBT(mevcutMorph).stringify());
            durumlar.setNumber("hologram_eski_morph_var", 1);
        }
        else
        {
            durumlar.setNumber("hologram_eski_morph_var", 0);
        }

        var morph = hazirlaMorph(oyuncu);

        c.executeCommand('/gamemode spectator ' + isim);

        oyuncu.send("§bHologram modu açıldı! Duvarlardan geçebilirsin, hologramın her tick seni takip edecek.");

        hologramDongusu(c, oyuncu, morph);
    }
}

// Oyuncunun su anki morph'unu dondurur (degistiginde hologram etkilenmesin
// diye NBT'sini kopyalayip sabit bir morph olusturur). Ozel morph'u yoksa
// kendi skiniyle bir "blockbuster.player" morph'una duser.
function hazirlaMorph(oyuncu)
{
    var mevcutMorph = oyuncu.getMorph();

    if (mevcutMorph)
    {
        var nbtMetni = mappet.toNBT(mevcutMorph).stringify();

        return mappet.createMorph(nbtMetni);
    }

    return mappet.createMorph('{Skin:"' + oyuncu.getName() + '",Name:"blockbuster.player"}');
}

function hologramDongusu(c, oyuncu, morph)
{
    var durumlar = oyuncu.getStates();

    if (durumlar.getNumber("hologram_gm3_acik") !== 1)
    {
        // Script tekrar calistirilip kapatildiysa dongu burada kendini durdurur.
        return;
    }

    var world = c.getWorld();
    var pos = oyuncu.getPosition();
    var rot = oyuncu.getRotations(); // {x: pitch, y: govde yaw, z: gercek kafa yaw'i}

    // Gercek konumunda, govde yonunde ve kafa aciyla yeniden cizilir.
    world.displayMorph(morph, FRAME_TICKS + 2, pos.x, pos.y, pos.z, rot.z, rot.x, RANGE, null);

    c.scheduleScript(FRAME_TICKS, function (ctx)
    {
        hologramDongusu(ctx, oyuncu, morph);
    });
}