// ============================================================================
//  ENVANTER SEÇ + NPC GETİR (v1)
// ----------------------------------------------------------------------------
//  1. ÇALIŞTIRMA: Bir oyuncuya bak ve scripti çalıştır. O oyuncunun ENVANTERİ bir
//     paneli içinde açılır, üstte "Bir Eşya Seç" yazar. İstediğin eşyanın slotuna
//     tıkla: eşya kaydedilir ve panel OTOMATİK kapanır.
//  2. ÇALIŞTIRMA: Scripti tekrar çalıştırınca önüne bir NPC ("npcpolat") gelir.
//     NPC, envanterine baktığın oyuncunun GÖRÜNÜMÜNDE (morph/skin) olur ve
//     seçtiğin eşya otomatik olarak ELİNDE durur.
//  3. ÇALIŞTIRMA: Seçim temizlendiği için yine envanter paneli açılır (döngü başa döner).
//
//  İPUÇLARI:
//   * Seçimden vazgeçmek için SHIFT basılıyken scripti çalıştır (kayıtlı seçim silinir).
//   * Panel açıkken "İptal" butonuna basarak da kapatabilirsin (seçim yapılmaz).
//   * NPC'nin hazır olması için Mappet NPC panelinde NPC_ID ile aynı isimde bir NPC
//     önceden eklenmiş olmalı (senin "npcpolat").
// ============================================================================

var NPC_ID          = "npcpolat2";   // Mappet NPC panelindeki NPC ID
var TARAMA_MESAFE   = 15;           // bakılan oyuncuyu en fazla kaç blok uzaktan seçebilirsin
var NPC_MESAFE      = 2.5;          // NPC senin kaç blok önünde doğsun
var NPC_ISMI_GOSTER = true;         // true: NPC'nin ismi, görünümünü aldığı oyuncunun ismi olur

// Oyuncunun morph'u yoksa (vanilla görünüm) kullanılacak yedek model ve skin
var YEDEK_MODEL     = "blockbuster.steve";
var YEDEK_SKIN      = "https://minotar.net/skin/{ad}";   // {ad} oyuncunun adıyla değişir

// --- PANEL GÖRÜNÜMÜ ---
var SLOT_BOYUT      = 20;           // slot kutusunun boyutu (piksel)
var SLOT_ARALIK     = 22;           // iki slot arası (piksel)

var DEBUG           = false;   // true: olum izleme durumunu ve yere birakma sonucunu sana yazar (sadece test icin)
var CIFT_ENGEL_MS   = 3000;    // ayni esya bu sureden kisa surede tekrar dusurulmez
var IZLEME_SURE_MS  = 30 * 60 * 1000;   // NPC'nin olumu bu sureden sonra artik izlenmez
var IZLEME_TICK     = 5;                // olum kontrolu kac tick'te bir

var K_ESYA   = "ienpc_esya";        // OYUNCU state: seçilen eşya (SNBT)
var K_ESYAAD = "ienpc_esya_ad";     // OYUNCU state: seçilen eşyanın adı (mesaj için)
var K_HEDEF  = "ienpc_hedef";       // OYUNCU state: görünümü alınacak oyuncunun adı
var K_MORPH  = "ienpc_morph";       // OYUNCU state: o oyuncunun seçim anındaki morph'u (SNBT, yoksa "")
var K_BAKILAN = "ienpc_bakilan";    // OYUNCU state: şu an paneli açık olan oyuncunun adı

// Oyuncuya sohbet yazisi gondermez (sessiz). Hatalar sunucu logunda kalir.
function bilgi(p, mesaj)
{
    if (!DEBUG) return;

    try { p.send(mesaj); } catch (e) {}
}

// ---------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------
function durum(st, anahtar)
{
    var v = String(st.getString(anahtar));

    return (v === "null" || v === "undefined") ? "" : v;
}

function gecerliIsim(isim)
{
    return /^[A-Za-z0-9_]{1,16}$/.test(String(isim));
}

