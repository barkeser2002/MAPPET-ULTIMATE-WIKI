// =====================================================================
//   TAKAS  -  İki Oyuncunun Envanter ve Görünüm (Morph) Değişimi  v2.1
//   Mappet 0.9 / Minecraft 1.12.2
//
//   KULLANIM
//   --------
//   1) 20 blok içindeki 1. kişiye bak -> scripti çalıştır  (1. kişi seçilir)
//   2) 2. kişiye bak -> scripti tekrar çalıştır             (2. kişi seçilir)
//   3) İki oyuncu YAKALANIR: hiç hareket edemezler (yürüme, zıplama, uçma
//      kilitlenir). Script onları birbirine doğru yürütür; belirlenen süre
//      içinde yaklaşamazlarsa ZORLA yan yana ışınlanır.
//      Birbirine DEĞMELERİ GEREKMEZ: aralarındaki mesafe 1 blok veya daha az
//      olduğu anda 3 saniyelik sayaç başlar. Sayaç dolunca:
//        - tüm envanterleri (zırh ve off-hand dahil) birbirine geçer,
//        - morph'ları (görünümleri) birbirine geçer.
//   4) ESKİ HALİNE DÖNDÜRMEK için aynı işlemi aynı iki kişiyle tekrar yap:
//      sırayla ikisine bak, yakalanıp 3 sn yakınlıktan sonra her şey geri takas
//      edilir. (Aynı takas ikinci kez uygulanır, eşya kaybolmaz/çoğalmaz.)
//
//   Eğilerek (sneak) çalıştırırsan: seçimi ve çalışan takası iptal eder
//   (yakalanan oyuncular serbest kalır).
//
//   KURULUM: Mappet'te bir eşyaya / tuşa / komuta bağla, fonksiyon adı "main".
//   ÖNERİLEN: "takasGiris" fonksiyonunu oyuncu girişi tetikleyicisine bağla.
//   Takas sırasında biri oyundan çıkarsa kilitli kalan yürüme/uçma hızını,
//   o kişi tekrar girince sıfırlar.
// =====================================================================

var AYAR = {
    menzil: 20,              // bakılan oyuncuya en fazla kaç blok
    secimSuresiSn: 30,       // 1. kişi seçildikten sonra 2. kişiyi seçmek için süre (saniye)
    temasSn: 3,              // birbirine yakın kaldıktan sonra takasın tamamlanma süresi (saniye)
    temasMesafe: 1,          // iki oyuncu arası bu kadar yakın (blok) olunca sayaç başlar; değmeleri gerekmez
    temasBirakma: 1.5,       // bundan fazla ayrılırlarsa sayaç sıfırlanır (blok)
    yurumeGucu: 0.16,        // birbirine doğru yürüme gücü (her tick); arttırırsan daha hızlı gelirler
    zorlaSn: 6,              // bu sürede kendiliğinden yaklaşamazlarsa ZORLA yan yana ışınlanırlar (saniye)
    hareketKilidi: true,     // yakalanan oyuncular hareket edemez (yavaşlık + zıplama + yürüme/uçma hızı kilidi)
    yavaslik: 10,            // yavaşlık seviyesi
    kullanicilar: [],        // dolu ise sadece bu oyuncular scripti kullanabilir (küçük harf). Boş = herkes
    korumali: ["oyuncuadi"]      // takasa dahil edilemeyecek oyuncular (küçük harf)
};

// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
function simdi() { return new Date().getTime(); }
function lc(s) { return String(s).toLowerCase(); }

function oyuncuMu(e)
{
    try { return e !== null && e !== undefined && e.isPlayer(); } catch (err) { return false; }
}

function mesaj(p, m)
{
    try { p.send("§d[Takas] §f" + m); } catch (err) {}
}

function hataGoster(c, yer, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Takas hatası @" + yer + "] §f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e2) {}
}

function aksiyonBar(c, p, m)
{
    try { c.executeCommand('/title ' + p.getName() + ' actionbar {"text":"' + m + '","color":"light_purple"}'); } catch (err) {}
}

