// =====================================================
//  REGIONAL INVADER (Mappet 1.12.2)
//  Giriş: main
//
//  Bölgeyi karanlığa gömer, içindeki herkes Void'e dönüşür.
//  Süre sınırsız: güç tekrar kullanılana kadar sürer.
//  Güç aktifken tekrar kullanılırsa her şey eski haline döner.
// =====================================================

// ---------- AYARLAR ----------
var YARICAP            = 20;      // etki alanı (blok)
var KARANLIK           = true;    // bölgedekilere Blindness verilsin mi
var KULLANANA_DA_VER   = false;    // kullanan kişiye de Blindness verilsin mi
var EFEKT_SURESI       = 1000000; // saniye (pratikte sınırsız)
var SES_ACIK           = true;    // güç açılınca korkunç ses çalsın mı

// \u00a7f = beyaz, \u00a77 = gri, \u00a7l = kalın, \u2620 = kuru kafa
var MESAJ = "\u00a7l\u00a7f\u2620 [THE VOID] \u2620 \u00a7r\u00a7l\u00a77Etraf Karanlığa Gömülüyor... Herkes VOID'e Dönüşüyor..";

// Çalacak sesler: [ses adı, pitch] (pitch düşük = daha korkunç)
var SESLER = [
    ["entity.wither.spawn", 0.6],
    ["ambient.cave", 0.5]
];

// Void morph NBT'si
var VOID_NBT = '{CustomPose:{Size:[0.6f,1.8f,0.6f],Poses:{right_arm:{P:[-6.0f,-2.0f,0.0f],R:[-0.0f,2.1E-5f,-1.000004f],C:-16777216,F:1b},left_leg:{P:[2.0f,-12.0f,0.0f],C:-16777216},right_armwear:{P:[0.0f,-4.0f,0.0f]},outer:{P:[0.0f,4.0f,0.0f],C:-16777216},left_legwear:{P:[0.0f,-6.0f,0.0f]},body:{P:[0.0f,8.0f,0.0f],C:-16777216},bodywear:{P:[0.0f,-6.0f,0.0f],C:-16777216},head:{P:[0.0f,8.0f,0.0f],C:-16777216,F:1b},left_arm:{P:[6.0f,-2.0f,0.0f],C:-16777216,F:1b},right_leg:{P:[-2.0f,-12.0f,0.0f],C:-16777216},right_legwear:{P:[0.0f,-6.0f,0.0f]},anchor:{P:[0.0f,0.4375f,0.0f],S:[1.0f,0.01f,4.5f],C:16777215},left_armwear:{P:[0.0f,-4.0f,0.0f],C:-16777216}}},Name:"blockbuster.fred",ForcedSettings:0b}';

// ---------- YARDIMCI FONKSİYONLAR ----------

// Komutu çalıştırır (hangi yöntem varsa onu kullanır)
function komut(c, cmd)
{
    try { c.executeCommand(cmd); return; } catch (e1) {}
    try { c.getServer().executeCommand(cmd); return; } catch (e2) {}

    mappet.getLogger().error("regional_invader komut calistirilamadi: " + cmd);
}

function karanlikVer(c, o)
{
    komut(c, "effect " + o.getName() + " minecraft:blindness " + EFEKT_SURESI + " 0 true");
}

function karanlikAl(c, o)
{
    // Süre 0 = efekti kaldırır
    komut(c, "effect " + o.getName() + " minecraft:blindness 0");
}

// Oyuncuya korkunç sesleri çalar
function sesCal(c, o)
{
    if (!SES_ACIK) return;

    for (var i = 0; i < SESLER.length; i++)
    {
        komut(c, "playsound " + SESLER[i][0] + " master " + o.getName() + " ~ ~ ~ 1 " + SESLER[i][1]);
    }
}

// Mesaj + ses
function duyur(c, o)
{
    o.send(MESAJ);
    sesCal(c, o);
}

// Bölgedeki oyuncuları döndürür (Invader hariç)
function bolgedekiler(c, p)
{
    var liste = [];
    var hepsi = c.getServer().getAllPlayers();
    var m = p.getPosition();

    for (var i = 0; i < hepsi.length; i++)
    {
        var o = hepsi[i];

        if (o.isSame(p)) continue;

        var op = o.getPosition();
        var dx = op.x - m.x;
        var dy = op.y - m.y;
        var dz = op.z - m.z;

        if (Math.sqrt(dx * dx + dy * dy + dz * dz) <= YARICAP) liste.push(o);
    }

    return liste;
}

function voidYap(c, o)
{
    // Eski morph'u sakla (varsa), sonra geri yüklemek için
    try
    {
        var eski = o.getMorph();

        o.getStates().setString("ri_eski", eski ? eski.toNBT().toString() : "");
    }
    catch (err) {}

    o.setMorph(mappet.createMorph(VOID_NBT));

    if (KARANLIK) karanlikVer(c, o);

    duyur(c, o);
}

function eskiyeDondur(c, o)
{
    var eski = "";

    try { eski = o.getStates().getString("ri_eski"); } catch (err) {}

    // Eski morph yoksa null = normal skin
    o.setMorph(eski ? mappet.createMorph(eski) : null);

    karanlikAl(c, o);
}

// ---------- ANA FONKSİYON ----------
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();

    // Aktifse: bitir
    if (st.getNumber("ri_aktif") == 1)
    {
        var isimler = String(st.getString("ri_hedefler")).split(",");

        for (var i = 0; i < isimler.length; i++)
        {
            if (!isimler[i]) continue;

            var h = c.getServer().getPlayer(isimler[i]);

            if (h) eskiyeDondur(c, h);
        }

        // Kullananın karanlığını da kaldır
        karanlikAl(c, p);

        st.setNumber("ri_aktif", 0);
        st.setString("ri_hedefler", "");
        return;
    }

    // Değilse: başlat
    var hedefler = bolgedekiler(c, p);
    var kayit = [];

    for (var j = 0; j < hedefler.length; j++)
    {
        voidYap(c, hedefler[j]);
        kayit.push(hedefler[j].getName());
    }

    // Kullanan kişiye de mesaj, ses ve Blindness
    duyur(c, p);

    if (KULLANANA_DA_VER) karanlikVer(c, p);

    st.setNumber("ri_aktif", 1);
    st.setString("ri_hedefler", kayit.join(","));
}