// kelepce.js: polis baktığı oyuncuyu kelepçeler; kelepçeli peşinden gelir, blok kullanamaz
// Tetikleyiciler: player_chat -> main (!kelepce, !coz), server_tick (Frequency 10) -> cek,
//                 block_break, block_place, block_interact, player_item_interact, entity_damaged -> engelle

var MENZIL = 4;                    // kelepçe takma uzaklığı
var IP = 5;                        // bundan uzaklaşınca polisin yanına çekilir
var YAVASLIK = 2;                  // yavaşlık iksirinin gücü (0 en hafif)

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m !== "!kelepce" && m !== "!coz") return;

    c.cancel();

    if (String(p.getStates().getString("rp_meslek")) !== "polis") { p.send("§cBunu yalnız polis yapabilir."); return; }

    var isin = p.rayTrace(MENZIL), h = isin.isEntity() ? isin.getEntity() : null;

    if (!h || !h.isPlayer()) { p.send("§7Yakındaki bir oyuncuya bak."); return; }

    if (m === "!coz") coz(p, h);
    else tak(p, h);
}

function tak(p, h)
{
    var st = h.getStates();

    if (String(st.getString("rp_kelepce"))) { p.send("§7Zaten kelepçeli: §f!coz"); return; }
    if (st.getNumber("rp_hapis") > 0) { p.send("§7Bu oyuncu hapiste."); return; }      // iki script aynı oyuncuyu çekiştirmesin
    if (String(st.getString("rp_meslek")) === "polis") { p.send("§cMeslektaşını kelepçeleyemezsin."); return; }

    st.setString("rp_kelepce", String(p.getUniqueId()));
    h.sendTitle("§cKelepçelendin");
    p.send("§a" + h.getName() + " kelepçelendi.");
    p.playStaticSound("minecraft:block.iron_door.close", 0.7, 1.6);
}

function coz(p, h)
{
    if (!String(h.getStates().getString("rp_kelepce"))) { p.send("§7Kelepçeli değil."); return; }

    serbest(h);
    p.send("§a" + h.getName() + " çözüldü.");
}

function serbest(h)
{
    h.getStates().reset("rp_kelepce");
    h.removePotion(mappet.getPotion("slowness"));
    h.send("§aKelepçen çözüldü.");
}

// Saniyede iki kez: uzaklaşanı polisin yanına getir, polis çıktıysa ya da öldüyse çöz
function cek(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var h = hepsi.get(i), id = String(h.getStates().getString("rp_kelepce"));

        if (!id || h.getHp() <= 0) continue;                       // ölü oyuncuyu taşıma, doğunca sürer

        var p = c.getServer().getEntity(id), boyut = p ? p.getDimension() : 0;

        // setDimension yalnız -1, 0 ve 1'i kabul eder: polis özel boyuttaysa da çöz
        if (!p || p.getHp() <= 0 || (boyut !== h.getDimension() && Math.abs(boyut) > 1)) { serbest(h); continue; }

        h.applyPotion(mappet.getPotion("slowness"), 40, YAVASLIK, false);     // sürekli yenilenir, süt içse de geri gelir

        if (boyut !== h.getDimension() || uzak(p.getPosition(), h.getPosition())) getir(h, p, boyut);
    }
}

function uzak(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return dx * dx + dy * dy + dz * dz > IP * IP;
}

function getir(h, p, boyut)
{
    var a = p.getPosition();

    h.dismount();                                                  // at ya da araçla kaçamasın

    if (h.getDimension() !== boyut) h.setDimension(boyut);

    h.setPosition(a.x, a.y, a.z);
    h.setFallDistance(0);
    h.sendActionBar("§7Kelepçelisin.");
}

// Beş tetikleyici aynı fonksiyonu çağırır. "damage" değeri yalnız entity_damaged'da vardır:
// orada özne vurulan, object vurandır (düşme ve ateşte null); ötekilerde işi yapan öznedir
function engelle(c)
{
    var kim = c.getValue("damage") !== null ? c.getObject() : c.getSubject();

    if (!kim || !kim.isPlayer() || !String(kim.getStates().getString("rp_kelepce"))) return;

    c.cancel();
    kim.sendActionBar("§cEllerin kelepçeli.");
}
