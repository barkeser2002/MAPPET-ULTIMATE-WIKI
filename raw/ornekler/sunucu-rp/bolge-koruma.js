// bolge-koruma.js: oyun içinden seçilen bölgede kırma, koyma ve sandık açmayı yalnız üyelere açar
// Tetikleyiciler: block_break -> kirma, block_place -> kirma, block_interact -> kullanma,
//                 player_item_interact -> kova, player_chat -> main

var KAYIT = "rp_bolgeler";

// Korunan bölgede yabancının sağ tıklayamayacağı bloklar
var KILITLI = /chest|shulker_box|furnace|hopper|dispenser|dropper|door|fence_gate|lever|button|brewing_stand|anvil|beacon/;

function oku(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString(KAYIT)) || "{}"); }
    catch (e) { return {}; }
}

function yaz(c, b)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(b));
}

// Noktayı içeren bölgelerden en küçüğü: şehir içindeki ev, şehrin kuralını ezer
function bolgeBul(c, boyut, x, y, z)
{
    var hepsi = oku(c), secilen = null;

    for (var ad in hepsi)
    {
        var b = hepsi[ad];

        if (b.boyut !== boyut || x < b.x1 || x > b.x2 || y < b.y1 || y > b.y2 || z < b.z1 || z > b.z2) continue;

        var hacim = (b.x2 - b.x1 + 1) * (b.y2 - b.y1 + 1) * (b.z2 - b.z1 + 1);

        if (!secilen || hacim < secilen.hacim) secilen = { ad: ad, bolge: b, hacim: hacim };
    }

    return secilen;
}

function izinli(c, p, x, y, z)
{
    if (p.getStates().getNumber("rp_yetkili") === 1) return true;

    var s = bolgeBul(c, p.getDimension(), x, y, z);

    return !s || s.bolge.uyeler.indexOf(String(p.getName()).toLowerCase()) >= 0;
}

// Blok kırma ve koyma. Olayı durdurduysa true döndürür
function kirma(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || izinli(c, p, Number(c.getValue("x")), Number(c.getValue("y")), Number(c.getValue("z")))) return false;

    c.cancel();

    if (String(c.getValue("hand")) !== "off") p.sendActionBar("§cBu bölge korumalı.");

    return true;
}

function kullanma(c)
{
    if (KILITLI.test(String(c.getValue("block"))) && kirma(c)) tazele(c);
}

// Oyuncunun ekranı kapıyı açılmış sanır; üst yarıya tıklandıysa oyun alt yarıyı düzeltmez.
// Alt yarıyı aynı anda değiştirip geri koymak gerçek hâlini yeniden yollatır
function tazele(c)
{
    var blok = String(c.getValue("block")), x = Number(c.getValue("x")), y = Number(c.getValue("y")) - 1, z = Number(c.getValue("z"));

    if (!/_door$/.test(blok) || (Number(c.getValue("meta")) & 8) !== 8) return;

    var w = c.getWorld(), alt = w.getBlock(x, y, z);

    if (String(alt.getBlockId()) !== blok) return;

    w.setBlock(mappet.createBlockState(blok, alt.getMeta() ^ 4), x, y, z);
    w.setBlock(mappet.createBlockState(blok, alt.getMeta()), x, y, z);
}

// Kova block_place çalıştırmaz: su ve lav, eşya tıklamasında durdurulur
function kova(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var e = String(c.getValue("hand")) === "off" ? p.getOffItem() : p.getMainItem();

    if (!/(:|water_|lava_)bucket$|bucketfilled$/.test(String(e.getItem().getId()))) return;      // süt kovası serbest

    var bakis = p.rayTraceBlock(6);

    if (!bakis.isBlock()) return;

    var b = bakis.getBlock();

    if (izinli(c, p, b.x, b.y, b.z)) return;

    c.cancel();
    p.sendActionBar("§cBu bölge korumalı.");
}

// Yönetim komutları: !bolge 1, 2, kaydet, sil, uye, cikar, liste
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().toLowerCase().split(/\s+/);

    if (ek[0] !== "!bolge") return;

    c.cancel();

    if (p.getStates().getNumber("rp_yetkili") !== 1) { p.send("§cBu komut için yetkin yok."); return; }

    if (ek[1] === "1" || ek[1] === "2") kose(p, ek[1]);
    else if (ek[1] === "kaydet") kaydet(c, p, ek[2]);
    else if (ek[1] === "liste") p.send("§7Bölgeler: §f" + (Object.keys(oku(c)).join(", ") || "yok"));
    else if (["sil", "uye", "cikar"].indexOf(ek[1]) >= 0) duzenle(c, p, ek[1], ek[2], ek[3]);
    else p.send("§7Kullanım: §f!bolge 1 §7| §f2 §7| §fkaydet <ad> §7| §fsil <ad> §7| §fuye <ad> <oyuncu> §7| §fcikar <ad> <oyuncu> §7| §fliste");
}

// Köşe: durduğun blok ve boyut
function kose(p, no)
{
    var pos = p.getPosition(), k = [Math.floor(pos.x), Math.floor(pos.y), Math.floor(pos.z), p.getDimension()];

    mappet.set("bolge_kose" + no + "." + p.getUniqueId(), k.join(","));
    p.send("§a" + no + ". köşe: " + k.slice(0, 3).join(", "));
}

function koseOku(p, no)
{
    var ham = String(mappet.get("bolge_kose" + no + "." + p.getUniqueId()) || "");

    return ham ? ham.split(",").map(Number) : null;
}

function kaydet(c, p, ad)
{
    var a = koseOku(p, 1), b = koseOku(p, 2), hepsi = oku(c);

    if (!a || !b || a[3] !== b[3]) { p.send("§cÖnce aynı dünyada iki köşe seç: §f!bolge 1 §cve §f!bolge 2"); return; }
    if (!/^[a-z0-9][a-z0-9_]{1,19}$/.test(String(ad || ""))) { p.send("§cAd harf ya da rakamla başlamalı; küçük harf (a-z), rakam ve alt çizgi, 2-20 karakter."); return; }

    hepsi[ad] = {
        boyut: a[3], uyeler: hepsi.hasOwnProperty(ad) ? hepsi[ad].uyeler : [],
        x1: Math.min(a[0], b[0]), y1: Math.min(a[1], b[1]), z1: Math.min(a[2], b[2]),
        x2: Math.max(a[0], b[0]), y2: Math.max(a[1], b[1]), z2: Math.max(a[2], b[2])
    };

    yaz(c, hepsi);
    p.send("§aBölge kaydedildi: " + ad);
}

function duzenle(c, p, is, ad, oyuncu)
{
    var hepsi = oku(c);

    if (!hepsi.hasOwnProperty(ad)) { p.send("§cBöyle bir bölge yok."); return; }

    if (is === "sil") delete hepsi[ad];
    else
    {
        if (!oyuncu) { p.send("§cOyuncu adı yaz."); return; }

        var uyeler = hepsi[ad].uyeler.filter(function (u) { return u !== oyuncu; });

        if (is === "uye") uyeler.push(oyuncu);

        hepsi[ad].uyeler = uyeler;
    }

    yaz(c, hepsi);
    p.send("§aTamam: " + ad);
}
