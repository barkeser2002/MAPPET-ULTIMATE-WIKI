// savusturma.js - Savuşturma
// Vuruştan hemen önce basılırsa hasarı siler ve saldırana karşılık verir
// Bağlama: sağ tık ve entity_attacked -> main, saldiri
// MAPPET ULTIMATE WIKI: ornekler/guc-efekt/savusturma.md (oyunda denenmedi)

var AYAR = { pencere: 500, kusursuz: 150, hasar: 4, bekleme: 2.5 };

var PENCERE = {};       // oyuncu adı -> pencerenin açıldığı an (milisaniye)

// Eşya: savuşturma penceresini açar
function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "savustur_bekleme", AYAR.bekleme)) return;

    PENCERE[String(p.getName())] = Date.now();

    p.swingArm();
    fx(p.getWorld(), "sweepAttack", ileri(goz(p), p.getLook(), 1), 1, 0, 0);
    ses(p.getWorld(), "item.armor.equip_iron", goz(p), 0.7, 1.4);
}

// entity_attacked tetikleyicisi: sunucudaki her saldırıda çalışır, erken çıkmak önemli
function saldiri(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), acilis = PENCERE[ad];

    if (!acilis) return;

    var gecen = Date.now() - acilis;

    if (gecen > AYAR.pencere)
    {
        delete PENCERE[ad];
        return;
    }

    var saldiran = c.getObject();

    if (!saldiran || saldiran.isSame(p)) return;        // düşme, ateş gibi hasarlar savuşturulmaz

    delete PENCERE[ad];         // bir pencere bir vuruşu karşılar
    c.cancel();
    karsilik(c, p, saldiran, gecen <= AYAR.kusursuz);
}

function karsilik(c, p, saldiran, kusursuz)
{
    var w = p.getWorld(), m = ileri(goz(p), p.getLook(), 0.8);

    fx(w, "fireworksSpark", m, kusursuz ? 30 : 12, 0.1, 0.2);
    ses(w, "item.shield.block", m, 1, kusursuz ? 1.6 : 1);

    p.sendActionBar(kusursuz ? "§e§lKUSURSUZ SAVUŞTURMA" : "§aSavuşturuldu");

    if (kusursuz) p.getStates().reset("savustur_bekleme");

    if (!saldiran.isLivingBase()) return;

    savur(saldiran, p.getPosition(), kusursuz ? 1.2 : 0.7, 0.35);
    saldiran.applyPotion(mappet.getPotion("slowness"), 30, 2, true);

    // olay bitmeden hasar verme; bir tick sonra ver
    c.scheduleScript(1, function (ctx)
    {
        if (saldiran.getHp() > 0) saldiran.damageAs(p, AYAR.hasar * (kusursuz ? 2 : 1));
    });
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

// Oyuncunun göz noktası
function goz(p)
{
    var pos = p.getPosition();

    return { x: pos.x, y: pos.y + p.getEyeHeight(), z: pos.z };
}

// a noktasından yon yönünde d blok ilerisi
function ileri(a, yon, d)
{
    return { x: a.x + yon.x * d, y: a.y + yon.y * d, z: a.z + yon.z * d };
}

// Varlığı m noktasından uzağa iter
function savur(e, m, guc, yukari)
{
    var pos = e.getPosition();
    var dx = pos.x - m.x, dz = pos.z - m.z;
    var uz = Math.sqrt(dx * dx + dz * dz) || 1;

    e.addMotion(dx / uz * guc, yukari, dz / uz * guc);
}

// Parçacık. Tür adı yanlışsa hata vermez, yalnızca çizmez
function fx(w, ad, m, adet, yayilim, hiz)
{
    var tur = mappet.getParticleType(ad);

    if (tur) w.spawnParticles(tur, true, m.x, m.y, m.z, adet, yayilim, yayilim, yayilim, hiz);
}

function ses(w, ad, m, duzey, perde)
{
    w.playSound("minecraft:" + ad, m.x, m.y, m.z, duzey, perde);
}