// SNBT metninden eşya oluşturur; geçersizse null
function esyaOlustur(snbt)
{
    try
    {
        var item = mappet.createItem(mappet.createCompound(snbt));

        if (item === null || item === undefined || item.isEmpty()) return null;

        return item;
    }
    catch (err)
    {
        return null;
    }
}

function esyaAdi(item)
{
    try
    {
        var ad = String(item.getDisplayName());

        return ad + (item.getCount() > 1 ? " x" + item.getCount() : "");
    }
    catch (err)
    {
        return "eşya";
    }
}

// Oyuncunun morph'unu SNBT metni olarak döndürür (morph yoksa "")
function morphMetni(oyuncu)
{
    try
    {
        var m = oyuncu.getMorph();

        if (m) return String(mappet.toNBT(m).stringify());
    }
    catch (err)
    {
        mappet.getLogger().error("envanter_npc morph okunamadi: " + err);
    }

    return "";
}

// NPC'ye verilecek morph: oyuncu çevrimiçiyse şu anki morph'u, değilse seçim anındaki,
// o da yoksa yedek model + skin
function morphBul(c, ad, kayitli)
{
    try
    {
        var o = c.getServer().getPlayer(ad);

        if (o)
        {
            var m = o.getMorph();

            if (m) return mappet.createMorph(mappet.toNBT(m));
        }
    }
    catch (err) {}

    if (kayitli !== "")
    {
        try
        {
            return mappet.createMorph(kayitli);
        }
        catch (err)
        {
            mappet.getLogger().error("envanter_npc kayitli morph gecersiz: " + err);
        }
    }

    var skin = String(YEDEK_SKIN).replace("{ad}", gecerliIsim(ad) ? ad : "Steve");

    return mappet.createMorph('{Name:"' + YEDEK_MODEL + '",Skin:"' + skin + '"}');
}

// ---------------------------------------------------
//  GİRİŞ: ilk çalıştırma = envanter paneli, ikinci çalıştırma = NPC
// ---------------------------------------------------
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer())
    {
        return;
    }

    var st = p.getStates();
    var bekleyen = durum(st, K_ESYA) !== "";

    // SHIFT basılıyken: kayıtlı seçimi sil
    if (p.isSneaking() && bekleyen)
    {
        secimiTemizle(st);
        bilgi(p, "§e[Envanter] Kayıtlı seçim silindi.");

        return;
    }

    // Seçim yapılmışsa: NPC'yi getir
    if (bekleyen)
    {
        npcGetir(c, p);

        return;
    }

    // Seçim yok: bakılan oyuncunun envanterini aç
    var hedef = bakilanOyuncu(p);

    if (!hedef)
    {
        bilgi(p, "§c[Envanter] Envanterine bakmak için bir oyuncuya bak (en fazla " + TARAMA_MESAFE + " blok).");

        return;
    }

    envanterAc(c, p, hedef);
}

function secimiTemizle(st)
{
    st.setString(K_ESYA, "");
    st.setString(K_ESYAAD, "");
    st.setString(K_HEDEF, "");
    st.setString(K_MORPH, "");
}

// Baktığım oyuncu (yoksa null)
function bakilanOyuncu(p)
{
    try
    {
        var ray = p.rayTrace(TARAMA_MESAFE);

        if (ray && ray.isEntity())
        {
            var e = ray.getEntity();

            if (e && e.isPlayer() && !e.isSame(p)) return e;
        }
    }
    catch (err)
    {
        mappet.getLogger().error("envanter_npc rayTrace hatasi: " + err);
    }

    return null;
}

// ---------------------------------------------------
//  ENVANTER PANELİ
//  Oyuncu envanteri (41 slot): 0-8 hotbar, 9-35 ana envanter, 36-39 zırh (bot, pantolon,
//  göğüslük, kask), 40 sol el. Panel Minecraft'taki gibi dizilir.
// ---------------------------------------------------
function slotKoy(ui, stack, idx, x, y)
{
    // Görsel: eşyayı gösteren slot (tıklanmaz, sadece görüntü)
    var gorsel = stack ? ui.item(stack) : ui.item();

    gorsel.enabled(false);
    gorsel.rx(0.5, x).ry(0.5, y).wh(SLOT_BOYUT, SLOT_BOYUT);

    // Üstüne görünmez tıklama alanı: hangi slot seçildi bilinsin + üzerine gelince eşya adı
    var tik = ui.click().id("s_" + idx);

    tik.rx(0.5, x).ry(0.5, y).wh(SLOT_BOYUT, SLOT_BOYUT);

    if (stack)
    {
        tik.tooltip(esyaAdi(stack), 0);
    }
}