function efektVer(p, ad, sure, seviye)
{
    try
    {
        var po = mappet.getPotion(ad);

        if (po !== null && po !== undefined && p.isLivingBase()) p.applyPotion(po, sure, seviye, false);
    }
    catch (err) {}
}

function efektAl(p, ad)
{
    try
    {
        var po = mappet.getPotion(ad);

        if (po !== null && po !== undefined) p.removePotion(po);
    }
    catch (err) {}
}

// Oyuncuyu kilitler: yavaşlık + zıplayamama (her çağrıda yenilenir)
function efektleriYenile(p)
{
    efektVer(p, "slowness", 30, AYAR.yavaslik);
    efektVer(p, "jump_boost", 30, 130);   // 130 = zıplayamama (senin vakum scriptindeki değer)
}

function kilitle(c, p)
{
    if (!AYAR.hareketKilidi) return;

    efektleriYenile(p);

    try { p.setWalkSpeed(0); } catch (err) {}
    try { p.setFlySpeed(0); } catch (err) {}

    c.getServer().getStates().setNumber("tk_kilit_" + String(p.getUniqueId()), 1);
}

function kilitAc(c, p)
{
    efektAl(p, "slowness");
    efektAl(p, "jump_boost");

    try { p.resetWalkSpeed(); } catch (err) {}
    try { p.resetFlySpeed(); } catch (err) {}

    c.getServer().getStates().reset("tk_kilit_" + String(p.getUniqueId()));
}

function baslikGoster(c, p, baslik, alt)
{
    try
    {
        c.executeCommand('/title ' + p.getName() + ' title {"text":"' + baslik + '","color":"dark_purple","bold":true}');
        c.executeCommand('/title ' + p.getName() + ' subtitle {"text":"' + alt + '","color":"gray"}');
    }
    catch (err) {}
}

// Oyuncuyu (x,y,z) noktasına, verilen yöne bakarak ışınlar
function tpEt(c, p, x, y, z, yaw)
{
    c.executeCommand("/tp " + p.getName() + " " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2) + " " + yaw.toFixed(1) + " 0");
}

function bakisYaw(dx, dz)
{
    return Math.atan2(-dx, dz) * 180 / Math.PI;
}

// Bu noktada ayak ve kafa bloğu boş mu?
function bosMu(world, x, y, z)
{
    try
    {
        var bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);

        return world.getBlock(bx, by, bz).isAir() && world.getBlock(bx, by + 1, bz).isAir();
    }
    catch (err)
    {
        return false;
    }
}

function parcacik(p, ad, adet)
{
    try
    {
        var pos = p.getPosition();

        p.getWorld().spawnParticles(mappet.getParticleType(ad), true, pos.x, pos.y + 1, pos.z, adet, 0.4, 0.8, 0.4, 0.5);
    }
    catch (err) {}
}

function mesgulMu(c, uuid)
{
    return Number(c.getServer().getStates().getNumber("tk_mesgul_" + uuid)) > simdi();
}

// Seçilen oyuncu takasa uygun mu? Uygunsa "", değilse sebebini döndürür.
function hedefRedSebebi(c, h)
{
    if (AYAR.korumali.indexOf(lc(h.getName())) >= 0) return h.getName() + " takastan korunuyor.";
    if (h.getHp() <= 0) return h.getName() + " yaşamıyor.";
    if (h.getGameMode() === 3) return h.getName() + " spectator modunda.";
    if (mesgulMu(c, String(h.getUniqueId()))) return h.getName() + " zaten bir takasın içinde.";

    return "";
}

function secimiTemizle(st)
{
    st.reset("tk_1");
    st.reset("tk_1_ad");
    st.reset("tk_1_zaman");
}

// ---------------------------------------------------------------------
//  ANA FONKSİYON: kişi seçimi
// ---------------------------------------------------------------------
function main(c)
{
    try { ana(c); } catch (err) { hataGoster(c, "main", err); }
}

