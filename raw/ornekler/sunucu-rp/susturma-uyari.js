// susturma-uyari.js: süreli susturma, uyarı ve oyuncu sicili
// Tetikleyiciler: player_chat -> main (sohbet zincirinde EN BAŞTA), player_chat -> son (sohbet-kanallari'ndan hemen önce)
// Komutlar: !sustur <oyuncu> <dakika> <sebep>, !konustur <oyuncu>, !uyar <oyuncu> <sebep>, !sicil <oyuncu>

var UYARI_SINIRI = 3;              // bu kadar uyarı gelince otomatik susturma
var OTOMATIK_DK = 30;
var SICIL_BOYU = 20;               // oyuncu başına saklanan kayıt

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/), komut = ek[0].toLowerCase();

    if (["!sustur", "!konustur", "!uyar", "!sicil"].indexOf(komut) >= 0)
    {
        c.cancel();
        yonet(c, p, komut, ek);
        return;
    }

    // Komutlar susturulana da açık: onları sahiplenen script iptal eder, kalanı son() keser
    if (ek[0].charAt(0) !== "!") engelle(c, p);
}

// Zincirin sonuna yakın: "!b", "!ooc" gibi konuşma komutları ve kimsenin tanımadığı "!selam" buraya kadar gelir
function son(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) engelle(c, p);
}

function engelle(c, p)
{
    var kalan = p.getStates().getNumber("rp_sus") - Date.now();

    if (kalan <= 0) return;

    c.cancel();
    p.send("§cSusturuldun. Kalan: §f" + Math.ceil(kalan / 60000) + " dakika");
}

function yonet(c, p, komut, ek)
{
    if (p.getStates().getNumber("rp_yetkili") !== 1) { p.send("§cBu komut için yetkin yok."); return; }

    var h = ek[1] ? c.getServer().getPlayer(ek[1]) : null;

    if (!h) { p.send("§cOyuncu çevrimdışı ya da ad eksik."); return; }

    if (komut === "!sicil") { sicilGoster(p, h); return; }

    if (komut === "!konustur")
    {
        h.getStates().reset("rp_sus");
        kaydet(p, h, "konuştur", "");
        p.send("§a" + h.getName() + " konuşabilir.");
        return;
    }

    if (komut === "!uyar") { uyar(p, h, ek.slice(2).join(" ")); return; }

    var dk = /^\d{1,5}$/.test(String(ek[2] || "")) ? parseInt(ek[2], 10) : 0;

    if (dk < 1) { p.send("§7Kullanım: §f!sustur <oyuncu> <dakika> <sebep>"); return; }

    sustur(p, h, dk, ek.slice(3).join(" ") || "belirtilmedi");
}

function sustur(p, h, dk, sebep)
{
    h.getStates().setNumber("rp_sus", Date.now() + dk * 60000);
    kaydet(p, h, "sustur " + dk + " dk", sebep);
    h.send("§c" + dk + " dakika susturuldun. Sebep: §f" + sebep);
    p.send("§a" + h.getName() + " " + dk + " dakika susturuldu.");
}

function uyar(p, h, sebep)
{
    if (sebep.length < 3) { p.send("§7Kullanım: §f!uyar <oyuncu> <sebep>"); return; }

    var st = h.getStates(), sayi = st.getNumber("rp_uyari") + 1;

    st.setNumber("rp_uyari", sayi % UYARI_SINIRI);
    kaydet(p, h, "uyarı", sebep);
    h.sendTitle("§cUYARI");
    h.send("§cUyarı aldın (" + sayi + "/" + UYARI_SINIRI + "): §f" + sebep);
    p.send("§a" + h.getName() + " uyarıldı (" + sayi + "/" + UYARI_SINIRI + ").");

    // Daha uzun bir susturması sürüyorsa kısaltma
    if (sayi >= UYARI_SINIRI && st.getNumber("rp_sus") < Date.now() + OTOMATIK_DK * 60000)
    {
        sustur(p, h, OTOMATIK_DK, UYARI_SINIRI + " uyarı");
    }
}

function sicilOku(h)
{
    try { return JSON.parse(String(h.getStates().getString("rp_sicil")) || "[]"); }
    catch (e) { return []; }
}

function kaydet(p, h, is, sebep)
{
    var l = sicilOku(h);

    l.push({ an: Date.now(), kim: String(p.getName()), is: is, sebep: sebep.slice(0, 100) });
    h.getStates().setString("rp_sicil", JSON.stringify(l.slice(-SICIL_BOYU)));
    mappet.getLogger().info("sicil: " + h.getName() + " " + is + " (" + p.getName() + ") " + sebep);
}

function sicilGoster(p, h)
{
    var l = sicilOku(h);

    p.send("§6" + h.getName() + " sicili §7(" + l.length + " kayıt)");

    l.slice(-8).forEach(function (k)
    {
        var d = new Date(k.an + 3 * 3600000);                    // UTC+3

        p.send("§8" + d.getUTCDate() + "." + (d.getUTCMonth() + 1) + " §f" + k.is + " §7" + k.sebep + " §8(" + k.kim + ")");
    });
}
