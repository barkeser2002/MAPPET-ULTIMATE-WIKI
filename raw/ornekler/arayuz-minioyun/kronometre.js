// KRONOMETRE - Başlat, tur al, bitir. En iyi süreyi oyuncuda saklar.
// Kurulum: main -> tuş (başlat / bitir), tur -> tuş, iptal -> tuş.

var ARALIK = 2;                              // aksiyon çubuğu kaç tick'te bir yenilensin

function sureYaz(ms)
{
    var sn = Math.floor(ms / 1000), dk = Math.floor(sn / 60), salise = Math.floor(ms % 1000 / 10);

    sn = sn % 60;

    return dk + ":" + (sn < 10 ? "0" : "") + sn + "." + (salise < 10 ? "0" : "") + salise;
}

function oku(ad)
{
    var ham = mappet.get("krono." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), s = oku(ad);

    if (s) { bitir(p, ad, s); return; }

    s = { bas: Date.now(), turlar: [] };
    mappet.set("krono." + ad, JSON.stringify(s));
    p.playStaticSound("minecraft:block.note.pling", 0.7, 1.5);
    dongu(c, ad, s.bas);
}

function dongu(c, ad, bas)
{
    var p = c.getServer().getPlayer(ad), s = oku(ad);

    // Başlangıç zamanı aynı zamanda jetondur: yeni kronometre eski döngüyü durdurur
    if (!s || s.bas !== bas) return;
    if (!p) { mappet.set("krono." + ad, null); return; }     // oyundan çıktı: ölçümü sil

    var enIyi = p.getStates().getNumber("krono_eniyi");

    p.sendActionBar("§f§l" + sureYaz(Date.now() - bas)
        + (s.turlar.length > 0 ? " §7tur " + (s.turlar.length + 1) : "")
        + (enIyi > 0 ? " §8en iyi " + sureYaz(enIyi) : ""));
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { dongu(x, ad, bas); });
}

function tur(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), s = oku(ad);

    if (!s) return;

    var gecen = Date.now() - s.bas;
    var onceki = s.turlar.length > 0 ? s.turlar[s.turlar.length - 1] : 0;

    s.turlar.push(gecen);
    mappet.set("krono." + ad, JSON.stringify(s));
    p.send("§7Tur " + s.turlar.length + ": §f" + sureYaz(gecen - onceki) + " §8(toplam " + sureYaz(gecen) + ")");
    p.playStaticSound("minecraft:block.note.hat", 0.7, 1.2);
}

function iptal(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    mappet.set("krono." + p.getName(), null);
    p.sendActionBar("§7İptal edildi");
}

function bitir(p, ad, s)
{
    var gecen = Date.now() - s.bas, st = p.getStates(), eski = st.getNumber("krono_eniyi");

    mappet.set("krono." + ad, null);
    p.sendActionBar("§a§l" + sureYaz(gecen));
    p.send("§aBitti: §f" + sureYaz(gecen));

    if (eski === 0 || gecen < eski)
    {
        st.setNumber("krono_eniyi", gecen);
        p.send("§6Yeni en iyi süre!" + (eski > 0 ? " §7(" + sureYaz(eski - gecen) + " daha hızlı)" : ""));
        p.playStaticSound("minecraft:entity.player.levelup", 0.7, 1.2);
    }
}
