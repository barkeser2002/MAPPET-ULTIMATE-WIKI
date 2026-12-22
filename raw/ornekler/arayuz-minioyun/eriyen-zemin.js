// ERİYEN ZEMİN - Bastığın blok kızarır ve düşer; en son düşen kazanır. Oyun bitince zemin aynen geri gelir.
// Kurulum: main -> yetkilinin tuşu, iptal -> ikinci tuş (oyunu bitirir ve zemini onarır).
// Arena: üst üste birkaç düz kat. Altında boşluk, dışında düşülemeyen bir kenar bırak.

var YETKILILER = ["yetkili1"];               // küçük harfle
var BOYUT = 0;                               // arenanın boyutu (0: ana dünya)
var X1 = -10, Z1 = -10, X2 = 10, Z2 = 10;    // zeminin köşeleri (küçükten büyüğe, en çok 31x31)
var KAT = [80, 74, 68];                      // erimesi gereken blokların y değerleri, yukarıdan aşağı
var DUSUS_Y = 62;                            // bunun altına inen elenir
var CIKIS = [0, 64, 24];                     // elenenlerin gönderildiği yer
var GECIKME = 8;                             // basınca kaç tick sonra düşsün
var HAZIRLIK = 5;                            // başlamadan önceki saniye
var EN_AZ = 2;                               // başlamak için gereken oyuncu
var UYARI = ["minecraft:stained_hardened_clay", 14];         // düşmeden önceki kırmızı blok; zeminde bu bloktan olmasın

function yetkiliMi(p) { return p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }

function oku()
{
    var ham = mappet.get("eriyen.oyun");

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(s) { mappet.set("eriyen.oyun", s ? JSON.stringify(s) : null); }

function dunya(c) { return c.getServer().getWorld(BOYUT); }

/* ---- Zemini saklama ve geri koyma ---- */

// Bütün katlar sunucu durumuna yazılır. Oyun yarıda kesilse bile kayıt durur, iptal ya da sonraki oyun onarır.
function sakla(c)
{
    var w = dunya(c), tur = [], sira = {}, blok = [];

    for (var k = 0; k < KAT.length; k++) for (var x = X1; x <= X2; x++) for (var z = Z1; z <= Z2; z++)
    {
        var b = w.getBlock(x, KAT[k], z), ad = b.getBlockId() + "|" + b.getMeta();

        if (sira[ad] === undefined) { sira[ad] = tur.length; tur.push(ad); }

        blok.push(sira[ad]);                 // her blok yerine kısa bir sıra numarası
    }

    c.getServer().getStates().setString("eriyen_zemin", JSON.stringify({ boyut: BOYUT, alan: [X1, Z1, X2, Z2], kat: KAT, tur: tur, blok: blok }));
}

// Her tick'te bir kat koyar. Kayıttaki koordinatları kullanır: ayarlar değişse de doğru yeri onarır.
function onar(c, k)
{
    var st = c.getServer().getStates(), ham = String(st.getString("eriyen_zemin") || "");

    if (ham === "") return;

    var d = JSON.parse(ham), a = d.alan, w = c.getServer().getWorld(d.boyut), i = k * (a[2] - a[0] + 1) * (a[3] - a[1] + 1), durum = [];

    for (var t = 0; t < d.tur.length; t++)
    {
        var parca = d.tur[t].split("|");

        durum.push(mappet.createBlockState(parca[0], Number(parca[1])));
    }

    for (var x = a[0]; x <= a[2]; x++) for (var z = a[1]; z <= a[3]; z++)
    {
        var b = durum[d.blok[i++]];

        w.setBlock(b, x, d.kat[k], z);

        // Yakında kimse yoksa bölge yüklü değildir ve blok konmaz: kaydı silme, sonra yeniden denensin
        if (!b.isAir() && w.getBlock(x, d.kat[k], z).isAir()) return;
    }

    if (k + 1 < d.kat.length) c.scheduleScript(1, function (y) { onar(y, k + 1); });
    else st.reset("eriyen_zemin");           // onarım bitti, kayda gerek yok
}

/* ---- Oyun ---- */

function icerde(p)
{
    var k = p.getPosition();

    return p.getDimension() === BOYUT && k.x >= X1 && k.x < X2 + 1 && k.z >= Z1 && k.z < Z2 + 1 && k.y > DUSUS_Y && k.y < KAT[0] + 10;
}

function main(c)
{
    var p = c.getSubject();

    if (!yetkiliMi(p)) return;
    if (oku()) { p.send("§eOyun zaten sürüyor. Bitirmek için iptal fonksiyonunu çalıştır."); return; }

    if (c.getServer().getStates().has("eriyen_zemin"))
    {
        onar(c, 0);
        p.send("§eÖnceki oyundan kalan zemin onarılıyor. Arenanın yanında dur ve birazdan yeniden dene.");
        return;
    }

    if ((X2 - X1 + 1) * (Z2 - Z1 + 1) > 961) { p.send("§cZemin çok büyük: en çok 31x31."); return; }

    var liste = c.getServer().getAllPlayers(), s = { oyuncu: [], izleyen: [], sil: [], t: 0, bas: 0, jeton: String(Math.random()) };

    for (var i = 0; i < liste.size(); i++) if (icerde(liste.get(i))) s.oyuncu.push(String(liste.get(i).getName()));

    if (s.oyuncu.length < EN_AZ) { p.send("§eZeminde en az " + EN_AZ + " oyuncu olmalı."); return; }

    s.izleyen = s.oyuncu.slice();
    sakla(c);
    yaz(s);
    geriSay(c, HAZIRLIK, s.jeton);
}

// Düşen, uçan, arenadan çıkan ya da boyut değiştiren elenir
function disarida(o)
{
    var k = o.getPosition();

    return o.getDimension() !== BOYUT || o.isFlying() || k.y < DUSUS_Y || k.x < X1 - 1 || k.x > X2 + 2 || k.z < Z1 - 1 || k.z > Z2 + 2;
}

function herkese(c, s, is)
{
    for (var i = 0; i < s.izleyen.length; i++)
    {
        var o = c.getServer().getPlayer(s.izleyen[i]);

        if (o) is(o);
    }
}

function baslik(o, ust, alt, sure)
{
    o.sendTitleDurations(0, sure, 4);
    o.sendTitle(ust);
    o.sendSubtitle(alt);
}

function geriSay(c, kalan, jeton)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;

    herkese(c, s, function (o)
    {
        baslik(o, kalan > 0 ? "§e§l" + kalan : "§a§lKOŞ!", "§7Durma, bastığın yer eriyor", 18);
        o.playStaticSound("minecraft:block.note.pling", 0.7, kalan > 0 ? 1 : 2);
    });

    if (kalan > 0) c.scheduleScript(19, function (x) { geriSay(x, kalan - 1, jeton); });
    else dongu(c, jeton);
}

