// rastgele-isinlan.js: haritada güvenli rastgele bir yere ışınlama
// Tetikleyici: player_chat -> main (!rastgele)

var MERKEZ_X = 0, MERKEZ_Z = 0;
var YARICAP = 3000;                // merkezden en çok bu kadar uzağa
var UCRET = 100, ARA_MS = 10 * 60000;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (String(c.getValue("message") || "").trim().toLowerCase() !== "!rastgele") return;

    c.cancel();

    var st = p.getStates(), kalan = st.getNumber("rp_rastgele_an") + ARA_MS - Date.now();

    if (p.getDimension() !== 0) { p.send("§cBu komut yalnız ana dünyada çalışır."); return; }
    if (kalan > 0) { p.send("§c" + Math.ceil(kalan / 60000) + " dakika sonra tekrar dene."); return; }
    if (st.getNumber("rp_para") < UCRET) { p.send("§cÜcret " + UCRET + " TL."); return; }

    isinla(c, p, st);
}

function isinla(c, p, st)
{
    var ad = String(p.getName());

    // Ad komut metnine giriyor: korsan sunucuda "@a" gibi bir ad herkesi ışınlardı
    if (!/^\w{1,16}$/.test(ad)) { p.send("§cAdındaki karakterler bu komuta uygun değil."); return; }

    p.dismount();                                  // binekteyken oyun oyuncuyu bineğe geri çeker

    // Oyunun kendi komutu en üstteki katı bloğu bulur; suya ve lavaya bırakmaz
    var sonuc = c.executeCommand("spreadplayers " + MERKEZ_X + " " + MERKEZ_Z + " 0 " + YARICAP + " false " + ad);

    if (sonuc < 1) { p.send("§cUygun yer bulunamadı, yeniden dene."); return; }

    st.setNumber("rp_para", st.getNumber("rp_para") - UCRET);
    st.setNumber("rp_rastgele_an", Date.now());

    var pos = p.getPosition();

    p.setFallDistance(0);
    p.send("§aYeni yerin: §f" + Math.floor(pos.x) + ", " + Math.floor(pos.y) + ", " + Math.floor(pos.z) + " §7(-" + UCRET + " TL)");
}