function ana(c)
{
    var p = c.getSubject();

    if (!oyuncuMu(p)) return;

    var st = p.getStates();

    if (AYAR.kullanicilar.length > 0 && AYAR.kullanicilar.indexOf(lc(p.getName())) < 0)
    {
        mesaj(p, "Bu scripti kullanamazsın.");

        return;
    }

    // Eğilerek: seçimi ve çalışan takası iptal et
    if (p.isSneaking())
    {
        st.add("tk_kimlik", 1);   // çalışan bir takas varsa bir sonraki tick'te kendini iptal eder
        secimiTemizle(st);
        mesaj(p, "Seçim ve çalışan takas iptal edildi.");

        return;
    }

    var u1 = String(st.getString("tk_1"));

    if (u1 !== "" && simdi() - Number(st.getNumber("tk_1_zaman")) > AYAR.secimSuresiSn * 1000)
    {
        secimiTemizle(st);
        u1 = "";
        mesaj(p, "İlk seçimin süresi doldu, baştan seç.");
    }

    var r = p.rayTrace(AYAR.menzil);

    if (!r.isEntity())
    {
        mesaj(p, "Bir oyuncuya bak (en fazla " + AYAR.menzil + " blok).");

        return;
    }

    var h = r.getEntity();

    if (!oyuncuMu(h)) { mesaj(p, "Baktığın şey bir oyuncu değil."); return; }

    var red = hedefRedSebebi(c, h);

    if (red !== "") { mesaj(p, red); return; }

    // --- 1. kişi ---
    if (u1 === "")
    {
        st.setString("tk_1", String(h.getUniqueId()));
        st.setString("tk_1_ad", String(h.getName()));
        st.setNumber("tk_1_zaman", simdi());
        mesaj(p, "1. kişi: §e" + h.getName() + "§f. Şimdi 2. kişiye bakıp scripti tekrar çalıştır.");

        return;
    }

    // --- 2. kişi ---
    var h1 = c.getServer().getEntity(u1);

    if (!oyuncuMu(h1))
    {
        secimiTemizle(st);
        mesaj(p, "İlk seçilen oyuncu artık çevrimiçi değil. Baştan seç.");

        return;
    }

    if (String(h1.getUniqueId()) === String(h.getUniqueId()))
    {
        mesaj(p, "Aynı kişiyi iki kez seçemezsin. 2. kişiye bak.");

        return;
    }

    if (h1.getDimension() !== h.getDimension())
    {
        mesaj(p, "İki oyuncu farklı dünyalarda, takas yapılamaz.");

        return;
    }

    var red1 = hedefRedSebebi(c, h1);

    if (red1 !== "")
    {
        secimiTemizle(st);
        mesaj(p, red1 + " Baştan seç.");

        return;
    }

    baslat(c, p, h1, h);
}

// ---------------------------------------------------------------------
//  TAKASI BAŞLAT
// ---------------------------------------------------------------------
function baslat(c, p, a, b)
{
    var st = p.getStates();
    var kimlik = Number(st.getNumber("tk_kimlik")) + 1;

    st.setNumber("tk_kimlik", kimlik);
    secimiTemizle(st);

    var u1 = String(a.getUniqueId());
    var u2 = String(b.getUniqueId());
    var sg = c.getServer().getStates();
    var bitis = simdi() + (AYAR.zorlaSn + AYAR.temasSn + 15) * 1000;

    sg.setNumber("tk_mesgul_" + u1, bitis);
    sg.setNumber("tk_mesgul_" + u2, bitis);

    var d = { op: String(p.getName()), kimlik: kimlik, u1: u1, u2: u2, tick: 0, temas: 0 };

    kilitle(c, a);
    kilitle(c, b);

    baslikGoster(c, a, "YAKALANDIN", "Hareket edemezsin");
    baslikGoster(c, b, "YAKALANDIN", "Hareket edemezsin");

    mesaj(p, "§e" + a.getName() + "§f ve §e" + b.getName() + "§f yakalandı, birbirine yaklaştırılıyor. Eğilerek çalıştırırsan iptal olur.");
    mesaj(a, "Yakalandın! §e" + b.getName() + "§f ile yaklaştırılıyorsun, hareket edemezsin.");
    mesaj(b, "Yakalandın! §e" + a.getName() + "§f ile yaklaştırılıyorsun, hareket edemezsin.");

    c.scheduleScript(1, function (ctx)
    {
        takasTick(ctx, d);
    });
}

