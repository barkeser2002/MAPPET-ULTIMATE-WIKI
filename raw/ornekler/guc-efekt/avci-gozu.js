// avci-gozu.js - Avcı gözü
// Yakındaki canlıları parlatır, en yakınının yönünü okla gösterir
// Bağlama: sağ tık -> main
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/avci-gozu.md (oyunda denenmedi)

var AYAR = { menzil: 24, sure: 5, bekleme: 15 };
var OKLAR = ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"];

function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "avcigozu_bekleme", AYAR.bekleme)) return;

    var w = p.getWorld(), m = p.getPosition();
    var liste = canlilar(w, m, AYAR.menzil, p);

    ses(w, "block.note.pling", m, 0.6, 0.6);
    halka(w, "endRod", { x: m.x, y: m.y + 0.2, z: m.z }, 2, 24, 0);

    if (liste.length === 0)
    {
        p.sendActionBar("§7Çevrede kimse yok");
        return;
    }

    for (var i = 0; i < liste.length; i++)
    {
        liste[i].applyPotion(mappet.getPotion("glowing"), AYAR.sure * 20, 0, false);
    }

    goster(c, String(p.getName()), liste, 0);
}

function goster(c, ad, liste, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || tick >= AYAR.sure * 20) return;

    var m = p.getPosition(), yakin = null, enAz = 999;

    for (var i = 0; i < liste.length; i++)
    {
        var uz = uzaklik(liste[i].getPosition(), m);

        if (liste[i].getHp() > 0 && uz < enAz) { enAz = uz; yakin = liste[i]; }
    }

    if (!yakin) return;

    p.sendActionBar("§e" + yonOku(p, yakin.getPosition()) + " §f" + yakin.getName()
        + " §7" + enAz.toFixed(0) + " blok §8(" + liste.length + " canlı)");

    c.scheduleScript(4, function (ctx) { goster(ctx, ad, liste, tick + 5); });
}

// Hedefin açısını oyuncunun bakışından çıkarır, 45 derecelik dilime çevirir
function yonOku(p, hedef)
{
    var m = p.getPosition();
    var aci = Math.atan2(-(hedef.x - m.x), hedef.z - m.z) * 180 / Math.PI - p.getYaw();
    var dilim = Math.round((((aci % 360) + 360) % 360) / 45) % 8;

    return OKLAR[dilim];
}

// ---- Ortak yardımcılar ----

// Tetikleyen oyuncuyu verir; tetikleyen oyuncu değilse null
function oyuncu(c)
{
    var p = c.getSubject();

    return (p && p.isPlayer()) ? p : null;
}

// Bekleme süresi: hazırsa yeniden başlatır, değilse kalanı gösterir
function hazirMi(p, anahtar, saniye)
{
    var st = p.getStates();
    var kalan = st.getNumber(anahtar) - Date.now();

    if (kalan > 0)
    {
        p.sendActionBar("§7Bekleme: §e" + (kalan / 1000).toFixed(1) + " sn");
        return false;
    }

    st.setNumber(anahtar, Date.now() + saniye * 1000);

    return true;
}

function uzaklik(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// Vurulabilir mi: canlı, kullanan değil, yaratıcı ya da izleyici modda değil
function hedefMi(e, p)
{
    if (!e || !e.isLivingBase() || e.isSame(p) || e.getHp() <= 0) return false;
    if (!e.isPlayer()) return true;

    return e.getGameMode() !== 1 && e.getGameMode() !== 3;
}

// m noktasının r blok çevresindeki hedefler (JavaScript dizisi)
function canlilar(w, m, r, p)
{
    var liste = w.getEntities(m.x, m.y, m.z, r), sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        if (hedefMi(liste.get(i), p)) sonuc.push(liste.get(i));
    }

    return sonuc;
}

// Parçacık. Tür adı yanlışsa hata vermez, yalnızca çizmez
function fx(w, ad, m, adet, yayilim, hiz)
{
    var tur = mappet.getParticleType(ad);

    if (tur) w.spawnParticles(tur, true, m.x, m.y, m.z, adet, yayilim, yayilim, yayilim, hiz);
}

// Tek renkli nokta. renk = [kırmızı, yeşil, mavi], 0 ile 1 arası
function toz(w, m, renk)
{
    var tur = mappet.getParticleType("reddust");

    w.spawnParticles(tur, true, m.x, m.y, m.z, 0, Math.max(0.001, renk[0]), renk[1], renk[2], 1);
}

// Tek nokta: tur bir dizi ise renkli toz, dizgi ise o adlı parçacık
function nokta(w, tur, m)
{
    if (typeof tur === "string") fx(w, tur, m, 1, 0, 0);
    else toz(w, m, tur);
}

// Yatay halka: m merkezinde, r yarıçapında, adet noktalı
function halka(w, tur, m, r, adet, aci)
{
    for (var i = 0; i < adet; i++)
    {
        var a = aci + i / adet * Math.PI * 2;

        nokta(w, tur, { x: m.x + Math.cos(a) * r, y: m.y, z: m.z + Math.sin(a) * r });
    }
}

function ses(w, ad, m, duzey, perde)
{
    w.playSound("minecraft:" + ad, m.x, m.y, m.z, duzey, perde);
}
