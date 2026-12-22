// ==========================================
// Envanter Çalma Scripti (v1)
// Mappet 0.9 / Minecraft 1.12.2
// ==========================================
//
// KURULUM: Bu scripti bir item'e / tuşa / komuta bağlayın, fonksiyon adı "main".
// (UI içindeki tıklamaları "handler" fonksiyonu işler - aynı dosyada, ekstra
// bir şey bağlamanız gerekmez.)
//
// KULLANIM:
// 1) Bir oyuncuya bakın (en fazla 20 blok) ve scripti çalıştırın.
// 2) Hedefin envanteri açılır: ana envanter, hotbar, zırh ve off-hand.
// 3) Bir item'e tıklayın (altta "Seçili" yazısı güncellenir), sonra "Çal!"
//    butonuna basın - item hedefin envanterinden alınıp size verilir.
//
// Kullanılan her API çağrısı Mappet dokümanındaki imzalarla doğrulandı:
// rayTrace/isEntity/getEntity, getInventory/size/getStack/removeStack,
// createUI(c, "handler"), item(stack), click(), button(), graphics(),
// getUIContext().getLast()/get(id)/isClosed(), openUI, giveItem(stack, sound, drop).

var MAKS_MESAFE = 20;   // bakılan oyuncuya en fazla kaç blok
var SLOT_BOYUT  = 24;
var SLOT_ARALIK = 26;
var IZGARA_X    = -117; // 9 sütun * 26 = 234 piksel, ortalamak için
var IZGARA_Y    = -110;

// --- Slot index -> ekranda konum (piksel, ekran ortasına göre) ---
function slotKonum(i)
{
    var sutun, satir, ekY;

    if (i >= 9 && i <= 35)        // ana envanter (3 satır)
    {
        sutun = (i - 9) % 9;
        satir = Math.floor((i - 9) / 9);
        ekY = IZGARA_Y + satir * SLOT_ARALIK;
    }
    else if (i >= 0 && i <= 8)    // hotbar (altında küçük boşlukla)
    {
        sutun = i;
        ekY = IZGARA_Y + 3 * SLOT_ARALIK + 8;
    }
    else                          // zırh + off-hand (36 ve üstü)
    {
        sutun = i - 36;
        ekY = IZGARA_Y + 4 * SLOT_ARALIK + 16;
    }

    return { x: IZGARA_X + sutun * SLOT_ARALIK, y: ekY };
}

function esyaAdi(stack)
{
    var ad = stack.getDisplayName();

    if (!ad)
    {
        ad = stack.getItem().getId();
    }

    return ad + " x" + stack.getCount();
}

// --- Script çalıştırıldığında ---
function main(c)
{
    var hirsiz = c.getSubject();

    if (!hirsiz || !hirsiz.isPlayer())
    {
        return;
    }

    var hedef = null;

    try
    {
        var ray = hirsiz.rayTrace(MAKS_MESAFE);

        if (ray && ray.isEntity())
        {
            var e = ray.getEntity();

            if (e && e.isPlayer() && !e.isSame(hirsiz))
            {
                hedef = e;
            }
        }
    }
    catch (err)
    {
        mappet.getLogger().error("envanter_cal main (rayTrace) hata: " + err);
    }

    if (!hedef)
    {
        hirsiz.send("§c[Envanter] " + MAKS_MESAFE + " blok içinde baktığın bir oyuncu yok.");
        return;
    }

    var envanter = hedef.getInventory();
    var ui = mappet.createUI(c, "handler").background();

    var baslik = ui.label(hedef.getName() + " - Envanter");
    baslik.rx(0.5, IZGARA_X).ry(0.5, IZGARA_Y - 25).wh(9 * SLOT_ARALIK, 20);
    baslik.labelAnchor(0.5, 0.5);

    // Seçili slotu vurgulamak için arka plan katmanı (en altta)
    var vurgu = ui.graphics().id("vurgu");
    vurgu.rx(0.5, IZGARA_X).ry(0.5, IZGARA_Y).wh(9 * SLOT_ARALIK, 160);

    var n = envanter.size();

    // Önce item ikonları (altta), sonra tıklama alanları (üstte)
    for (var i = 0; i < n; i++)
    {
        var st = envanter.getStack(i);

        if (!st || st.isEmpty())
        {
            continue;
        }

        var k = slotKonum(i);
        var ikon = ui.item(st).id("i" + i);

        ikon.rx(0.5, k.x).ry(0.5, k.y).wh(SLOT_BOYUT, SLOT_BOYUT);
        ikon.enabled(false); // ikona tıklanınca eşya seçici açılmasın
    }

    for (var j = 0; j < n; j++)
    {
        var st2 = envanter.getStack(j);

        if (!st2 || st2.isEmpty())
        {
            continue;
        }

        var k2 = slotKonum(j);
        var tik = ui.click().id("s" + j);

        tik.rx(0.5, k2.x).ry(0.5, k2.y).wh(SLOT_BOYUT, SLOT_BOYUT);
        tik.tooltip(esyaAdi(st2));
    }

    var secili = ui.label("Seçili: -").id("secili");
    secili.rx(0.5, IZGARA_X).ry(0.5, IZGARA_Y + 4 * SLOT_ARALIK + 16 + SLOT_ARALIK + 8).wh(9 * SLOT_ARALIK, 20);
    secili.labelAnchor(0.5, 0.5);

    var cal = ui.button("Çal!").id("cal");
    cal.rx(0.5, -60).ry(0.5, IZGARA_Y + 4 * SLOT_ARALIK + 16 + SLOT_ARALIK + 34).wh(120, 20);

    // Hedefi ve seçimi hırsızın state'ine kaydet (handler buradan okuyacak)
    var durum = hirsiz.getStates();

    durum.setString("envcal_hedef", hedef.getName());
    durum.setNumber("envcal_slot", -1);

    hirsiz.openUI(ui);
}