// Süreç biterken (başarı ya da iptal) oyuncuları serbest bırakır
function serbest(c, d, metin)
{
    var sg = c.getServer().getStates();

    sg.reset("tk_mesgul_" + d.u1);
    sg.reset("tk_mesgul_" + d.u2);

    var liste = [c.getServer().getEntity(d.u1), c.getServer().getEntity(d.u2)];

    for (var i = 0; i < liste.length; i++)
    {
        if (!oyuncuMu(liste[i])) continue;   // çevrimdışı olan, girişte (takasGiris) serbest kalır

        kilitAc(c, liste[i]);

        if (metin !== "") mesaj(liste[i], metin);
    }

    if (metin !== "")
    {
        var op = c.getServer().getPlayer(d.op);

        if (op !== null && op !== undefined) mesaj(op, metin);
    }
}

// Birbirine doğru yürütme (her iki oyuncuya karşılıklı itme)
function cek(a, b, dx, dz, dxz)
{
    var gu = AYAR.yurumeGucu * Math.min(1, dxz / 3 + 0.3);
    var ux = dx / dxz;
    var uz = dz / dxz;

    a.addMotion(ux * gu, a.isOnGround() ? 0.06 : 0, uz * gu);
    b.addMotion(-ux * gu, b.isOnGround() ? 0.06 : 0, -uz * gu);
}

// ---------------------------------------------------------------------
//  ZORLA YAKLAŞTIRMA
// ---------------------------------------------------------------------
// Oyuncuları, boş bir noktada yan yana (aralarında temasMesafe'den az boşlukla)
// ışınlar. Uygun nokta bulunamazsa false döner.
function zorlaBulustur(c, a, b)
{
    var pa = a.getPosition();
    var pb = b.getPosition();
    var dx = pb.x - pa.x;
    var dz = pb.z - pa.z;
    var dxz = Math.sqrt(dx * dx + dz * dz);
    var ux = dxz > 0.05 ? dx / dxz : 1;
    var uz = dxz > 0.05 ? dz / dxz : 0;
    var yarim = AYAR.temasMesafe * 0.4;
    var dunya = a.getWorld();
    var adaylar = [
        { x: (pa.x + pb.x) / 2, y: Math.max(pa.y, pb.y), z: (pa.z + pb.z) / 2 },
        { x: pa.x, y: pa.y, z: pa.z },
        { x: pb.x, y: pb.y, z: pb.z }
    ];

    for (var i = 0; i < adaylar.length; i++)
    {
        var m = adaylar[i];
        var ax = m.x - ux * yarim, az = m.z - uz * yarim;
        var bx = m.x + ux * yarim, bz = m.z + uz * yarim;

        if (!bosMu(dunya, ax, m.y, az) || !bosMu(dunya, bx, m.y, bz)) continue;

        tpEt(c, a, ax, m.y, az, bakisYaw(ux, uz));
        tpEt(c, b, bx, m.y, bz, bakisYaw(-ux, -uz));

        return true;
    }

    return false;
}

