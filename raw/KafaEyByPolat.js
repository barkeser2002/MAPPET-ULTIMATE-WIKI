// =====================================================
//  İTAAT SCRİPTİ - Mappet Script
//  Giriş fonksiyonu: main
//
//  * Scripti çalıştırınca BAKTIĞIN oyuncunun kafası animasyonla aşağı eğilir
//  * Kafa, ona tekrar bakıp scripti TEKRAR çalıştırana kadar eğik KALIR (kaldıramaz)
//  * Eğik olan oyuncuya bakıp scripti ikinci kez çalıştırınca kafası animasyonla geri kalkar
//  * Eğik kaldığı sürece YERİNDEN DE KIPIRDAYAMAZ (yürüyemez, zıplayamaz)
//  * Hedefin yetkisi gerekmez. Hiçbir yazı / mesaj yok
// =====================================================

var YETKILILER = ["oyuncuadi"];      // Scripti kullanabilen isimler (küçük harf). Boş bırakırsan herkes kullanır
var MENZIL = 30;                 // Bakarak seçebileceğin en uzak mesafe (blok)
var EGIK_PITCH = 80;             // Kafa ne kadar eğilsin (0 = düz, 90 = tam yere bakar)
var EGILME_TICK = 14;            // Kafanın aşağı inme süresi (tick, 20 tick = 1 sn)
var KALKMA_TICK = 16;            // Kafanın geri kalkma süresi (tick)
var TUTMA_ARALIK = 2;            // Eğik beklerken kaç tickte bir yeniden sabitlensin
var BEKLEME_MS = 1000;           // Art arda basmayı engelleyen bekleme (ms)
var HATA_AYIKLA = false;         // true: hangi yöntemin çalıştığını sana yazar

var K_AKTIF = "itaat_aktif";     // Oyuncu state: kafa eğik mi (1/0)
var K_LOOP = "itaat_loop";       // Oyuncu state: animasyon kimliği
var K_PITCH = "itaat_pitch";     // Oyuncu state: şu anki pitch
var K_PITCH0 = "itaat_pitch0";   // Oyuncu state: eğilmeden önceki pitch
var K_YAW = "itaat_yaw";         // Oyuncu state: sabitlenen yaw
var K_PX = "itaat_px";           // Oyuncu state: sabitlenen konum
var K_PY = "itaat_py";
var K_PZ = "itaat_pz";
var K_SON = "itaat_son";         // Oyuncu state: son kullanım zamanı

function yetkiliMi(player)
{
    if (YETKILILER.length === 0) return true;

    return YETKILILER.indexOf(String(player.getName()).toLowerCase()) >= 0;
}

var DURUM = "";

// Oyuncunun kafasını verilen pitch'e getirir (yatay yön aynı kalır).
// Hangisi çalışırsa diye birkaç yöntem birlikte uygulanır.
function egdir(c, player, yaw, pitch)
{
    var st = player.getStates();
    var p = { x: Number(st.getNumber(K_PX)), y: Number(st.getNumber(K_PY)), z: Number(st.getNumber(K_PZ)) };
    var d = [];

    // Kayıtlı konum yoksa o anki konumu kullan
    if (isNaN(p.x) || (p.x === 0 && p.y === 0 && p.z === 0)) p = player.getPosition();

    // 1) /tp ile aynı konuma, yeni pitch ile (istemciye de gider)
    try
    {
        var sonuc = c.executeCommand("tp " + player.getName() + " " + p.x.toFixed(3) + " " + p.y.toFixed(3) + " " + p.z.toFixed(3) + " " + yaw.toFixed(2) + " " + pitch.toFixed(2));

        d.push("tp:" + (sonuc >= 1 ? "ok" : "calismadi(" + sonuc + ")"));
    }
    catch (e1) { d.push("tp:HATA"); }

    // 1b) Konum kilidi: oyuncu yerinden kıpırdayamasın
    try
    {
        player.lockPosition(p.x, p.y, p.z);
        d.push("konum:ok");
    }
    catch (e0) { d.push("konum:HATA"); }

    try { player.setMotion(0, 0, 0); } catch (e00) {}

    // 2) Mappet dönüş kilidi: oyuncu kafasını oynatamasın
    try
    {
        player.lockRotation(yaw, pitch, yaw);
        d.push("kilit:ok");
    }
    catch (e2) { d.push("kilit:HATA"); }

    // 3) Sunucu tarafı dönüş (yedek)
    try
    {
        player.setRotations(pitch, yaw, yaw);
        d.push("rot:ok");
    }
    catch (e3) { d.push("rot:HATA"); }

    DURUM = d.join(" ") + " | pitch " + pitch.toFixed(0);
}