function dongu(c, jeton)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;

    var w = dunya(c), hava = mappet.createBlockState("minecraft:air", 0), uyari = mappet.createBlockState(UYARI[0], UYARI[1]);
    var ayakta = [], i;

    s.t += 2;

    // Süresi dolan bloklar. Liste zaman sırasında olduğu için baştan almak yeter.
    while (s.sil.length > 0 && s.sil[0][3] <= s.t)
    {
        var b = s.sil.shift();

        w.setBlock(hava, b[0], b[1], b[2]);
    }

    for (i = 0; i < s.oyuncu.length; i++)
    {
        var o = c.getServer().getPlayer(s.oyuncu[i]);

        if (!o) continue;                    // oyundan çıkan sessizce düşer
        if (disarida(o)) { ele(o); continue; }

        ayakta.push(s.oyuncu[i]);
        erit(w, s, o.getPosition(), uyari);
    }

    s.oyuncu = ayakta;

    if (ayakta.length <= 1) { bitir(c, s, ayakta[0]); return; }         // ikisi birden düştüyse ayakta[0] yoktur

    yaz(s);

    if (s.t % 20 === 0) herkese(c, s, function (x) { x.sendActionBar("§7Ayakta kalan §f" + s.oyuncu.length + "  §7Süre §f" + s.t / 20 + " sn"); });

    c.scheduleScript(1, function (x) { dongu(x, jeton); });          // zamanlanmış fonksiyonun içinde 1, 2 tick eder
}

// Oyuncunun dört köşesinin altındaki blokları sıraya koyar: kenarda durmak da kurtarmaz
function erit(w, s, k, uyari)
{
    for (var n = 0; n < KAT.length; n++)
    {
        var fark = k.y - (KAT[n] + 1);

        if (fark < -0.1 || fark > 0.5) continue;             // bu katın üstünde değil ya da zıplıyor

        for (var q = 0; q < 4; q++)
        {
            var x = Math.floor(k.x + (q % 2 === 0 ? -0.3 : 0.3)), z = Math.floor(k.z + (q < 2 ? -0.3 : 0.3));

            if (x < X1 || x > X2 || z < Z1 || z > Z2) continue;

            var b = w.getBlock(x, KAT[n], z);

            if (b.isAir() || b.isSame(uyari)) continue;      // düşmüş ya da zaten sırada

            w.setBlock(uyari, x, KAT[n], z);
            s.sil.push([x, KAT[n], z, s.t + GECIKME]);
        }
    }
}

function ele(o)
{
    if (o.getDimension() === BOYUT)          // başka boyuta geçtiyse yerinden oynatma
    {
        o.setMotion(0, 0, 0);
        o.setFallDistance(0);                // yoksa indiği yerde düşme hasarı alır
        o.setPosition(CIKIS[0] + 0.5, CIKIS[1], CIKIS[2] + 0.5);
    }

    baslik(o, "§c§lDÜŞTÜN", "", 30);
    o.playStaticSound("minecraft:block.note.bass", 1, 0.6);
}

function bitir(c, s, kazanan)
{
    yaz(null);
    onar(c, 0);

    if (kazanan) c.getServer().getPlayer(kazanan).getStates().add("eriyen_galibiyet", 1);

    herkese(c, s, function (o)
    {
        baslik(o, kazanan ? "§a§l" + kazanan : "§e§lBERABERE", (kazanan ? "§fkazandı! §7" : "§7") + Math.round(s.t / 20) + " saniye", 60);
        o.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    });
}

function iptal(c)
{
    var s = oku();

    if (!yetkiliMi(c.getSubject())) return;

    yaz(null);
    onar(c, 0);                              // oyun yoksa da yarım kalmış kaydı onarır (arenanın yanında çalıştır)

    if (s) herkese(c, s, function (o) { baslik(o, "§7Oyun iptal edildi", "", 30); });
}