// ---------------------------------------------------------------------
//  DÖNGÜ: yakalama + yaklaşma + yakınlık süresi
// ---------------------------------------------------------------------
function takasTick(c, d)
{
    try
    {
        var op = c.getServer().getPlayer(d.op);

        if (op === null || op === undefined) { serbest(c, d, "Takas iptal: işlemi başlatan oyundan çıktı."); return; }

        if (Number(op.getStates().getNumber("tk_kimlik")) !== d.kimlik) { serbest(c, d, "Takas iptal edildi."); return; }

        var a = c.getServer().getEntity(d.u1);
        var b = c.getServer().getEntity(d.u2);

        if (!oyuncuMu(a) || !oyuncuMu(b)) { serbest(c, d, "Takas iptal: oyunculardan biri çıktı."); return; }
        if (a.getHp() <= 0 || b.getHp() <= 0) { serbest(c, d, "Takas iptal: oyunculardan biri öldü."); return; }
        if (a.getDimension() !== b.getDimension()) { serbest(c, d, "Takas iptal: oyuncular farklı dünyaya geçti."); return; }

        d.tick++;

        var temasTick = AYAR.temasSn * 20;

        if (d.tick > (AYAR.zorlaSn + AYAR.temasSn + 10) * 20) { serbest(c, d, "Takas iptal: zaman aşımı."); return; }

        // Kilidi tazele (hareket edemesinler)
        if (AYAR.hareketKilidi && d.tick % 10 === 1)
        {
            efektleriYenile(a);
            efektleriYenile(b);
        }

        var pa = a.getPosition();
        var pb = b.getPosition();
        var dx = pb.x - pa.x;
        var dy = pb.y - pa.y;
        var dz = pb.z - pa.z;
        var dxz = Math.sqrt(dx * dx + dz * dz);

        // Yakınlık sayacı: aralarında 1 blok (temasMesafe) ya da daha az mesafe varsa işler
        if (dxz <= AYAR.temasMesafe && Math.abs(dy) <= 1.8) d.temas++;
        else if (dxz > AYAR.temasBirakma || Math.abs(dy) > 2.5) d.temas = 0;

        // Yakınlığın ilk anında oldukları yeri sabitle (kımıldayamasınlar)
        if (d.temas === 1)
        {
            d.pinA = { x: pa.x, y: pa.y, z: pa.z, yaw: bakisYaw(dx, dz) };
            d.pinB = { x: pb.x, y: pb.y, z: pb.z, yaw: bakisYaw(-dx, -dz) };
        }

        if (d.temas === 0)
        {
            // Henüz yeterince yakın değiller: yürüt, süre dolduysa ZORLA yaklaştır
            if (d.tick >= AYAR.zorlaSn * 20)
            {
                d.zorlaSay = (d.zorlaSay === undefined ? 0 : d.zorlaSay) + 1;

                if (d.zorlaSay > 3) { serbest(c, d, "Takas iptal: oyuncular bir araya getirilemedi."); return; }

                if (zorlaBulustur(c, a, b))
                {
                    mesaj(a, "Zorla yan yana getirildin!");
                    mesaj(b, "Zorla yan yana getirildin!");
                    c.scheduleScript(1, function (ctx) { takasTick(ctx, d); });

                    return;
                }

                serbest(c, d, "Takas iptal: oyuncuların buluşabileceği boş bir nokta bulunamadı.");

                return;
            }

            if (dxz > 0.05) cek(a, b, dx, dz, dxz);
        }
        else
        {
            // Yeterince yakınlar: yerlerinden kayarlarsa geri koy
            if (d.pinA !== undefined)
            {
                var ka = (pa.x - d.pinA.x) * (pa.x - d.pinA.x) + (pa.z - d.pinA.z) * (pa.z - d.pinA.z);
                var kb = (pb.x - d.pinB.x) * (pb.x - d.pinB.x) + (pb.z - d.pinB.z) * (pb.z - d.pinB.z);

                if (ka > 0.09) tpEt(c, a, d.pinA.x, d.pinA.y, d.pinA.z, d.pinA.yaw);
                if (kb > 0.09) tpEt(c, b, d.pinB.x, d.pinB.y, d.pinB.z, d.pinB.yaw);
            }

            // Geri sayım (3, 2, 1)
            if (d.temas % 20 === 1)
            {
                var kalan = Math.ceil((temasTick - d.temas) / 20);
                var yazi = "Takas: " + Math.max(1, Math.min(kalan, AYAR.temasSn)) + " sn";

                aksiyonBar(c, a, yazi);
                aksiyonBar(c, b, yazi);
            }
        }

        if (d.temas >= temasTick)
        {
            takasYap(a, b);
            parcacik(a, "portal", 40);
            parcacik(b, "portal", 40);
            serbest(c, d, "Takas tamamlandı! Envanter ve görünüm değişti.");

            return;
        }
    }
    catch (err)
    {
        hataGoster(c, "tick", err);
        serbest(c, d, "");

        return;
    }

    c.scheduleScript(1, function (ctx)
    {
        takasTick(ctx, d);
    });
}

