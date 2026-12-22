// dinamik-fiyat.js: çok satılan ürünün fiyatı düşer, zamanla toparlanır
// Tetikleyici: player_chat -> main   Komutlar: !hal, !hal sat

var PARA = "rp_para";
var EN_DUSUK = 0.3;                // fiyat tabanın yüzde 30'unun altına inmez
var YARI_OMUR_MS = 3600000;        // satılan miktarın etkisi saatte bir yarıya iner

// esneklik: kaç adet satılınca fiyat belirgin düşer
var URUNLER = {
    "minecraft:wheat":  { ad: "Buğday",  taban: 12, esneklik: 640 },
    "minecraft:carrot": { ad: "Havuç",   taban: 9,  esneklik: 640 },
    "minecraft:potato": { ad: "Patates", taban: 9,  esneklik: 640 },
    "minecraft:fish":   { ad: "Balık",   taban: 25, esneklik: 200 }
};

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m === "!hal") { c.cancel(); liste(c, p); }
    else if (m === "!hal sat") { c.cancel(); sat(c, p); }
}

// Bekleyen stok zamanla erir; döngü kurmadan, okunduğu anda hesaplanır
function stok(st, id)
{
    var miktar = st.getNumber("rp_hal." + id), an = st.getNumber("rp_hal_an." + id);

    return miktar <= 0 ? 0 : miktar * Math.pow(0.5, (Date.now() - an) / YARI_OMUR_MS);
}

function fiyat(st, id)
{
    var u = URUNLER[id];
    var oran = EN_DUSUK + (1 - EN_DUSUK) * Math.exp(-stok(st, id) / u.esneklik);

    return Math.max(1, Math.round(u.taban * oran));
}

function liste(c, p)
{
    var st = c.getServer().getStates();

    p.send("§6§lHal fiyatları §7(satmak için eline al, !hal sat)");

    for (var id in URUNLER)
    {
        var f = fiyat(st, id), yon = f < URUNLER[id].taban * 0.7 ? "§c" : "§a";

        p.send("§f" + URUNLER[id].ad + ": " + yon + f + " TL §8(taban " + URUNLER[id].taban + ")");
    }
}

function sat(c, p)
{
    var esya = p.getMainItem(), id = esya.isEmpty() ? "" : String(esya.getItem().getId());

    if (!URUNLER.hasOwnProperty(id)) { p.send("§cHal bu ürünü almıyor."); return; }

    var st = c.getServer().getStates(), adet = esya.getCount(), birim = fiyat(st, id);
    var yeniStok = stok(st, id) + adet;

    p.setMainItem(mappet.createItem("minecraft:air"));          // önce eşyayı al
    p.getStates().setNumber(PARA, p.getStates().getNumber(PARA) + birim * adet);

    st.setNumber("rp_hal." + id, yeniStok);
    st.setNumber("rp_hal_an." + id, Date.now());

    p.send("§a" + adet + " " + URUNLER[id].ad + " sattın: +" + birim * adet + " TL. §7Yeni fiyat: " + fiyat(st, id) + " TL");
}