function envanterAc(c, p, hedef)
{
    var envanter = hedef.getInventory();
    var ad = String(hedef.getName());
    var ui = mappet.createUI(c, "handler").background();

    p.getStates().setString(K_BAKILAN, ad);

    var baslik = ui.label("Bir Eşya Seç");

    baslik.rx(0.5, -150).ry(0.5, -112).wh(300, 20);
    baslik.labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var alt = ui.label(ad + " oyuncusunun envanteri");

    alt.rx(0.5, -150).ry(0.5, -90).wh(300, 14);
    alt.labelAnchor(0.5, 0.5);
    alt.color(0xaaaaaa);

    var sol = -((9 * SLOT_ARALIK) - (SLOT_ARALIK - SLOT_BOYUT)) / 2;   // ızgaranın sol kenarı (ortalı)
    var boyut = envanter.size();

    function oku(idx)
    {
        if (idx >= boyut) return null;

        var s = envanter.getStack(idx);

        return (s && !s.isEmpty()) ? s : null;
    }

    // Üst sıra: kask, göğüslük, pantolon, bot (sol 4 slot) ve sol el (sağ uç)
    var zirh = [39, 38, 37, 36];
    var yUst = -68;

    for (var i = 0; i < zirh.length; i++)
    {
        slotKoy(ui, oku(zirh[i]), zirh[i], sol + i * SLOT_ARALIK, yUst);
    }

    slotKoy(ui, oku(40), 40, sol + 8 * SLOT_ARALIK, yUst);

    // Ana envanter: 3 sıra x 9 slot (9..35)
    for (var r = 0; r < 3; r++)
    {
        for (var k = 0; k < 9; k++)
        {
            var idx = 9 + r * 9 + k;

            slotKoy(ui, oku(idx), idx, sol + k * SLOT_ARALIK, -40 + r * SLOT_ARALIK);
        }
    }

    // Hotbar: 9 slot (0..8), biraz aşağıda
    for (var h = 0; h < 9; h++)
    {
        slotKoy(ui, oku(h), h, sol + h * SLOT_ARALIK, 30);
    }

    var ipucu = ui.label("Bir slota tıkla: eşya seçilir ve panel kapanır");

    ipucu.rx(0.5, -150).ry(0.5, 62).wh(300, 14);
    ipucu.labelAnchor(0.5, 0.5);
    ipucu.color(0x888888);

    var durumEtiketi = ui.label("").id("durum");

    durumEtiketi.rx(0.5, -150).ry(0.5, 80).wh(300, 14);
    durumEtiketi.labelAnchor(0.5, 0.5);

    var iptal = ui.button("İptal").id("iptal");

    iptal.rx(0.5, -50).ry(0.5, 100).wh(100, 20);

    p.openUI(ui);
}

// ---------------------------------------------------
//  TIKLAMA
// ---------------------------------------------------
function durumYaz(ctx, mesaj, basarili)
{
    try
    {
        var d = ctx.get("durum");

        d.label(mesaj);
        d.color(basarili ? 0x55ff55 : 0xff5555);
    }
    catch (err) {}
}

function handler(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast());

    try
    {
        if (son === "iptal")
        {
            p.closeUI();
            bilgi(p, "§e[Envanter] İptal edildi, eşya seçilmedi.");
        }
        else if (son.indexOf("s_") === 0)
        {
            esyaSec(c, p, ctx, parseInt(son.substring(2), 10));
        }
    }
    catch (err)
    {
        mappet.getLogger().error("envanter_npc handler hata (" + son + "): " + err);
        bilgi(p, "§c[Envanter] Bir hata oluştu (sunucu loguna bakın).");
    }
}

