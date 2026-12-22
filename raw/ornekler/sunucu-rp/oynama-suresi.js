// oynama-suresi.js: oynanan dakikayı sayar, belirli sürelerde ödül verir
// Tetikleyiciler: server_tick (Frequency 1200) -> main, player_chat -> komut (!sure)

var PARA = "rp_para";

// Toplam dakikaya ulaşınca bir kez verilen ödüller
var ESIKLER = [
    { dakika: 60,   para: 250,  ad: "Çaylak" },
    { dakika: 600,  para: 2000, ad: "Sakin" },
    { dakika: 3000, para: 9000, ad: "Eski toprak" }
];

// Frequency 1200 = dakikada bir çalışır
function main(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), st = p.getStates();

        if (st.getNumber("rp_afk") === 1) continue;         // afk-durumu.js yazıyor

        st.add("rp_sure", 1);
        odulBak(p, st);
    }
}

function odulBak(p, st)
{
    var sira = Math.floor(st.getNumber("rp_sure_odul")), e = ESIKLER[sira];

    if (!e || st.getNumber("rp_sure") < e.dakika) return;

    st.setNumber("rp_sure_odul", sira + 1);
    st.setNumber(PARA, st.getNumber(PARA) + e.para);
    p.sendTitleDurations(10, 50, 10);
    p.sendSubtitle("§a+" + e.para + " TL");
    p.sendTitle("§6" + e.ad);
}

function sureYaz(dk)
{
    return Math.floor(dk / 60) + " saat " + Math.floor(dk % 60) + " dakika";
}

function komut(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (["!sure", "!süre"].indexOf(String(c.getValue("message") || "").trim().toLowerCase()) < 0) return;

    c.cancel();

    var st = p.getStates(), dk = st.getNumber("rp_sure"), sonraki = ESIKLER[Math.floor(st.getNumber("rp_sure_odul"))];

    p.send("§7Oynadığın süre: §f" + sureYaz(dk));
    p.send(sonraki ? "§7Sıradaki ödül: §6" + sonraki.ad + " §7(" + sureYaz(Math.max(0, sonraki.dakika - dk)) + " sonra)" : "§7Bütün ödülleri aldın.");
}
