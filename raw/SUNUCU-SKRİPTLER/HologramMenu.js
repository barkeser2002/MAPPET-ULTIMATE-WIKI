// ENS.js - Merged with Kalkan Fix
var CONFIG = {
    yetkili: ["Ezoic", "jasb", "Player2"],
    
    // Bölge koordinatları — kutunun iki köşesi
    kalkan_min: { x: -158, y: 69,  z: -330 },
    kalkan_max: { x: -84,  y: 157, z: -296 },
    
    // Sınıra bu kadar yaklaşınca it (blok)
    kalkan_sinir_mesafe: 2.0,
    
    // İtme gücü
    kalkan_itme_gucu: 25.0,
    
    // Kontrol aralığı (tick)
    kalkan_kontrol_interval: 1,
    
    kalkan_state: "ens_kalkan_aktif",
    kalkan_runid: "ens_kalkan_runid"
};

function spawnFx(world, name, x, y, z, count, dx, dy, dz, speed)
{
    var t = mappet.getParticleType(name);
    if (t) world.spawnParticles(t, true, x, y, z, count, dx, dy, dz, speed);
}

function yetkiliMi(e)
{
    try {
        var isim = e.getName();
        for (var i = 0; i < CONFIG.yetkili.length; i++)
            if (CONFIG.yetkili[i] === isim) return true;
    } catch(err) {}
    return false;
}

function main(c)
{
    var player = c.getSubject();
    if (!player || !player.isPlayer()) return;
    if (!yetkiliMi(player)) { player.send("§c[E.N.S.] Yetkisiz erisim!"); return; }

    var kalkanAktif = mappet.get(CONFIG.kalkan_state) ? true : false;

    var ui = mappet.createUI(c, "handler").background().notClosable();
    var panel = ui.graphics().id("panel");
    var click = ui.click().id("click");
    var kapat = ui.icon("close").id("kapat");

    panel.rxy(0.5, 0.5).wh(720, 430).anchor(0.5);
    click.rxy(0.5, 0.5).wh(720, 430).anchor(0.5);
    kapat.rx(0.5, 338).ry(0.5, -207).wh(20, 20).tooltip("Kapat", 1);

    cizPanel(panel, kalkanAktif);
    player.openUI(ui);
}

