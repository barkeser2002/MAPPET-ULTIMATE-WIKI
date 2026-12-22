// fatura.js: oyuncudan oyuncuya fatura; karşı taraf onaylamadan para çekilmez
// Tetikleyici: player_chat -> main   Komutlar: !fatura <oyuncu> <tutar> <açıklama>, !ode, !odeme-red

var PARA = "rp_para";
var SURE_MS = 60000;               // fatura bir dakika geçerli
var UZAKLIK = 8;                   // yüz yüze ticaret: en çok bu kadar uzakta

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim(), parca = m.split(/\s+/), komut = parca[0].toLowerCase();

    if (komut === "!fatura") { c.cancel(); kes(c, p, parca[1], parca[2], parca.slice(3).join(" ")); }
    else if (komut === "!ode") { c.cancel(); ode(c, p); }
    else if (komut === "!odeme-red") { c.cancel(); reddet(c, p); }
}

function kes(c, p, ad, s, aciklama)
{
    var tutar = /^\d{1,9}$/.test(String(s || "")) ? parseInt(s, 10) : 0;

    if (!ad || tutar < 1) { p.send("§7Kullanım: §f!fatura <oyuncu> <tutar> <açıklama>"); return; }

    var hedef = c.getServer().getPlayer(ad);

    if (!hedef || hedef.isSame(p)) { p.send("§cOyuncu bulunamadı."); return; }
    if (p.getDimension() !== hedef.getDimension() || !p.isEntityInRadius(hedef, UZAKLIK)) { p.send("§cMüşteri yanında değil."); return; }

    // Üstüne yazma: müşteri küçük faturayı öderken araya büyük bir fatura sokulamasın
    if (bekleyen(hedef)) { p.send("§cMüşterinin bekleyen bir faturası var."); return; }

    aciklama = (aciklama || "hizmet").substring(0, 60);

    mappet.set("fatura." + hedef.getUniqueId(), JSON.stringify({
        kesen: String(p.getUniqueId()), ad: String(p.getName()), tutar: tutar, aciklama: aciklama, bitis: Date.now() + SURE_MS
    }));

    p.send("§7Fatura gönderildi: §f" + tutar + " TL");
    hedef.send("§e" + p.getName() + " sana fatura kesti: §f" + tutar + " TL §7(" + aciklama + ")");
    dugme(hedef, "§a[ÖDE]", "!ode");
    dugme(hedef, "§c[REDDET]", "!odeme-red");
}

// Sohbette tıklanınca oyuncunun ağzından komut yazan düğme
function dugme(p, yazi, komut)
{
    var m = mappet.createCompound();

    m.setString("text", yazi);
    m.setNBT("clickEvent", '{action:"run_command",value:"' + komut + '"}');
    p.sendRaw(m);
}

// Süresi geçmemiş fatura, yoksa null
function bekleyen(p)
{
    var ham = mappet.get("fatura." + p.getUniqueId()), f = ham ? JSON.parse(String(ham)) : null;

    return f && Date.now() <= f.bitis ? f : null;
}

function faturaAl(p)
{
    var f = bekleyen(p);

    mappet.set("fatura." + p.getUniqueId(), "");        // tek kullanımlık

    return f;
}

function ode(c, p)
{
    var f = faturaAl(p);

    if (!f) { p.send("§7Bekleyen faturan yok ya da süresi doldu."); return; }

    var kesen = c.getServer().getEntity(f.kesen), st = p.getStates();

    if (!kesen) { p.send("§cFaturayı kesen oyundan çıkmış."); return; }
    if (st.getNumber(PARA) < f.tutar) { p.send("§cParan yetmiyor."); kesen.send("§c" + p.getName() + " ödeyemedi."); return; }

    st.setNumber(PARA, st.getNumber(PARA) - f.tutar);
    kesen.getStates().setNumber(PARA, kesen.getStates().getNumber(PARA) + f.tutar);
    p.send("§aÖdendi: " + f.tutar + " TL (" + f.aciklama + ")");
    kesen.send("§a" + p.getName() + " ödedi: +" + f.tutar + " TL");
}

function reddet(c, p)
{
    var f = faturaAl(p), kesen = f ? c.getServer().getEntity(f.kesen) : null;

    p.send(f ? "§7Fatura reddedildi." : "§7Bekleyen faturan yok.");

    if (kesen) kesen.send("§c" + p.getName() + " faturayı reddetti.");
}
