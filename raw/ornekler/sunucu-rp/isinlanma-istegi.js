// isinlanma-istegi.js: oyuncunun yanına gitme isteği; karşı taraf kabul ederse ışınlar
// Tetikleyici: player_chat -> main   Komutlar: !git <oyuncu>, !cagir <oyuncu>, !kabul, !red

var SURE_MS = 30000;               // istek yarım dakika geçerli
var ARA_MS = 60000;                // iki istek arası bekleme

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/), komut = ek[0].toLowerCase();

    if (["!git", "!cagir", "!kabul", "!red"].indexOf(komut) < 0) return;

    c.cancel();

    if (komut === "!git" || komut === "!cagir") iste(c, p, ek[1], komut === "!cagir");
    else cevap(c, p, komut === "!kabul");
}

// Oyuncunun cevap bekleyen isteği; yoksa ya da süresi geçtiyse null
function istekOku(p)
{
    var ham = String(mappet.get("istek." + p.getUniqueId()) || ""), i = ham ? JSON.parse(ham) : null;

    return i && Date.now() <= i.bitis ? i : null;
}

function iste(c, p, ad, cagir)
{
    var hedef = ad ? c.getServer().getPlayer(ad) : null, st = p.getStates();
    var kalan = st.getNumber("rp_istek_an") + ARA_MS - Date.now();

    if (!hedef || hedef.isSame(p)) { p.send("§7Kullanım: §f!git <oyuncu> §7ya da §f!cagir <oyuncu>"); return; }
    if (kalan > 0) { p.send("§c" + Math.ceil(kalan / 1000) + " saniye sonra yeniden istek atabilirsin."); return; }
    if (istekOku(hedef)) { p.send("§cBu oyuncunun cevaplamadığı bir istek var, biraz sonra dene."); return; }

    st.setNumber("rp_istek_an", Date.now());
    mappet.set("istek." + hedef.getUniqueId(), JSON.stringify({ kimden: String(p.getUniqueId()), cagir: cagir, bitis: Date.now() + SURE_MS }));

    p.send("§7İstek gönderildi: §f" + hedef.getName());
    hedef.send("§e" + p.getName() + (cagir ? " seni yanına çağırıyor." : " yanına gelmek istiyor."));
    dugme(hedef, "§a[KABUL ET]", "!kabul");
    dugme(hedef, "§c[REDDET]", "!red");
    hedef.playStaticSound("minecraft:block.note.pling", 1, 1.2);
}

function dugme(p, yazi, komut)
{
    var m = mappet.createCompound();

    m.setString("text", yazi);
    m.setNBT("clickEvent", '{action:"run_command",value:"' + komut + '"}');
    p.sendRaw(m);
}

function cevap(c, p, kabul)
{
    var i = istekOku(p);

    mappet.set("istek." + p.getUniqueId(), "");        // bir istek bir kez cevaplanır

    if (!i) { p.send("§7Bekleyen istek yok."); return; }

    var isteyen = c.getServer().getEntity(i.kimden);

    if (!isteyen) { p.send("§cİsteyen oyundan çıkmış."); return; }
    if (!kabul) { isteyen.send("§c" + p.getName() + " isteğini reddetti."); p.send("§7Reddettin."); return; }

    var giden = i.cagir ? p : isteyen, varis = i.cagir ? isteyen : p, pos = varis.getPosition(), boyut = varis.getDimension();

    // setDimension yalnız -1, 0 ve 1 kabul eder
    if (giden.getDimension() !== boyut && Math.abs(boyut) > 1) { p.send("§cÖzel boyuta ışınlanılamaz."); isteyen.send("§cÖzel boyuta ışınlanılamaz."); return; }

    giden.dismount();                                  // binekteyken oyun oyuncuyu bineğe geri çeker

    if (giden.getDimension() !== boyut) giden.setDimension(boyut);

    giden.setPosition(pos.x, pos.y, pos.z);
    giden.setFallDistance(0);
    giden.send("§a" + varis.getName() + " yanındasın.");
    varis.send("§a" + giden.getName() + " yanına geldi.");
}