// Oyuncu girişi tetikleyicisi: takas sırasında çıkıp kilitli kalan hızları sıfırlar
function takasGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (!oyuncuMu(p)) return;

        var uuid = String(p.getUniqueId());
        var sg = c.getServer().getStates();

        if (Number(sg.getNumber("tk_kilit_" + uuid)) === 1 && !mesgulMu(c, uuid)) kilitAc(c, p);
    }
    catch (err) { hataGoster(c, "giris", err); }
}

// ---------------------------------------------------------------------
//  TAKAS: envanter + morph
// ---------------------------------------------------------------------
function kopya(s)
{
    return (s === null || s === undefined || s.isEmpty()) ? null : s.copy();
}

function morphAl(p)
{
    try
    {
        var m = p.getMorph();

        if (m === null || m === undefined) return "";

        return String(mappet.toNBT(m).stringify());
    }
    catch (err)
    {
        return "";
    }
}

function morphVer(p, nbt)
{
    try
    {
        if (nbt !== "") p.setMorph(mappet.createMorph(nbt));
        else p.setMorph(null);
    }
    catch (err)
    {
        mappet.getLogger().error("takas morphVer: " + err);
    }
}

// Tüm slotların kopyasını alır. Oyuncu envanteri zırh/off-hand'i içermiyorsa
// (36 slot ya da daha az) onları ayrıca ekler.
function envanterAl(p)
{
    var inv = p.getInventory();
    var n = inv.size();
    var r = { slotlar: [], ekstra: null };

    for (var i = 0; i < n; i++) r.slotlar.push(kopya(inv.getStack(i)));

    if (n <= 36)
    {
        r.ekstra = {
            kask: kopya(p.getHelmet()), govde: kopya(p.getChestplate()), pantolon: kopya(p.getLeggings()),
            bot: kopya(p.getBoots()), sol: kopya(p.getOffItem())
        };
    }

    return r;
}

// Zırh / off-hand slotunu güvenle ayarlar (boşsa ve bos=true ise boşaltır)
function slotAyarla(p, metod, stack, bos)
{
    try
    {
        if (stack !== null) p[metod](stack);
        else if (bos) p[metod](mappet.createItem("minecraft:air"));
    }
    catch (err)
    {
        mappet.getLogger().error("takas slotAyarla (" + metod + "): " + err);
    }
}

function envanterVer(p, r, bos)
{
    var inv = p.getInventory();

    inv.clear();

    for (var i = 0; i < r.slotlar.length && i < inv.size(); i++)
    {
        if (r.slotlar[i] !== null) inv.setStack(i, r.slotlar[i]);
    }

    if (r.ekstra !== null)
    {
        slotAyarla(p, "setHelmet", r.ekstra.kask, bos);
        slotAyarla(p, "setChestplate", r.ekstra.govde, bos);
        slotAyarla(p, "setLeggings", r.ekstra.pantolon, bos);
        slotAyarla(p, "setBoots", r.ekstra.bot, bos);
        slotAyarla(p, "setOffItem", r.ekstra.sol, bos);
    }
}

function takasYap(a, b)
{
    // 1) Her şeyin kopyasını al (değişiklikten ÖNCE)
    var ea = envanterAl(a);
    var eb = envanterAl(b);
    var ma = morphAl(a);
    var mb = morphAl(b);

    try
    {
        // 2) Çapraz ver
        envanterVer(a, eb, true);
        envanterVer(b, ea, true);
        morphVer(a, mb);
        morphVer(b, ma);
    }
    catch (err)
    {
        // Bir şey ters giderse eski hâline getirmeyi dene (eşya kaybı olmasın)
        try
        {
            envanterVer(a, ea, true);
            envanterVer(b, eb, true);
            morphVer(a, ma);
            morphVer(b, mb);
        }
        catch (e2) {}

        throw err;
    }
}