function cizPanel(panel, kalkanAktif)
{
    var W = 720;
    var H = 430;

    // Ana arka plan
    panel.rect(0, 0, W, H, 0xff020d1a);
    panel.gradient(0, 0, W, H, 0xff041428, 0xff020d1a);

    // Dış çerçeve
    panel.rect(0, 0, W, 3, 0xff00cfff);
    panel.rect(0, H-3, W, 3, 0xff00cfff);
    panel.rect(0, 0, 3, H, 0xff00cfff);
    panel.rect(W-3, 0, 3, H, 0xff00cfff);

    // Köşe parlamalar
    panel.rect(0, 0, 30, 3, 0xff00ffff);
    panel.rect(0, 0, 3, 30, 0xff00ffff);
    panel.rect(W-30, 0, 30, 3, 0xff00ffff);
    panel.rect(W-3, 0, 3, 30, 0xff00ffff);
    panel.rect(0, H-3, 30, 3, 0xff00ffff);
    panel.rect(0, H-30, 3, 30, 0xff00ffff);
    panel.rect(W-30, H-3, 30, 3, 0xff00ffff);
    panel.rect(W-3, H-30, 3, 30, 0xff00ffff);

    // Üst başlık barı
    panel.rect(3, 3, W-6, 58, 0xff030f1e);
    panel.rect(3, 60, W-6, 2, 0xff00cfff);

    // Başlık yazıları
    panel.text("E.N.S.", W/2, 8, 0xff00ffff, 0.5, 0.0);
    panel.text("EZOIC NANO SECURITY SYSTEMS", W/2, 24, 0xff4ab8d8, 0.5, 0.0);
    panel.text("SECURITY MANAGEMENT PANEL  v3.7", W/2, 40, 0xff2a7a9a, 0.5, 0.0);

    // Sağ üst sistem bilgisi
    panel.text("SYS: OPERATIONAL", W-10, 8, 0xff2a7a9a, 1.0, 0.0);
    panel.text("NODE: ENS-PRIME", W-10, 22, 0xff2a7a9a, 1.0, 0.0);

    // Ayırıcı çizgi butonlar/alt panel arası
    panel.rect(3, 332, W-6, 2, 0xff005a7a);

    // === 6 BUTON KUTUSU ===
    var btnW = 108;
    var btnH = 265;
    var btnY = 65;
    var gap = 8;
    var startX = 8;

    var butonlar = [
        { label1: "COMPANY",    label2: "LOCKDOWN",   renk: 0xffff3333, bg: 0xff1a0505 },
        { label1: "ACTIVATE",   label2: "SHIELD",     renk: 0xff00ff88, bg: 0xff051a0a },
        { label1: "CALL",       label2: "GUARD",      renk: 0xff00cfff, bg: 0xff05101a },
        { label1: "COMPANY",    label2: "UNLOCKDOWN", renk: 0xff88ff44, bg: 0xff0a1a05 },
        { label1: "DEACTIVATE", label2: "SHIELD",     renk: 0xffffaa00, bg: 0xff1a1005 },
        { label1: "UNCALL",     label2: "GUARD",      renk: 0xff888888, bg: 0xff0f0f0f }
    ];

    for (var i = 0; i < 6; i++)
    {
        var b = butonlar[i];
        var bx = startX + i * (btnW + gap);
        var by = btnY;

        // Arka plan
        panel.rect(bx, by, btnW, btnH, b.bg);
        panel.gradient(bx, by, btnW, btnH/2, 0xff020a12, b.bg);

        // Çerçeve
        panel.rect(bx, by, btnW, 2, b.renk);
        panel.rect(bx, by+btnH-2, btnW, 2, b.renk);
        panel.rect(bx, by, 2, btnH, b.renk);
        panel.rect(bx+btnW-2, by, 2, btnH, b.renk);

        // Köşe süslemeleri
        panel.rect(bx, by, 12, 2, 0xffffffff);
        panel.rect(bx, by, 2, 12, 0xffffffff);
        panel.rect(bx+btnW-12, by, 12, 2, 0xffffffff);
        panel.rect(bx+btnW-2, by, 2, 12, 0xffffffff);
        panel.rect(bx, by+btnH-2, 12, 2, 0xffffffff);
        panel.rect(bx, by+btnH-12, 2, 12, 0xffffffff);
        panel.rect(bx+btnW-12, by+btnH-2, 12, 2, 0xffffffff);
        panel.rect(bx+btnW-2, by+btnH-12, 2, 12, 0xffffffff);

        // İkon kutusu (üstte)
        panel.rect(bx+18, by+12, 72, 72, 0xff010810);
        panel.rect(bx+18, by+12, 72, 2, b.renk);
        panel.rect(bx+18, by+12, 2, 72, b.renk);
        panel.rect(bx+88, by+12, 2, 72, b.renk);
        panel.rect(bx+18, by+82, 72, 2, b.renk);

        // İkon köşe süslemeleri
        panel.rect(bx+18, by+12, 8, 2, 0xffffffff);
        panel.rect(bx+18, by+12, 2, 8, 0xffffffff);
        panel.rect(bx+82, by+12, 8, 2, 0xffffffff);
        panel.rect(bx+88, by+12, 2, 8, 0xffffffff);
        panel.rect(bx+18, by+82, 8, 2, 0xffffffff);
        panel.rect(bx+18, by+76, 2, 8, 0xffffffff);
        panel.rect(bx+82, by+82, 8, 2, 0xffffffff);
        panel.rect(bx+88, by+76, 2, 8, 0xffffffff);

        // Buton etiketleri
        panel.text(b.label1, bx + btnW/2, by + 92, b.renk, 0.5, 0.0);
        panel.text(b.label2, bx + btnW/2, by + 106, b.renk, 0.5, 0.0);

        // Ayırıcı
        panel.rect(bx+10, by+122, btnW-20, 1, b.renk);

        // Alt bilgiler
        panel.text("STATUS: READY", bx + btnW/2, by + 130, 0xff2a7a9a, 0.5, 0.0);
        panel.text("CLEARANCE: A7", bx + btnW/2, by + 144, 0xff2a5a6a, 0.5, 0.0);

        panel.rect(bx+10, by+158, btnW-20, 1, 0xff003344);

        // Nabız çizgisi
        for (var p = 0; p < 6; p++)
        {
            var nh = (p % 2 === 0) ? 10 : 4;
            panel.rect(bx+14 + p*14, by+165, 8, nh, 0xff003355);
        }

        // HOVER alanı göstergesi (alt kısım)
        panel.rect(bx+4, by+btnH-30, btnW-8, 22, 0xff010810);
        panel.text("[ EXECUTE ]", bx + btnW/2, by+btnH-24, b.renk, 0.5, 0.0);
    }

    // === ALT 3 BİLGİ PANELİ ===
    var altY = 340;
    var altH = 82;
    var altW = 218;

    // Sol — Security Status
    panel.rect(8, altY, altW, altH, 0xff030f1e);
    panel.rect(8, altY, altW, 2, 0xff005a7a);
    panel.rect(8, altY, 2, altH, 0xff005a7a);
    panel.rect(8+altW, altY, 2, altH, 0xff005a7a);
    panel.rect(8, altY+altH-2, altW, 2, 0xff005a7a);
    panel.text("SECURITY STATUS", 8+altW/2, altY+7, 0xff4ab8d8, 0.5, 0.0);
    panel.rect(18, altY+20, altW-20, 1, 0xff005a7a);
    panel.text("SHIELD:", 18, altY+26, 0xff2a7a9a, 0.0, 0.0);
    panel.text(kalkanAktif ? "ACTIVE" : "OFFLINE", 90, altY+26, kalkanAktif ? 0xff00ff88 : 0xffff4444, 0.0, 0.0);
    panel.text("SYSTEM:", 18, altY+42, 0xff2a7a9a, 0.0, 0.0);
    panel.text("ONLINE", 90, altY+42, 0xff00ff88, 0.0, 0.0);
    panel.text("CLEARANCE:", 18, altY+58, 0xff2a7a9a, 0.0, 0.0);
    panel.text("ALPHA-7", 90, altY+58, 0xffffcc00, 0.0, 0.0);

    // Orta — ENS Corp
    panel.rect(252, altY, altW, altH, 0xff030f1e);
    panel.rect(252, altY, altW, 2, 0xff005a7a);
    panel.rect(252, altY, 2, altH, 0xff005a7a);
    panel.rect(252+altW, altY, 2, altH, 0xff005a7a);
    panel.rect(252, altY+altH-2, altW, 2, 0xff005a7a);
    panel.text("ENS CORPORATION", 252+altW/2, altY+7, 0xff4ab8d8, 0.5, 0.0);
    panel.rect(262, altY+20, altW-20, 1, 0xff005a7a);
    panel.text("NANO-TECH & BIO-WEAPON DIVISION", 252+altW/2, altY+28, 0xff2a7a9a, 0.5, 0.0);
    panel.text("AUTHORIZED PERSONNEL ONLY", 252+altW/2, altY+44, 0xffff4444, 0.5, 0.0);
    panel.text("ALL ACTIVITIES MONITORED", 252+altW/2, altY+58, 0xff884400, 0.5, 0.0);

    // Sağ — Network Status
    panel.rect(494, altY, altW, altH, 0xff030f1e);
    panel.rect(494, altY, altW, 2, 0xff005a7a);
    panel.rect(494, altY, 2, altH, 0xff005a7a);
    panel.rect(494+altW, altY, 2, altH, 0xff005a7a);
    panel.rect(494, altY+altH-2, altW, 2, 0xff005a7a);
    panel.text("NETWORK STATUS", 494+altW/2, altY+7, 0xff4ab8d8, 0.5, 0.0);
    panel.rect(504, altY+20, altW-20, 1, 0xff005a7a);
    panel.text("CONNECTION:", 504, altY+26, 0xff2a7a9a, 0.0, 0.0);
    panel.text("SECURED", 610, altY+26, 0xff00ff88, 0.0, 0.0);
    panel.text("PROTOCOL:", 504, altY+42, 0xff2a7a9a, 0.0, 0.0);
    panel.text("AES-512", 610, altY+42, 0xffffcc00, 0.0, 0.0);
    panel.text("THREAT LEVEL:", 504, altY+58, 0xff2a7a9a, 0.0, 0.0);
    panel.text("LOW", 610, altY+58, 0xff00ff88, 0.0, 0.0);
}

