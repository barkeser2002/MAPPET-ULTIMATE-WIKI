// ==========================================
// ZORLA BAKIS - kamera OyuncuAdi'ya kilitlenir
// Mappet / Minecraft 1.12.2   (script: ZorlaBakis.js)
// main  -> scripti calistirilan oyuncunun bakisi OyuncuAdi'ya kilitlenir (ac/kapat)
// kapat -> kilidi kaldirir
// ==========================================

var HEDEF = "OyuncuAdi";          // bakisin kilitlenecegi oyuncu
var SCRIPT_ADI = "ZorlaBakis.js";
var SURE = 0;                 // otomatik bitis suresi (tick). 0 = elle kapatilana kadar
var YUMUSAK = 1.0;            // 1.0 = anlik kilit, 0.3 gibi dusuk deger = yumusak donus
var GOZ_YUKSEKLIK = 1.4;      // OyuncuAdi'nin neresine bakilsin (1.62 = goz, 1.0 = govde)
var K_AKTIF = "zb_aktif";
var K_KIMLIK = "zb_kimlik";

function aciFarki(a, b)
{
    var f = b - a;

    while (f > 180) { f -= 360; }
    while (f < -180) { f += 360; }

    return f;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) { return; }

    var st = p.getStates();

    // Aciksa kapat
    if (st.getNumber(K_AKTIF) === 1)
    {
        st.setNumber(K_AKTIF, 0);
        p.send("[Bakis] Kilit kaldirildi.");
        return;
    }

    if (p.getName() === HEDEF)
    {
        p.send("[Bakis] Kendine kilitlenemezsin. Baska bir oyuncuda calistir.");
        return;
    }

    var kimlik = st.getNumber(K_KIMLIK) + 1;

    st.setNumber(K_KIMLIK, kimlik);
    st.setNumber(K_AKTIF, 1);
    p.send("[Bakis] Bakisin " + HEDEF + " oyuncusuna kilitlendi.");

    var ad = String(p.getName());
    var sayac = 0;

    function dongu(ctx)
    {
        var oyuncu = ctx.getServer().getPlayer(ad);

        if (!oyuncu) { return; }

        var s = oyuncu.getStates();

        if (s.getNumber(K_AKTIF) !== 1 || s.getNumber(K_KIMLIK) !== kimlik) { return; }

        var hedef = ctx.getServer().getPlayer(HEDEF);

        if (!hedef)
        {
            s.setNumber(K_AKTIF, 0);
            oyuncu.send("[Bakis] " + HEDEF + " cevrimdisi, kilit kaldirildi.");
            return;
        }

        var a = oyuncu.getPosition();
        var h = hedef.getPosition();

        var dx = h.x - a.x;
        var dy = (h.y + GOZ_YUKSEKLIK) - (a.y + 1.62);
        var dz = h.z - a.z;
        var yatay = Math.sqrt(dx * dx + dz * dz);

        var hedefYaw = Math.atan2(-dx, dz) * 180 / Math.PI;
        var hedefPitch = -Math.atan2(dy, yatay) * 180 / Math.PI;

        var yaw = Number(oyuncu.getYaw());
        var pitch = Number(oyuncu.getPitch());

        var yeniYaw = yaw + aciFarki(yaw, hedefYaw) * YUMUSAK;
        var yeniPitch = pitch + (hedefPitch - pitch) * YUMUSAK;

        try { oyuncu.setRotations(yeniPitch, yeniYaw, yeniYaw); }
        catch (e) {}

        sayac++;

        if (SURE > 0 && sayac >= SURE)
        {
            s.setNumber(K_AKTIF, 0);
            oyuncu.send("[Bakis] Sure doldu, kilit kaldirildi.");
            return;
        }

        ctx.scheduleScript(1, dongu);
    }

    c.scheduleScript(1, dongu);
}

function kapat(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) { return; }

    p.getStates().setNumber(K_AKTIF, 0);
    p.send("[Bakis] Kilit kaldirildi.");
}

// Komutlar (kilitlenecek oyuncunun adini yaz, o oyuncunun bakisi OyuncuAdi'ya kilitlenir):
//   /mp script exec <oyuncu> ZorlaBakis.js main
//   /mp script exec <oyuncu> ZorlaBakis.js kapat