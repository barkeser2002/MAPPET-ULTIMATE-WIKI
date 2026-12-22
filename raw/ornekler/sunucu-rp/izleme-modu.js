// izleme-modu.js: yetkiliyi izleyici modunda bir oyuncunun yanına götürür, bitince eski yerine döndürür
// Tetikleyiciler: player_chat -> main (!izle <oyuncu>, !izle bitir), player_login -> giris,
//                 server_tick (Frequency 100) -> denetle

var ANAHTAR = "rp_izleme";

function yetkili(p)
{
    return p.getStates().getNumber("rp_yetkili") === 1;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/);

    if (ek[0].toLowerCase() !== "!izle") return;

    c.cancel();

    // Bitirmek yetki istemez: yetkisi izlerken alınan kişi de geri dönebilmeli
    if (String(ek[1] || "").toLowerCase() === "bitir") { bitir(p); return; }
    if (!yetkili(p)) { p.send("§cBu komut için yetkin yok."); return; }

    var h = ek[1] ? c.getServer().getPlayer(ek[1]) : null;

    if (!h || h.isSame(p)) { p.send("§7Kullanım: §f!izle <oyuncu> §7ya da §f!izle bitir"); return; }
    if (!gecilir(p.getDimension(), h.getDimension())) { p.send("§cÖzel boyutlar arasında izleme yapılamaz."); return; }

    izle(p, h);
}

// setDimension yalnız -1, 0 ve 1 kabul eder; dönüş de gerektiği için iki yönü de sına
function gecilir(a, b)
{
    return a === b || (Math.abs(a) <= 1 && Math.abs(b) <= 1);
}

function izle(p, h)
{
    var st = p.getStates(), pos = p.getPosition(), hp = h.getPosition();

    // Zaten izliyorsa ilk yeri koru: hedef değiştirmek dönüş noktasını bozmasın
    if (!String(st.getString(ANAHTAR)))
    {
        st.setString(ANAHTAR, JSON.stringify({ x: pos.x, y: pos.y, z: pos.z, boyut: p.getDimension(), mod: p.getGameMode() }));
    }

    p.setGameMode(3);

    if (p.getDimension() !== h.getDimension()) p.setDimension(h.getDimension());

    p.dismount();
    p.setPosition(hp.x, hp.y + 1, hp.z);
    p.send("§7İzleniyor: §f" + h.getName() + " §7bitirmek için §f!izle bitir");
    mappet.getLogger().info("izleme: " + p.getName() + " -> " + h.getName());
}

function bitir(p)
{
    var ham = String(p.getStates().getString(ANAHTAR));

    if (!ham) { p.send("§7İzleme modunda değilsin."); return; }

    var o = JSON.parse(ham);

    if (p.getDimension() !== o.boyut) p.setDimension(o.boyut);

    p.dismount();
    p.setPosition(o.x, o.y, o.z);
    p.setGameMode(o.mod);
    p.setFallDistance(0);
    p.getStates().reset(ANAHTAR);
    p.send("§aİzleme bitti.");
}

// İzlerken çıkan yetkili, tekrar girince eski yerine döner
function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !String(p.getStates().getString(ANAHTAR))) return;

    var ad = String(p.getName());

    // Giriş tamamlanmadan ışınlama; yarım saniye içinde tekrar çıkarsa kayıt durur, sonraki girişte döner
    c.scheduleScript(10, function (e)
    {
        var q = e.getServer().getPlayer(ad);

        if (q && String(q.getStates().getString(ANAHTAR))) bitir(q);
    });
}

// Yetkisi izlerken alınan kişi izleyici modunda kalmasın
function denetle(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i);

        if (String(p.getStates().getString(ANAHTAR)) && !yetkili(p)) bitir(p);
    }
}