function handler(c)
{
    var player = c.getSubject();
    if (!player || !yetkiliMi(player)) return;

    var ctx = player.getUIContext();
    if (!ctx || ctx.isClosed()) return;

    var last = ctx.getLast();

    if (last === "kapat") { player.closeUI(); return; }

    if (last === "click")
    {
        var data = ctx.getData();
        var list = data.getList("click");
        var mx = Math.floor(list.getFloat(0));
        var my = Math.floor(list.getFloat(1));

        // Buton tıklama alanları — her butonun x aralığı
        var btnW = 108;
        var btnH = 265;
        var btnY = 65;
        var gap = 8;
        var startX = 8;

        for (var i = 0; i < 6; i++)
        {
            var bx = startX + i * (btnW + gap);
            if (mx >= bx && mx <= bx + btnW && my >= btnY && my <= btnY + btnH)
            {
                tiklandi(c, player, i);
                return;
            }
        }
    }
}

function tiklandi(c, player, idx)
{
    if (idx === 0) // Company Lockdown
    {
        player.closeUI();
        c.executeCommand("mp event trigger " + player.getName() + " LockDown");
        player.send("§c§l[E.N.S.] COMPANY LOCKDOWN aktif!");
    }
    else if (idx === 1) // Activate Shield
    {
        player.closeUI();
        kalkanAktifEt(c, player);
    }
    else if (idx === 2) // Call Guard
    {
        player.closeUI();
        c.executeCommand("mp event trigger " + player.getName() + " CallGuard");
        player.send("§b§l[E.N.S.] Güvenlik birimleri çağrıldı!");
    }
    else if (idx === 3) // Company Unlockdown
    {
        player.closeUI();
        c.executeCommand("mp event trigger " + player.getName() + " UnLockDown");
        player.send("§a§l[E.N.S.] LOCKDOWN kaldırıldı!");
    }
    else if (idx === 4) // Deactivate Shield
    {
        player.closeUI();
        kalkanKapat(c, player);
    }
    else if (idx === 5) // Uncall Guard
    {
        player.closeUI();
        c.executeCommand("mp event trigger " + player.getName() + " UnCallGuard");
        player.send("§7§l[E.N.S.] Güvenlik birimleri geri çekildi!");
    }
}

