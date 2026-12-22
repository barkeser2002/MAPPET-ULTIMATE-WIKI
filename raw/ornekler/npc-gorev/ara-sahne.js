/*
 * ara-sahne.js
 * Zaman çizelgesiyle yürüyen ara sahne: kamera, oyuncu olarak NPC'ler, konuşma, ses ve efekt.
 *
 * Bağlama:
 *   Sahneyi başlatan tetikleyici (NPC etkileşimi, diyalog, bölge...)  -> fonksiyon "basla"
 *   Genel tetikleyiciler > Oyuncu: giriş yaptı                        -> fonksiyon "giris" (zorunlu)
 *   Aktör NPC'lerin NPC tik tetikleyicisi                             -> fonksiyon "omur", Sıklık 20
 * Oyuncu eğilerek (Shift) sahneyi geçebilir.
 */

var AKTORLER = {
    kral:  { npc: "sahne_kral",  x: 210.5, y: 70, z: 305.5, yaw: 180 },
    casus: { npc: "sahne_casus", x: 210.5, y: 70, z: 290.5, yaw: 0 }
};

// t: sahne başından bu yana geçen tik (20 = 1 sn). Küçükten büyüğe sırala.
var ADIMLAR = [
    { t: 0,   kamera: { x: 204.5, y: 72, z: 298.5, yaw: -90, pitch: 15 } },
    { t: 5,   baslik: "§6Taht Odası", alt: "§7Aynı gece" },
    { t: 50,  yuru: { kim: "casus", x: 210.5, y: 70, z: 301.5, sure: 50 } },
    { t: 105, soz: "§eKral: §fGeç kaldın. Ne öğrendin?", sure: 60 },
    { t: 165, kamera: { x: 212.5, y: 71, z: 303.5, yaw: 150, pitch: 5 } },
    { t: 170, soz: "§8Casus: §fSarayda bir hain var majesteleri.", sure: 60 },
    { t: 230, ses: "minecraft:entity.lightning.thunder" },
    { t: 235, soz: "§eKral: §f...Adını söyle.", sure: 50 },
    { t: 290, efekt: { tur: "largesmoke", x: 210.5, y: 71, z: 301.5, adet: 40 } },
    { t: 292, kaldir: "casus" },
    { t: 300, soz: "§eKral: §fMUHAFIZLAR!", sure: 40 }
];
var BITIS = 350;
var AKTOR_TIKI = 10;                                    // kamera gidip sahne bölgesi yüklendikten sonra çağrılırlar
var STATE = "sahne.taht_odasi";                         // izleyen oyuncuda 1 olur

function basla(c)
{
    var p = c.getPlayer();

    if (!p || oku(p.getName())) return;                 // zaten izliyor

    var y = p.getPosition();

    // Geri dönüş bilgisi state'e yazılır: sahnenin ortasında çıkan oyuncu girişte eski hâline döner
    p.getStates().setString("sahne.geri", JSON.stringify({ x: y.x, y: y.y, z: y.z, yaw: p.getYaw(), pitch: p.getPitch(), mod: p.getGameMode() }));
    p.setGameMode(3);
    yaz(p.getName(), { t: 0, sira: 0, soz: "", sozBitis: 0, aktor: {} });
    dongu(c);
}

// Sahne sürdükçe her tik çalışır
function dongu(c)
{
    var ad = String(c.getPlayer().getName());
    var s = oku(ad);

    if (!s) return;

    // Oyuncu nesnesi her adımda yeniden alınır: ölüp doğan oyuncunun nesnesi değişir
    var p = c.getServer().isOnline(ad) ? c.getServer().getPlayer(ad) : null;

    if (!p) { kapat(c, ad, s); return; }                // oyundan çıktı: "giris" onu geri alır

    try
    {
        if (ilerlet(c, p, s)) { yaz(ad, s); c.scheduleScript("dongu", 0); return; }     // 0: hemen sonraki tik
    }
    catch (e) { p.send("§cSahne yarıda kesildi: " + e); }                               // oyuncu kilitli kalmasın

    kapat(c, ad, s);
    geriAl(p);
    p.getStates().setNumber(STATE, 1);
}