// --- UI içindeki tıklamaları işler ---
function handler(c)
{
    var hirsiz = c.getSubject();
    var ctx = hirsiz.getUIContext();
    var durum = hirsiz.getStates();

    if (ctx.isClosed())
    {
        durum.reset("envcal_hedef");
        durum.reset("envcal_slot");
        return;
    }

    var son = ctx.getLast();

    if (!son)
    {
        return;
    }

    var hedefAdi = durum.getString("envcal_hedef");
    var hedef = hedefAdi ? c.getServer().getPlayer(hedefAdi) : null;

    // --- Bir slota tıklandı: seç ---
    if (son.charAt(0) === "s" && son !== "secili")
    {
        var slot = parseInt(son.substring(1), 10);

        if (isNaN(slot) || !hedef)
        {
            return;
        }

        var st = hedef.getInventory().getStack(slot);

        if (!st || st.isEmpty())
        {
            ctx.get("secili").label("Seçili: - (slot artık boş)");
            durum.setNumber("envcal_slot", -1);
            return;
        }

        durum.setNumber("envcal_slot", slot);
        ctx.get("secili").label("Seçili: " + esyaAdi(st));

        // Vurgu çerçevesi (en iyi çaba - yenilenmezse yukarıdaki yazı yine doğru)
        try
        {
            var k = slotKonum(slot);
            var g = ctx.get("vurgu");

            g.removeAll();
            g.rect(k.x - IZGARA_X - 1, k.y - IZGARA_Y - 1, SLOT_BOYUT + 2, SLOT_BOYUT + 2, 0xaaffdd00);
        }
        catch (err)
        {
            mappet.getLogger().error("envanter_cal vurgu hata: " + err);
        }

        return;
    }

    // --- "Çal!" butonu ---
    if (son === "cal")
    {
        var secilen = durum.getNumber("envcal_slot");

        if (secilen < 0)
        {
            hirsiz.send("§e[Envanter] Önce bir item seç.");
            return;
        }

        if (!hedef)
        {
            hirsiz.send("§c[Envanter] " + hedefAdi + " çevrimdışı.");
            return;
        }

        try
        {
            var envanter = hedef.getInventory();
            var mevcut = envanter.getStack(secilen);

            if (!mevcut || mevcut.isEmpty())
            {
                hirsiz.send("§c[Envanter] Bu slot artık boş.");
                return;
            }

            var alinan = envanter.removeStack(secilen);

            // sesli, envanter doluysa yere düşür
            hirsiz.giveItem(alinan, true, true);

            hirsiz.send("§a[Envanter] " + esyaAdi(alinan) + " çalındı!");

            // UI'dan kalemi kaldır
            ctx.get("i" + secilen).visible(false);
            ctx.get("s" + secilen).visible(false);
            ctx.get("secili").label("Seçili: -");

            try
            {
                ctx.get("vurgu").removeAll();
            }
            catch (err2) { /* yoksay */ }

            durum.setNumber("envcal_slot", -1);
        }
        catch (err3)
        {
            mappet.getLogger().error("envanter_cal cal hata: " + err3);
            hirsiz.send("§c[Envanter] Çalma sırasında hata oluştu (sunucu loguna bakın).");
        }
    }
}