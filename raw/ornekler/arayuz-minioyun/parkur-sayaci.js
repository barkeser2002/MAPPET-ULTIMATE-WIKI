// PARKUR SAYACI - Kontrol noktalı, düşünce geri getiren, en iyi süreyi ve sıralamayı tutan parkur.
// Kurulum: main -> başlangıçtaki basınç plakası, bölge ya da tuş. birak ve siralama -> isteğe bağlı tuşlar.
// Koordinat almak için noktaların üstünde dur ve yerYaz fonksiyonunu çalıştır.

var KONTROL = [[10, 66, 0], [20, 70, 5]];    // sırayla geçilecek noktalar (bastığın blok değil, ayağının yeri)
var BITIS = [30, 74, 5];
var DUSUS_Y = 58;                            // bunun altına düşen son noktaya döner
var YARICAP = 1.6;                           // noktaya ne kadar yaklaşmak yeter
var UZAK = 40;                               // son noktadan bu kadar uzaklaşan koşuyu bırakmış sayılır; noktaların arası bundan kısa olsun
var ARALIK = 2;                              // denetim aralığı (tick)

function oku(ad)
{
    var ham = mappet.get("parkur." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("parkur." + ad, s ? JSON.stringify(s) : null); }

function sureYaz(ms)
{
    var sn = Math.floor(ms / 1000), salise = Math.floor(ms % 1000 / 10);

    return Math.floor(sn / 60) + ":" + (sn % 60 < 10 ? "0" : "") + (sn % 60) + "." + (salise < 10 ? "0" : "") + salise;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), eski = oku(ad), k = p.getPosition();

    // Plaka ve bölge art arda tetiklenebilir: yeni başladıysa yok say
    if (eski && eski.ara.length === 0 && Date.now() - eski.bas < 1000) return;

    var s = { bas: Date.now(), ara: [], dusus: 0, don: [k.x, k.y, k.z], boyut: p.getDimension(), jeton: String(Math.random()) };

    yaz(ad, s);                              // jeton değişti: önceki koşunun döngüsü durur
    p.sendTitleDurations(0, 15, 5);
    p.sendTitle("§a§lKOŞ!");
    p.playStaticSound("minecraft:block.note.pling", 0.8, 1.5);
    dongu(c, ad, s.jeton);
}

function yakin(k, n) { return Math.abs(k.x - n[0] - 0.5) <= YARICAP && Math.abs(k.z - n[2] - 0.5) <= YARICAP && Math.abs(k.y - n[1]) < 2; }

function dongu(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad), s = oku(ad);

    if (!s || s.jeton !== jeton) return;
    if (!p) { yaz(ad, null); return; }       // oyundan çıktı

    if (p.isFlying()) { yaz(ad, null); p.send("§cUçtuğun için koşu iptal edildi."); return; }

    var k = p.getPosition(), gecen = Date.now() - s.bas, no = s.ara.length;

    if (p.getDimension() !== s.boyut || Math.abs(k.x - s.don[0]) > UZAK || Math.abs(k.z - s.don[2]) > UZAK)
    {
        yaz(ad, null);
        p.sendActionBar("§7Parkurdan ayrıldın");
        return;
    }

    if (k.y < DUSUS_Y)
    {
        s.dusus++;
        yaz(ad, s);
        p.setMotion(0, 0, 0);
        p.setFallDistance(0);                // yoksa yere değince düşme hasarı alır
        p.setPosition(s.don[0], s.don[1], s.don[2]);
        p.playStaticSound("minecraft:entity.endermen.teleport", 0.6, 1);
    }
    else if (no < KONTROL.length && yakin(k, KONTROL[no]))
    {
        s.ara.push(gecen);
        s.don = [KONTROL[no][0] + 0.5, KONTROL[no][1], KONTROL[no][2] + 0.5];
        yaz(ad, s);
        p.send("§eNokta " + (no + 1) + "/" + KONTROL.length + " §f" + sureYaz(gecen) + fark(p, no, gecen));
        p.playStaticSound("minecraft:block.note.pling", 0.8, 1.2 + no * 0.1);
    }
    else if (no === KONTROL.length && yakin(k, BITIS)) { bitir(c, p, ad, s, gecen); return; }

    p.sendActionBar("§f§l" + sureYaz(gecen) + "  §7Nokta " + s.ara.length + "/" + KONTROL.length + "  §7Düşüş " + s.dusus);
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { dongu(x, ad, jeton); });
}

// En iyi koşunun aynı noktadaki süresine göre fark: yeşil öndesin, kırmızı geridesin
function fark(p, no, gecen)
{
    var ham = String(p.getStates().getString("parkur_ara") || "");

    if (ham === "") return "";

    var eniyi = JSON.parse(ham)[no];

    if (eniyi === undefined) return "";

    return (gecen <= eniyi ? "  §a-" : "  §c+") + sureYaz(Math.abs(gecen - eniyi));
}

function bitir(c, p, ad, s, sure)
{
    var st = p.getStates(), eniyi = st.getNumber("parkur_eniyi"), rekor = eniyi === 0 || sure < eniyi;

    yaz(ad, null);

    if (rekor)
    {
        st.setNumber("parkur_eniyi", sure);
        st.setString("parkur_ara", JSON.stringify(s.ara));

        var t = tablo(c);

        t[ad] = sure;
        c.getServer().getStates().setString("parkur_tablo", JSON.stringify(t));
    }

    p.sendTitleDurations(5, 50, 10);
    p.sendTitle("§a§l" + sureYaz(sure));
    p.sendSubtitle(rekor ? "§eYeni en iyi süren!" : "§7En iyin: " + sureYaz(eniyi));
    p.sendActionBar("");
    p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
}

function birak(c)
{
    var p = c.getSubject(), ad = String(p.getName());

    if (!oku(ad)) return;

    yaz(ad, null);
    p.sendActionBar("");
    p.send("§7Koşuyu bıraktın.");
}

/* ---- Sıralama ve kurulum yardımcısı ---- */

function tablo(c)
{
    var ham = String(c.getServer().getStates().getString("parkur_tablo") || "");

    return ham === "" ? {} : JSON.parse(ham);
}

function siralama(c)
{
    var t = tablo(c), s = [], p = c.getSubject();

    for (var ad in t) s.push([ad, t[ad]]);

    s.sort(function (a, b) { return a[1] - b[1]; });
    p.send("§e§lParkur sıralaması");

    for (var i = 0; i < Math.min(10, s.length); i++) p.send("§7" + (i + 1) + ". §f" + s[i][0] + "  §a" + sureYaz(s[i][1]));
}

function yerYaz(c)
{
    var k = c.getSubject().getPosition();

    c.getSubject().send("§7Bu nokta: §f[" + Math.floor(k.x) + ", " + Math.floor(k.y) + ", " + Math.floor(k.z) + "]");
}
