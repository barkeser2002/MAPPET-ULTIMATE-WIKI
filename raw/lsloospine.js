var TELEKINEZI_MENZIL    = 5;
var TELEKINEZI_ACI_ESIGI = 15;

// Hologram oluşunca hedef GM3 (izleyici) olur, bu süre sonunda eski moduna döner
var GM3_SURE_SN = 10;            // saniye (istediğin süreye değiştir)
var K_ESKI_MOD = "tele_eski_mod"; // Hedef state: eski oyun modu
var K_AKTIF = "tele_gm3_aktif";   // Hedef state: GM3 sayacı çalışıyor mu (1/0)
var K_TOK = "tele_gm3_tok";       // Hedef state: sayaç kimliği (yeniden tetiklenirse eskisi iptal olur)

function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer())
    {
        return;
    }

    var hedef = hedefBul(c, oyuncu);

    if (!hedef)
    {
        oyuncu.send("§eBakışınızda Kimse Saptanamadı (" + TELEKINEZI_MENZIL + " Blok Içerisinde)");
        return;
    }

    // Op gerektirmez: komut sunucu yetkisiyle calisir
    c.executeCommand("mp event trigger " + hedef.getName() + " VoidlarSpine");

    // Hologram oluştuktan sonra: hedef otomatik GM3, süre bitince eski moda
    if (hedef.isPlayer())
    {
        gm3Baslat(c, hedef);
    }
}

// Hedefi GM3 yapar ve süre sonunda eski moduna döndürecek sayacı başlatır
function gm3Baslat(c, hedef)
{
    var st = hedef.getStates();

    // Zaten sayaç çalışıyorsa EN BAŞTAKİ modu koru (GM3'ü "eski mod" sanma)
    if (Number(st.getNumber(K_AKTIF)) !== 1)
    {
        st.setNumber(K_ESKI_MOD, Number(hedef.getGameMode()));
        st.setNumber(K_AKTIF, 1);
    }

    var tok = Number(st.getNumber(K_TOK)) + 1;

    st.setNumber(K_TOK, tok);
    hedef.setGameMode(3);

    c.setValue("ad", String(hedef.getName()));
    c.setValue("tok", tok);
    c.scheduleScript("gm3Bitir", Math.round(GM3_SURE_SN * 20));
}

// Süre doldu: eski oyun moduna geri dön
function gm3Bitir(c)
{
    var hedef = c.getServer().getPlayer(String(c.getValue("ad")));

    if (hedef === null || hedef === undefined) return; // çıkış yaptıysa yapılacak bir şey yok (state kalır)

    var st = hedef.getStates();

    // Bu arada yeniden tetiklendiyse bu sayaç iptal, yenisi bitirecek
    if (Number(c.getValue("tok")) !== Number(st.getNumber(K_TOK))) return;
    if (Number(st.getNumber(K_AKTIF)) !== 1) return;

    hedef.setGameMode(Number(st.getNumber(K_ESKI_MOD)));
    st.setNumber(K_AKTIF, 0);
}

function hedefBul(c, oyuncu)
{
    var world = c.getWorld();
    var pos = oyuncu.getPosition();
    var rot = oyuncu.getRotations();

    var eyeY = pos.y + 1.62;
    var yawRad = rot.z * (Math.PI / 180);
    var pitchRad = rot.x * (Math.PI / 180);

    var dirX = -Math.sin(yawRad) * Math.cos(pitchRad);
    var dirY = -Math.sin(pitchRad);
    var dirZ = Math.cos(yawRad) * Math.cos(pitchRad);

    var yakinlar = world.getEntities(pos.x, pos.y, pos.z, TELEKINEZI_MENZIL + 1);
    var enIyiHedef = null;
    var enIyiAci = TELEKINEZI_ACI_ESIGI;

    for (var i = 0; i < yakinlar.length; i++)
    {
        var e = yakinlar[i];

        if (!e || e.isSame(oyuncu) || !(e.isPlayer() || e.isNpc()))
        {
            continue;
        }

        var ePos = e.getPosition();
        var toX = ePos.x - pos.x;
        var toY = (ePos.y + 1.0) - eyeY;
        var toZ = ePos.z - pos.z;
        var mesafe = Math.sqrt(toX * toX + toY * toY + toZ * toZ);

        if (mesafe > TELEKINEZI_MENZIL || mesafe < 0.01)
        {
            continue;
        }

        var nx = toX / mesafe;
        var ny = toY / mesafe;
        var nz = toZ / mesafe;

        var dot = dirX * nx + dirY * ny + dirZ * nz;
        var aci = Math.acos(Math.max(-1, Math.min(1, dot))) * (180 / Math.PI);

        if (aci < enIyiAci)
        {
            enIyiAci = aci;
            enIyiHedef = e;
        }
    }

    return enIyiHedef;
}