// Bir tiklik ilerleme; sahne bittiyse false döner
function ilerlet(c, p, s)
{
    if (s.t === AKTOR_TIKI) aktorleriCagir(c, p, s);

    while (s.sira < ADIMLAR.length && ADIMLAR[s.sira].t <= s.t) uygula(c, p, s, ADIMLAR[s.sira++]);

    if (s.t < s.sozBitis && s.t % 20 === 0) p.sendActionBar(s.soz);                     // yazı solmasın diye yenilenir

    s.t++;

    return s.t <= BITIS && !(s.t > 20 && p.isSneaking());
}

function aktorleriCagir(c, p, s)
{
    for (var ad in AKTORLER)
    {
        var a = AKTORLER[ad];
        var npc = c.getWorld().spawnNpc(a.npc, "default", a.x, a.y, a.z, a.yaw, 0, a.yaw);

        if (npc) s.aktor[ad] = String(npc.getUniqueId());
        else p.send("§cPanelde \"" + a.npc + "\" adında bir NPC yok.");
    }
}

// Güvenlik: sahne sürerken sunucu kapanırsa aktörler haritada kalmasın
function omur(c)
{
    if (c.getSubject().getTicks() > BITIS + 100) c.getSubject().remove();
}

function uygula(c, p, s, a)
{
    if (a.kamera)
    {
        p.setPosition(a.kamera.x, a.kamera.y, a.kamera.z);
        p.lockPosition(a.kamera.x, a.kamera.y, a.kamera.z);
        p.lockRotation(a.kamera.yaw, a.kamera.pitch, a.kamera.yaw);
    }

    if (a.baslik) { p.sendTitle(a.baslik); p.sendSubtitle(a.alt || ""); }
    if (a.soz) { s.soz = a.soz; s.sozBitis = s.t + a.sure; p.sendActionBar(a.soz); }
    if (a.ses) p.playStaticSound(a.ses, 1, 1);

    if (a.efekt)
    {
        c.getWorld().spawnParticles(p, mappet.getParticleType(a.efekt.tur), true, a.efekt.x, a.efekt.y, a.efekt.z, a.efekt.adet, 0.4, 0.8, 0.4, 0.02);
    }

    var npc = aktorBul(c, s, a.yuru ? a.yuru.kim : a.kaldir);

    if (npc && a.yuru) npc.moveTo("linear", a.yuru.sure, a.yuru.x, a.yuru.y, a.yuru.z, false);
    if (npc && a.kaldir) npc.remove();
}

function aktorBul(c, s, ad)
{
    return ad && s.aktor[ad] ? c.getServer().getEntity(s.aktor[ad]) : null;
}

function kapat(c, ad, s)
{
    for (var kim in s.aktor)
    {
        var npc = aktorBul(c, s, kim);

        if (npc) npc.remove();
    }

    mappet.set("sahne." + ad, "");
}

function geriAl(p)
{
    var ham = String(p.getStates().getString("sahne.geri"));

    if (!ham) return;

    var g = JSON.parse(ham);

    p.unlockPosition();
    p.unlockRotation();
    p.setPosition(g.x, g.y, g.z);
    p.setRotations(g.pitch, g.yaw, g.yaw);
    p.setGameMode(g.mod);
    p.getStates().reset("sahne.geri");
}

// Sahne sırasında oyundan çıkan (ya da sunucu kapanan) oyuncu izleyici modunda kilitli kalmasın
function giris(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    mappet.set("sahne." + p.getName(), "");
    geriAl(p);
}

function oku(ad)
{
    var ham = mappet.get("sahne." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s)
{
    mappet.set("sahne." + ad, JSON.stringify(s));
}
