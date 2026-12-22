// sohbet-kanallari.js: mesafeli konuşma, bağırma, fısıltı, eylem ve rol dışı kanal
// Tetikleyici: player_chat -> main (sohbet zincirinde EN SONDA)

// yazi: {ad} ve {m} yerine konur. menzil -1: herkes
var KANALLAR = {
    "":      { menzil: 25, yazi: "§f{ad}: {m}" },
    "!b":    { menzil: 70, yazi: "§e{ad} bağırıyor: §l{m}" },
    "!f":    { menzil: 4,  yazi: "§8{ad} fısıldıyor: §o{m}" },
    "!me":   { menzil: 25, yazi: "§d* {ad} {m}" },
    "!do":   { menzil: 25, yazi: "§9* {m} §8({ad})" },
    "!ooc":  { menzil: -1, yazi: "§7[Rol dışı] {ad}: {m}" }
};

// Kimliği olan oyuncunun rol adı, yoksa oyun adı
function gorunenAd(p)
{
    var st = p.getStates(), ad = String(st.getString("rp_ad")), soyad = String(st.getString("rp_soyad"));

    return ad ? ad + " " + soyad : String(p.getName());
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim(), ilk = m.split(/\s+/)[0].toLowerCase(), kanal = KANALLAR[""];

    c.cancel();

    if (ilk.charAt(0) === "!")
    {
        kanal = KANALLAR.hasOwnProperty(ilk) ? KANALLAR[ilk] : null;

        if (!kanal) { p.send("§7Bilinmeyen komut: §f" + ilk); return; }

        m = m.slice(ilk.length).trim();
    }

    if (!m) { p.send("§7Mesajı da yaz: §f" + ilk + " <mesaj>"); return; }

    var satir = kanal.yazi.split("{ad}").join(gorunenAd(p)).split("{m}").join(m);
    var duyan = dagit(c, p, kanal.menzil, satir);

    if (duyan === 0) p.sendActionBar("§8Seni kimse duymadı.");

    // Olay iptal edildiği için konsolda görünmez: buraya yaz
    mappet.getLogger().info("sohbet: " + p.getName() + (kanal === KANALLAR[""] ? ": " : " " + ilk + ": ") + m);
}

// Satırı menzildekilere yollar, konuşan dışında kaç kişinin duyduğunu döndürür (izleyici modundakini saymaz)
function dagit(c, p, menzil, satir)
{
    var hepsi = c.getServer().getAllPlayers(), a = p.getPosition(), sayi = 0;

    for (var i = 0; i < hepsi.size(); i++)
    {
        var q = hepsi.get(i), b = q.getPosition(), dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

        if (menzil >= 0 && (q.getDimension() !== p.getDimension() || dx * dx + dy * dy + dz * dz > menzil * menzil)) continue;

        q.send(satir);

        if (!q.isSame(p) && q.getGameMode() !== 3) sayi++;
    }

    return sayi;
}