// Tıklanan slottaki eşyayı kaydeder, paneli kapatır
function esyaSec(c, p, ctx, idx)
{
    var st = p.getStates();
    var ad = durum(st, K_BAKILAN);
    var hedef = ad !== "" ? c.getServer().getPlayer(ad) : null;

    if (!hedef)
    {
        p.closeUI();
        bilgi(p, "§c[Envanter] '" + ad + "' artık çevrimiçi değil.");

        return;
    }

    var envanter = hedef.getInventory();

    if (isNaN(idx) || idx < 0 || idx >= envanter.size()) return;

    // Her zaman o anki (güncel) eşyayı al; panel açıldıktan sonra değişmiş olabilir
    var item = envanter.getStack(idx);

    if (!item || item.isEmpty())
    {
        durumYaz(ctx, "Bu slot boş, başka bir slot seç.", false);

        return;
    }

    var snbt = String(item.serialize().stringify());
    var adi = esyaAdi(item);

    st.setString(K_ESYA, snbt);
    st.setString(K_ESYAAD, adi);
    st.setString(K_HEDEF, ad);
    st.setString(K_MORPH, morphMetni(hedef));

    p.closeUI();
    bilgi(p, "§a[Envanter] Seçildi: §f" + adi + " §7(" + ad + "). Scripti tekrar çalıştırınca NPC gelecek.");
}

// ---------------------------------------------------
//  NPC OLUM IZLEME: NPC ölünce elindeki eşya yere düşer
//  Eşya, seçim anındaki SNBT'sinden /summon ile yere bırakılır.
// ---------------------------------------------------
// -1: bilinmiyor (API yok), 0: yaşıyor, 1: öldü
// NPC'nin cani (getHp) uzerinden olum kontrolu. Can okunamaz olursa (NPC dunyadan kalkti) olmus sayilir.
function npcDurumu(npc, takip)
{
    try
    {
        var hp = Number(npc.getHp());

        takip.gorulduMu = true;

        return hp <= 0 ? 1 : 0;
    }
    catch (e)
    {
        // Daha once canini okuyabildiysek ve simdi okunamiyorsa NPC kalkmistir (olmus)
        return takip.gorulduMu ? 1 : -1;
    }
}

function npcKonumu(npc, varsayilan)
{
    try
    {
        var k = npc.getPosition();

        return { x: k.x, y: k.y, z: k.z };
    }
    catch (e) { return varsayilan; }
}

function esyayiYereBirak(c, p, konum, snbt)
{
    // Ayni esya kisa sure once dusurulduyse tekrar dusurme (cift esyayi engeller)
    try
    {
        var st = c.getServer().getStates();
        var onceki = durum(st, "envanter_dusme");
        var sep = onceki.indexOf("|");

        if (sep > 0 && onceki.substring(0, sep) === snbt && Date.now() - Number(onceki.substring(sep + 1)) < CIFT_ENGEL_MS) return;

        st.setString("envanter_dusme", snbt + "|" + Date.now());
    }
    catch (e0) {}

    try
    {
        var x = konum.x.toFixed(2), y = (konum.y + 0.5).toFixed(2), z = konum.z.toFixed(2);
        var komut = "/summon minecraft:item " + x + " " + y + " " + z + " {Item:" + snbt + "}";

        var sonuc = c.executeCommand(komut);

        if (DEBUG) bilgi(p, "§7[Envanter-debug] Yere bırakma komutu çalıştı: " + sonuc);
    }
    catch (err)
    {
        mappet.getLogger().error("envanter_npc esya yere birakilamadi: " + err);
        if (DEBUG) bilgi(p, "§c[Envanter-debug] Yere bırakma HATASI: " + err);
    }
}

