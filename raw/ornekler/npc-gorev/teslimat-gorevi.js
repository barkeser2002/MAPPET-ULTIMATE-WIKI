/*
 * teslimat-gorevi.js
 * Bir NPC'den alınan mektubu süresi dolmadan başka bir NPC'ye götürme görevi.
 *
 * Bağlama:
 *   Gönderen NPC'nin NPC etkileşim tetikleyicisi -> fonksiyon "gonderen"
 *   Alıcı NPC'nin NPC etkileşim tetikleyicisi    -> fonksiyon "alici"
 */

var GONDEREN = "Postacı Şükrü";
var ALICI = "Fener Bekçisi";
var SURE_SN = 300;
var BEKLEME_SN = 600;                   // iki teslimat arasındaki süre
var ODUL = { esya: "minecraft:emerald", az: 2, cok: 6 };    // ne kadar erken, o kadar çok

function gonderen(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var st = p.getStates();
    var bitis = st.getNumber("teslimat.bitis");

    if (bitis > Date.now())
    {
        soyle(p, GONDEREN, mektupYeri(p) >= 0 ? "Hâlâ burada mısın? Süren işliyor!" : "Mektubu kaybettin mi?! Eyvah...");
        return;
    }

    if (bitis > 0)
    {
        basarisiz(p);
        soyle(p, GONDEREN, "Geç kaldın. Mektubu geri ver.");
        return;
    }

    if (st.getNumber("teslimat.bekle") > Date.now())
    {
        soyle(p, GONDEREN, "Şimdilik gidecek mektup yok.");
        return;
    }

    var kod = "m" + Math.floor(Math.random() * 1000000);
    var mektup = mappet.createItem("minecraft:paper");

    mektup.setDisplayName("§eMühürlü Mektup");
    mektup.addLore("§7Alıcı: " + ALICI);

    var veri = mektup.getData();

    veri.setString("teslimat", kod);                        // adı aynı olan başka kâğıt kabul edilmez
    mektup.setData(veri);

    st.setString("teslimat.kod", kod);
    st.setNumber("teslimat.bitis", Date.now() + SURE_SN * 1000);
    p.giveItem(mektup, true, true);
    soyle(p, GONDEREN, "Bu mektup acele. Götüreceğin kişi: " + ALICI + ". " + Math.floor(SURE_SN / 60) + " dakikan var, koş!");
}

function alici(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var st = p.getStates();
    var bitis = st.getNumber("teslimat.bitis");

    if (bitis === 0) { soyle(p, ALICI, "Şehirden haber bekliyorum, bir postacı gelecekti."); return; }

    if (bitis < Date.now())
    {
        basarisiz(p);
        soyle(p, ALICI, "Artık çok geç, gemi kalktı...");
        return;
    }

    var yer = mektupYeri(p);

    if (yer < 0) { soyle(p, ALICI, "Mektup nerede? Üstünü ara."); return; }

    var oran = (bitis - Date.now()) / (SURE_SN * 1000);     // kalan sürenin oranı
    var adet = ODUL.az + Math.round((ODUL.cok - ODUL.az) * oran);

    p.getInventory().removeStack(yer);
    temizle(st);
    st.add("teslimat.sayi", 1);

    p.giveItem(mappet.createItem(ODUL.esya, adet), true, true);
    p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    soyle(p, ALICI, oran > 0.5 ? "Bu ne hız! Al, fazlasıyla hak ettin." : "Tam vaktinde. Sağ olasın.");
}

function basarisiz(p)
{
    var yer = mektupYeri(p);

    if (yer >= 0) p.getInventory().removeStack(yer);

    temizle(p.getStates());
}

function temizle(st)
{
    st.reset("teslimat.kod");
    st.reset("teslimat.bitis");
    st.setNumber("teslimat.bekle", Date.now() + BEKLEME_SN * 1000);
}

// Oyuncunun kendi mektubunun envanterdeki yeri, yoksa -1
function mektupYeri(p)
{
    var kod = String(p.getStates().getString("teslimat.kod"));
    var env = p.getInventory();

    for (var i = 0; kod && i < env.size(); i++)
    {
        var y = env.getStack(i);

        if (!y.isEmpty() && y.hasData() && String(y.getData().getString("teslimat")) === kod) return i;
    }

    return -1;
}

function soyle(p, ad, metin)
{
    p.send("§6[" + ad + "] §f" + metin);
}