function kalkanAktifEt(c, player)
{
    if (mappet.get(CONFIG.kalkan_state))
    {
        player.send("§e§l[E.N.S.] Kalkan zaten aktif!");
        return;
    }

    var runId = new Date().getTime();
    mappet.set(CONFIG.kalkan_state, true);
    mappet.set(CONFIG.kalkan_runid, runId);
    player.send("§a§l[E.N.S.] Bölge koruma kalkanı aktif!");

    var minX = Math.min(CONFIG.kalkan_min.x, CONFIG.kalkan_max.x);
    var maxX = Math.max(CONFIG.kalkan_min.x, CONFIG.kalkan_max.x);
    var minY = Math.min(CONFIG.kalkan_min.y, CONFIG.kalkan_max.y);
    var maxY = Math.max(CONFIG.kalkan_min.y, CONFIG.kalkan_max.y);
    var minZ = Math.min(CONFIG.kalkan_min.z, CONFIG.kalkan_max.z);
    var maxZ = Math.max(CONFIG.kalkan_min.z, CONFIG.kalkan_max.z);

    var cx = (minX+maxX)/2;
    var cy = (minY+maxY)/2;
    var cz = (minZ+maxZ)/2;
    var rx = (maxX-minX)/2;
    var ry = (maxY-minY)/2;
    var rz = (maxZ-minZ)/2;

    // tarama yarıçapı — bölgenin en geniş köşegeni + biraz fazla
    var taramaR = Math.sqrt(rx*rx + ry*ry + rz*rz) + CONFIG.kalkan_sinir_mesafe + 5;

    var S = CONFIG.kalkan_sinir_mesafe;
    var G = CONFIG.kalkan_itme_gucu;

    function kalkanLoop(ctx)
    {
        if (!mappet.get(CONFIG.kalkan_state)) return;
        if (Number(mappet.get(CONFIG.kalkan_runid)) !== Number(runId)) return;

        var world = ctx.getWorld();

        // --- Yüzey partikülleri (Karesel/Grid Görünümü) ---
        var step = 5;
        // X-Y yüzeyleri
        for (var px = minX; px <= maxX; px += step) {
            for (var py = minY; py <= maxY; py += step) {
                spawnFx(world, "happyVillager", px, py, minZ, 1, 0, 0, 0, 0);
                spawnFx(world, "happyVillager", px, py, maxZ, 1, 0, 0, 0, 0);
            }
        }
        // Z-Y yüzeyleri
        for (var pz = minZ; pz <= maxZ; pz += step) {
            for (var py = minY; py <= maxY; py += step) {
                spawnFx(world, "happyVillager", minX, py, pz, 1, 0, 0, 0, 0);
                spawnFx(world, "happyVillager", maxX, py, pz, 1, 0, 0, 0, 0);
            }
        }
        // Tavan ve Taban (X-Z)
        for (var px = minX; px <= maxX; px += step) {
            for (var pz = minZ; pz <= maxZ; pz += step) {
                spawnFx(world, "happyVillager", px, minY, pz, 1, 0, 0, 0, 0);
                spawnFx(world, "happyVillager", px, maxY, pz, 1, 0, 0, 0, 0);
            }
        }

        // --- Entity kontrolü ---
        var entities = world.getEntities(cx, cy, cz, taramaR);

        for (var i = 0; i < entities.size(); i++)
        {
            var e = entities.get(i);
            if (!e || !e.isLivingBase()) continue;
            if (yetkiliMi(e)) continue;

            var ep = e.getPosition();
            var ex = ep.x;
            var ey = ep.y;
            var ez = ep.z;

            // Entity kutunun içinde veya sınıra yakın mı?
            // Her eksen için sınıra olan en yakın mesafeyi bul
            var içerde = (ex >= minX && ex <= maxX && ey >= minY && ey <= maxY && ez >= minZ && ez <= maxZ);

            // X ekseninde sınıra mesafe
            var distXMin = ex - minX;  // sol duvara mesafe
            var distXMax = maxX - ex;  // sağ duvara mesafe
            // Y ekseninde
            var distYMin = ey - minY;
            var distYMax = maxY - ey;
            // Z ekseninde
            var distZMin = ez - minZ;
            var distZMax = maxZ - ez;

            var pushX = 0, pushY = 0, pushZ = 0;
            var itilmeli = false;

            if (içerde)
            {
                // İçerdeyse en yakın duvara doğru it
                var md = Math.min(distXMin, distXMax, distYMin, distYMax, distZMin, distZMax);
                if (md === distXMin)      { pushX = -G; }
                else if (md === distXMax) { pushX =  G; }
                else if (md === distYMin) { pushY = -G; }
                else if (md === distYMax) { pushY =  G; }
                else if (md === distZMin) { pushZ = -G; }
                else                      { pushZ =  G; }
                itilmeli = true;
            }
            else
            {
                // Dışarıdaysa — sınıra S kadar yakınsa it
                // X duvarları
                if (ey >= minY && ey <= maxY && ez >= minZ && ez <= maxZ)
                {
                    if (distXMin >= 0 && distXMin < S) { pushX = -G * (1 - distXMin/S); itilmeli = true; }
                    else if (distXMax >= 0 && distXMax < S) { pushX = G * (1 - distXMax/S); itilmeli = true; }
                }
                // Z duvarları
                if (ey >= minY && ey <= maxY && ex >= minX && ex <= maxX)
                {
                    if (distZMin >= 0 && distZMin < S) { pushZ = -G * (1 - distZMin/S); itilmeli = true; }
                    else if (distZMax >= 0 && distZMax < S) { pushZ = G * (1 - distZMax/S); itilmeli = true; }
                }
                // Y duvarları (tavan/taban)
                if (ex >= minX && ex <= maxX && ez >= minZ && ez <= maxZ)
                {
                    if (distYMin >= 0 && distYMin < S) { pushY = -G * (1 - distYMin/S); itilmeli = true; }
                    else if (distYMax >= 0 && distYMax < S) { pushY = G * (1 - distYMax/S); itilmeli = true; }
                }

                // Köşe/kenar durumu — XZ köşeleri
                if (ey >= minY && ey <= maxY)
                {
                    var nearX = (distXMin < distXMax) ? distXMin : -distXMax;
                    var nearZ = (distZMin < distZMax) ? distZMin : -distZMax;
                    var absNX = Math.abs(nearX);
                    var absNZ = Math.abs(nearZ);

                    if (absNX < S && absNZ < S && absNX > 0 && absNZ > 0)
                    {
                        pushX = (nearX < 0 ? -1 : 1) * G * (1 - absNX/S) * -1;
                        pushZ = (nearZ < 0 ? -1 : 1) * G * (1 - absNZ/S) * -1;
                        itilmeli = true;
                    }
                }
            }

            if (itilmeli)
            {
                var pX = pushX * 0.2; // 25 * 0.2 = 5 motion
                var pY = pushY * 0.2;
                var pZ = pushZ * 0.2;
                
                // Yukarı fırlatmayı biraz güçlendir
                if (Math.abs(pY) < 0.5) pY = 0.5;

                try {
                    // Mevcut hızı ezip tam gücünde şiddetle fırlatır
                    e.setMotion(pX, pY, pZ);
                } catch(err) {
                    // Eğer setMotion apide yoksa (eski sürümler için) eklenti olarak ekle
                    e.addMotion(pX, pY, pZ);
                }

                // Kalkan efekti
                spawnFx(world, "hugeexplosion", ex, ey+1, ez, 2, 0.3, 0.3, 0.3, 0.1);
                spawnFx(world, "endRod", ex, ey+1, ez, 5, 0.3, 0.5, 0.3, 0.2);
                world.playSound("minecraft:block.glass.break", ex, ey, ez, 1.0, 0.8);
            }
        }

        ctx.scheduleScript(CONFIG.kalkan_kontrol_interval, kalkanLoop);
    }

    c.scheduleScript(CONFIG.kalkan_kontrol_interval, kalkanLoop);
}

function kalkanKapat(c, player)
{
    if (!mappet.get(CONFIG.kalkan_state))
    {
        player.send("§e§l[E.N.S.] Kalkan zaten kapalı!");
        return;
    }
    mappet.set(CONFIG.kalkan_state, false);
    mappet.set(CONFIG.kalkan_runid, 0);
    player.send("§c§l[E.N.S.] Bölge koruma kalkanı kapatıldı!");
}