// Yumuşak geçiş eğrisi (başta ve sonda yavaş, ortada hızlı)
function yumusat(t)
{
    t = Math.max(0, Math.min(1, t));

    return t * t * (3 - 2 * t);
}

// ---------------------------------------------------
//  AÇ / KAPAT: ilk çalıştırma eğdirir, ikincisi kaldırır
// ---------------------------------------------------
function main(c)
{
    var player = c.getSubject();

    if (!yetkiliMi(player))
    {
        player.send("§c[HATA] Bu scripti kullanma yetkin yok!");

        return;
    }

    var sonuc = player.rayTrace(MENZIL);

    if (!sonuc.isEntity())
    {
        player.send("§cBir oyuncuya bakmalısın! (en fazla " + MENZIL + " blok)");

        return;
    }

    var hedef = sonuc.getEntity();

    if (hedef === null || hedef === undefined || !hedef.isPlayer())
    {
        player.send("§cBaktığın şey bir oyuncu değil!");

        return;
    }

    var states = hedef.getStates();
    var simdi = new Date().getTime();

    if (simdi - Number(states.getNumber(K_SON)) < BEKLEME_MS) return;

    states.setNumber(K_SON, simdi);
    states.add(K_LOOP, 1); // eski animasyon varsa iptal olur

    c.setValue("loop", states.getNumber(K_LOOP));
    c.setValue("ad", String(hedef.getName()));
    c.setValue("adim", 0);

    if (Number(states.getNumber(K_AKTIF)) === 1)
    {
        // Zaten eğikti -> KALK
        c.setValue("faz", "kalk");
        c.setValue("baslangicPitch", Number(states.getNumber(K_PITCH)));
    }
    else
    {
        // Eğik değildi -> EĞİL (bakış yönünü ve eski pitch'i hatırla)
        states.setNumber(K_AKTIF, 1);
        states.setNumber(K_YAW, Number(hedef.getYaw()));
        states.setNumber(K_PX, Number(hedef.getPosition().x));
        states.setNumber(K_PY, Number(hedef.getPosition().y));
        states.setNumber(K_PZ, Number(hedef.getPosition().z));
        states.setNumber(K_PITCH0, Number(hedef.getPitch()));
        states.setNumber(K_PITCH, Number(hedef.getPitch()));

        c.setValue("faz", "egil");
        c.setValue("baslangicPitch", Number(hedef.getPitch()));
    }

    c.setValue("ilk", true);
    c.setValue("sahipAd", String(player.getName()));
    c.scheduleScript("animTick", 1);
}

function animTick(c)
{
    var player = c.getServer().getPlayer(String(c.getValue("ad"))); // eğdirilen oyuncu

    if (player === null || player === undefined) return;

    var states = player.getStates();
    // Yeni bir animasyon başladıysa bunu bitir
    if (Number(c.getValue("loop")) !== Number(states.getNumber(K_LOOP))) return;

    var faz = String(c.getValue("faz"));
    var adim = Number(c.getValue("adim"));
    var yaw = Number(states.getNumber(K_YAW));
    var p0 = Number(states.getNumber(K_PITCH0));
    var bp = Number(c.getValue("baslangicPitch"));
    var pitch = EGIK_PITCH;
    var gecikme = 1;

    if (faz === "egil")
    {
        pitch = bp + (EGIK_PITCH - bp) * yumusat((adim + 1) / EGILME_TICK);

        if (adim + 1 >= EGILME_TICK)
        {
            faz = "tut";
            pitch = EGIK_PITCH;
        }
    }
    else if (faz === "tut")
    {
        // Script tekrar çalıştırılana kadar kafa eğik sabit kalır
        pitch = EGIK_PITCH;
        gecikme = TUTMA_ARALIK;
    }
    else
    {
        // "kalk": eski yüksekliğe yumuşakça dön
        pitch = bp + (p0 - bp) * yumusat((adim + 1) / KALKMA_TICK);

        if (adim + 1 >= KALKMA_TICK)
        {
            states.setNumber(K_AKTIF, 0);
            egdir(c, player, yaw, p0);
            try { player.unlockRotation(); } catch (err) {}
            try { player.unlockPosition(); } catch (err) {}

            return;
        }
    }

    egdir(c, player, yaw, pitch);
    states.setNumber(K_PITCH, pitch);

    if (HATA_AYIKLA && c.getValue("ilk") === true)
    {
        try { c.getSubject().send("§7[test] " + DURUM); } catch (err) {}
        c.setValue("ilk", false);
    }

    c.setValue("faz", faz);
    c.setValue("adim", faz === "tut" ? 0 : adim + 1);
    c.scheduleScript("animTick", gecikme);
}