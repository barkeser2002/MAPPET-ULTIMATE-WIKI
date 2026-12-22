// zamanli-etkinlik.js: haftanın günü ve saatine göre başlayıp biten etkinlikler
// Tetikleyiciler: server_tick (Frequency 20) -> main, player_chat -> komut (!etkinlik)

var SAAT_FARKI = 3;                // UTC+3

// gunler: 0 pazar ... 6 cumartesi. etki: başlayınca 1 yapılan sunucu state'i
var ETKINLIKLER = [
    { ad: "Çift kazanç", gunler: [6, 0], bas: "20:00", bit: "22:00", etki: "etkinlik_cift" },
    { ad: "Arena gecesi", gunler: [3], bas: "21:00", bit: "21:45", etki: "etkinlik_arena" }
];

var UYARI_DK = [15, 5, 1];
var GUN = 1440, HAFTA = 7 * GUN;   // dakika

function dakika(s)
{
    var a = s.split(":");

    return Number(a[0]) * 60 + Number(a[1]);
}

// Pazar 00:00'dan beri geçen dakika; sunucu makinesinin saat diliminden etkilenmez
function haftaDk()
{
    var d = new Date(Date.now() + SAAT_FARKI * 3600000);

    return d.getUTCDay() * GUN + d.getUTCHours() * 60 + d.getUTCMinutes();
}

// Etkinlik açık mı, değilse kaç dakika sonra başlıyor. Gece yarısını aşan saatler de çalışır
function konum(e, simdi)
{
    var bas = dakika(e.bas), uzunluk = (dakika(e.bit) - bas + GUN) % GUN || GUN, r = { acik: false, kalan: HAFTA };

    for (var i = 0; i < e.gunler.length; i++)
    {
        var gecen = (simdi - e.gunler[i] * GUN - bas + 2 * HAFTA) % HAFTA;

        if (gecen < uzunluk) r.acik = true;

        r.kalan = Math.min(r.kalan, HAFTA - gecen);
    }

    return r;
}

function main(c)
{
    var simdi = haftaDk(), onceki = mappet.get("etkinlik.dk");

    // Aynı dakikayı bir kez işle
    if (onceki !== null && Number(onceki) === simdi) return;

    mappet.set("etkinlik.dk", simdi);

    var st = c.getServer().getStates();
    var acikEtki = ETKINLIKLER.filter(function (e) { return konum(e, simdi).acik; }).map(function (e) { return e.etki; });

    ETKINLIKLER.forEach(function (e)
    {
        var k = konum(e, simdi);

        if (!k.acik && UYARI_DK.indexOf(k.kalan) >= 0) duyur(c, "§e" + e.ad + " " + k.kalan + " dakika sonra başlıyor.");

        // Durum state'ten okunur: sunucu etkinlik sırasında yeniden başlasa da doğru kalır
        if (k.acik && st.getNumber(e.etki) !== 1)
        {
            st.setNumber(e.etki, 1);
            basla(c, e);
        }
        else if (acikEtki.indexOf(e.etki) < 0 && st.getNumber(e.etki) === 1)
        {
            st.setNumber(e.etki, 0);
            duyur(c, "§7" + e.ad + " bitti.");
        }
    });
}

function basla(c, e)
{
    var hepsi = c.getServer().getAllPlayers();

    duyur(c, "§a§l" + e.ad + " başladı! §7Bitiş: " + e.bit);

    for (var i = 0; i < hepsi.size(); i++)
    {
        hepsi.get(i).sendTitle("§6" + e.ad);
        hepsi.get(i).playStaticSound("minecraft:ui.toast.challenge_complete", 0.7, 1);
    }
}

function duyur(c, yazi)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++) hepsi.get(i).send(yazi);
}

function komut(c)
{
    var p = c.getSubject(), gunler = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"], simdi = haftaDk();

    if (!p || !p.isPlayer()) return;
    if (String(c.getValue("message") || "").trim().toLowerCase() !== "!etkinlik") return;

    c.cancel();

    ETKINLIKLER.forEach(function (e)
    {
        var gun = e.gunler.map(function (g) { return gunler[g]; }).join(", ");

        p.send("§6" + e.ad + " §7" + gun + " " + e.bas + "-" + e.bit + (konum(e, simdi).acik ? " §a(şu an açık)" : ""));
    });
}
