// mesai-maas.js: mesaiye giriş çıkış ve dakika başına biriken maaş
// Tetikleyiciler: player_chat -> main (!mesai), server_tick (Frequency 20) -> tik, player_logout -> cikis

var PARA = "rp_para";
var ODEME_DK = 10;                 // maaş kaç dakikada bir ödenir

// Yalnız bu meslekler mesaiye girebilir: dakika başına ücret
var UCRET = { polis: 25, doktor: 30, taksi: 12 };

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (String(c.getValue("message") || "").trim().toLowerCase() !== "!mesai") return;

    c.cancel();

    var st = p.getStates(), meslek = String(st.getString("rp_meslek"));

    if (!UCRET.hasOwnProperty(meslek)) { p.send("§cMesleğin mesaili değil."); return; }

    if (st.getNumber("rp_mesai") === 1) { bitir(p); return; }

    st.setNumber("rp_mesai", 1);
    st.setNumber("rp_mesai_ms", 0);
    p.send("§aMesai başladı. §7Dakikası " + UCRET[meslek] + " TL, " + ODEME_DK + " dakikada bir ödenir.");
}

// Saniyede bir çalışır; geçen süreyi saatten hesaplar, sunucu yavaşlasa da şaşmaz
function tik(c)
{
    var simdi = Date.now(), son = Number(mappet.get("mesai.son") || simdi);
    var gecen = Math.min(simdi - son, 5000);

    mappet.set("mesai.son", simdi);

    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), st = p.getStates();

        // rp_afk bayrağını afk-durumu.js yazar; o script kurulu değilse 0 gelir
        if (st.getNumber("rp_mesai") !== 1 || st.getNumber("rp_afk") === 1) continue;

        st.add("rp_mesai_ms", gecen);

        if (st.getNumber("rp_mesai_ms") >= ODEME_DK * 60000) ode(p);
    }
}

// Biriken tam dakikaları öder, artan saniyeleri saklar
function ode(p)
{
    var st = p.getStates(), dk = Math.floor(st.getNumber("rp_mesai_ms") / 60000);
    var tutar = dk * (UCRET[String(st.getString("rp_meslek"))] || 0);

    st.setNumber("rp_mesai_ms", st.getNumber("rp_mesai_ms") - dk * 60000);

    if (tutar < 1) return;

    st.setNumber(PARA, st.getNumber(PARA) + tutar);
    p.send("§aMaaş: +" + tutar + " TL §7(" + dk + " dakika)");
}

function bitir(p)
{
    ode(p);
    p.getStates().setNumber("rp_mesai", 0);
    p.send("§7Mesai bitti.");
}

function cikis(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer() && p.getStates().getNumber("rp_mesai") === 1) bitir(p);
}
