// kargo-meslegi.js: depodan paket al, adrese süresinde götür, mesafeye göre kazan
// Tetikleyiciler: tetik bloğu ya da NPC (depo) -> main, player_chat -> teslim (!teslim, !kargo-birak)

var PARA = "rp_para";
var METRE_UCRETI = 0.8;            // blok başına TL
var HIZ = 4;                       // süre hesabı: saniyede kaç blok gidilebilir
var EK_SURE_SN = 30, YARICAP = 6;

var ADRESLER = [
    { ad: "Liman Ambarı",    x: 420,  y: 64, z: -80 },
    { ad: "Dağ Köyü",        x: -350, y: 92, z: 610 },
    { ad: "Belediye Binası", x: 35,   y: 70, z: 210 }
];

function uzaklik(p, a)
{
    var pos = p.getPosition(), dx = a.x - pos.x, dz = a.z - pos.z;

    return Math.sqrt(dx * dx + dz * dz);
}

function isOku(p)
{
    try { return JSON.parse(String(p.getStates().getString("rp_kargo")) || "null"); }
    catch (e) { return null; }
}

function main(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var eski = isOku(p);

    // Süresi dolmuş eski paket (oyuncu yokken dolduysa silinmemiş olur) yeni işi engellemesin
    if (eski && Date.now() <= eski.bitis) { p.send("§cÖnce elindeki paketi teslim et. Vazgeçmek için: §f!kargo-birak"); return; }

    var a = ADRESLER[Math.floor(Math.random() * ADRESLER.length)], yol = uzaklik(p, a);

    var is = {
        ad: a.ad, x: a.x, y: a.y, z: a.z, boyut: p.getDimension(),
        ucret: Math.max(20, Math.round(yol * METRE_UCRETI)),
        bitis: Date.now() + Math.round((yol / HIZ + EK_SURE_SN) * 1000)
    };

    p.getStates().setString("rp_kargo", JSON.stringify(is));
    p.send("§6Paket: §f" + is.ad + " §7(" + is.x + ", " + is.y + ", " + is.z + "), ücret §a" + is.ucret + " TL");
    p.send("§7Vardığında yaz: §f!teslim");
    yolGoster(c, String(p.getName()), is.bitis);
}

// Saniyede bir yön ve kalan süreyi yazar; iş bitince ya da değişince kendiliğinden durur
function yolGoster(c, ad, bitis)
{
    var p = c.getServer().getPlayer(ad), is = p ? isOku(p) : null;

    // Oyuncu oyundan çıktıysa süre bitene kadar dönmesini bekle
    if (!p && Date.now() < bitis) { c.scheduleScript(20, function (e) { yolGoster(e, ad, bitis); }); return; }
    if (!is || is.bitis !== bitis) return;

    var kalan = Math.ceil((bitis - Date.now()) / 1000);

    if (kalan <= 0)
    {
        p.getStates().reset("rp_kargo");
        p.send("§cSüre doldu, paket geri alındı.");
        return;
    }

    p.sendActionBar("§6" + is.ad + " §f" + Math.round(uzaklik(p, is)) + " m " + yon(p, is) + " §7- " + kalan + " sn");
    c.scheduleScript(20, function (e) { yolGoster(e, ad, bitis); });
}

// Oyuncunun baktığı yöne göre hedef nerede: ileri, sağ, geri, sol
function yon(p, a)
{
    var pos = p.getPosition(), aci = Math.atan2(-(a.x - pos.x), a.z - pos.z) * 180 / Math.PI;
    var fark = (((aci - p.getYaw()) % 360) + 360) % 360;

    return ["ileri", "sağda", "geride", "solda"][Math.round(fark / 90) % 4];
}

function teslim(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m !== "!teslim" && m !== "!kargo-birak") return;

    c.cancel();

    var is = isOku(p), st = p.getStates();

    if (!is) { p.send("§cÜzerinde paket yok."); return; }
    if (m === "!kargo-birak") { st.reset("rp_kargo"); p.send("§7Paketi bıraktın."); return; }
    if (p.getDimension() !== is.boyut || uzaklik(p, is) > YARICAP) { p.send("§cAdreste değilsin."); return; }
    if (Date.now() > is.bitis) { st.reset("rp_kargo"); p.send("§cGeç kaldın, ücret yok."); return; }

    st.reset("rp_kargo");
    st.setNumber(PARA, st.getNumber(PARA) + is.ucret);
    st.add("rp_kargo_toplam", 1);
    p.send("§aTeslim edildi: +" + is.ucret + " TL §7(toplam " + Math.floor(st.getNumber("rp_kargo_toplam")) + " teslimat)");
}