function npcIzle(c, npc, p, snbt, baslangic)
{
    var son = { x: baslangic.x, y: baslangic.y, z: baslangic.z };
    var bitis = Date.now() + IZLEME_SURE_MS;
    var onceki = -2;

    var takip = { gorulduMu: false };

    if (DEBUG) bilgi(p, "§7[Envanter-debug] NPC izlemesi başladı, can: " + npc.getHp());

    function adim(ctx)
    {
        var d = npcDurumu(npc, takip);

        if (DEBUG && d !== onceki) { bilgi(p, "§7[Envanter-debug] NPC durumu: " + d + " (-1 bilinmiyor, 0 yaşıyor, 1 öldü)"); onceki = d; }

        if (d === -1)
        {
            mappet.getLogger().error("envanter_npc: NPC olum durumu okunamadi, izleme durdu.");
            if (DEBUG) bilgi(p, "§c[Envanter-debug] NPC'nin ölüm durumu okunamıyor. Eşya bu yüzden düşmez.");

            return;
        }

        if (d === 1)
        {
            // Elindeki esyayi NPC'den de sil: NPC'nin kendi dususu varsa cift olmasin
            try { npc.setMainItem(mappet.createItem(mappet.createCompound("{}"))); } catch (e) {}

            esyayiYereBirak(ctx, p, son, snbt);

            return;
        }

        son = npcKonumu(npc, son);

        if (Date.now() >= bitis) return;

        ctx.scheduleScript(IZLEME_TICK, adim);
    }

    c.scheduleScript(IZLEME_TICK, adim);
}

// ---------------------------------------------------
//  NPC GETİR
// ---------------------------------------------------
function npcGetir(c, p)
{
    var st = p.getStates();
    var hedefAd = durum(st, K_HEDEF);
    var item = esyaOlustur(durum(st, K_ESYA));

    if (item === null)
    {
        secimiTemizle(st);
        bilgi(p, "§c[Envanter] Kayıtlı eşya okunamadı, seçim silindi. Scripti tekrar çalıştırıp yeniden seç.");

        return;
    }

    var morph = morphBul(c, hedefAd, durum(st, K_MORPH));

    // Senin önünde, sana dönük doğsun
    var pos = p.getPosition();
    var look = p.getLook();
    var ll = Math.sqrt(look.x * look.x + look.z * look.z);
    var fx = ll > 0.01 ? look.x / ll : 0;
    var fz = ll > 0.01 ? look.z / ll : 1;
    var x = pos.x + fx * NPC_MESAFE;
    var z = pos.z + fz * NPC_MESAFE;
    var npc = p.getWorld().spawnNpc(NPC_ID, x, pos.y, z);

    if (npc === null || npc === undefined)
    {
        bilgi(p, "§c[Envanter] NPC doğurulamadı. Mappet NPC panelinde '" + NPC_ID + "' adında bir NPC var mı?");

        return; // seçim silinmez, düzelttikten sonra tekrar denenebilir
    }

    try { npc.setMorph(morph); } catch (err) { mappet.getLogger().error("envanter_npc morph uygulanamadi: " + err); bilgi(p, "§c[Envanter] Görünüm uygulanamadı (sunucu loguna bakın)."); }

    try { npc.setMainItem(item); } catch (err) { mappet.getLogger().error("envanter_npc esya verilemedi: " + err); bilgi(p, "§c[Envanter] Eşya NPC'ye verilemedi (sunucu loguna bakın)."); }

    if (NPC_ISMI_GOSTER && hedefAd !== "")
    {
        try { npc.setName(hedefAd); } catch (err) {}
    }

    // Sana doğru baksın
    try
    {
        var yaw = Math.atan2(fx, -fz) * 180 / Math.PI;

        npc.setRotations(0, yaw, yaw);
    }
    catch (err) {}

    try { npc.setKillable(true); } catch (err) {}

    npcIzle(c, npc, p, durum(st, K_ESYA), npcKonumu(npc, { x: x, y: pos.y, z: z }));

    bilgi(p, "§a[Envanter] NPC geldi: §f" + hedefAd + " §7görünümünde, elinde §f" + durum(st, K_ESYAAD) + "§7.");

    secimiTemizle(st);   // sıradaki çalıştırmada yeniden envanter açılır
}