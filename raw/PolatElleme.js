// =====================================================
//  SABİT AYARLI MORPH - Mappet Script  (SADECE SAHIBI)
//  Giriş fonksiyonu: main   (çalıştır = AÇ, tekrar çalıştır = KAPAT)
//
//  Scripti çalıştırdığın andaki morph'unun AYARLARI (can, hız, yetenekler, saldırı... yani
//  morph "Settings" kısmı) kaydedilir. Sonra başka bir morph'a geçersen:
//    * Görünüş yeni morph olur
//    * Can, hız, uçma, saldırı vb. ayarlar ESKİ morph'tan aynen kalır
//    * Anlık canın (kalbin) da değişmez
//  Kapatınca (scripti tekrar çalıştır) yeni morph'un kendi ayarları geri gelir.
// =====================================================

var YETKILILER = ["oyuncuadi"];      // Sadece bu isimler (küçük harf)
var KONTROL_TICK = 2;            // Morph değişimi kontrol sıklığı (tick)
var CAN_DUZELT_TICK = 3;         // Değişimden sonra canı kaç tick boyunca düzelt

var K_AKTIF = "msabit_aktif";    // Oyuncu state: 1 = açık
var K_LOOP = "msabit_loop";      // Oyuncu state: döngü kimliği
var K_SON = "msabit_son";        // Oyuncu state: art arda basma engeli

function yetkiliMi(p)
{
    return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;
}

function hata(c, yeri, err)
{
    try
    {
        var satir = (err && err.lineNumber !== undefined) ? " (satır " + err.lineNumber + ")" : "";

        c.getSubject().send("§c[Morph hatası @" + yeri + "] §f" + String(err && err.message ? err.message : err) + satir);
    }
    catch (e) {}
}

// Oyuncunun anlık canı / en yüksek canı (Mappet'te yok, oyunun kendi fonksiyonlarıyla)
function canOku(p)
{
    try { return Number(p.getMinecraftEntity().func_110143_aS()); } catch (e) { return -1; }
}

function canYaz(p, can)
{
    if (can <= 0) return;

    try
    {
        var e = p.getMinecraftEntity();
        var max = Number(e.func_110138_aM());

        e.func_70606_a(Math.min(can, max));
    }
    catch (err) {}
}

// ---------------------------------------------------
//  AÇ / KAPAT
// ---------------------------------------------------
function main(c)
{
    try
    {
        var oyuncu = c.getSubject();

        if (!oyuncu || !oyuncu.isPlayer()) return;

        if (!yetkiliMi(oyuncu))
        {
            oyuncu.send("§c[HATA] Bu scripti kullanma yetkin yok!");

            return;
        }

        var st = oyuncu.getStates();
        var simdi = new Date().getTime();

        if (simdi - Number(st.getNumber(K_SON)) < 800) return;

        st.setNumber(K_SON, simdi);
        st.add(K_LOOP, 1); // eski döngü varsa ölür

        if (Number(st.getNumber(K_AKTIF)) === 1)
        {
            st.setNumber(K_AKTIF, 0);
            oyuncu.send("§7Sabit ayarlı morph §cKAPALI§7. Yeni morph'un kendi ayarları geçerli.");

            return;
        }

        var morph = oyuncu.getMorph();

        if (!morph)
        {
            oyuncu.send("§cÖnce bir morph'a geçmelisin, ayarları ondan kaydedilecek!");

            return;
        }

        var nbt = mappet.toNBT(morph);
        var ayar = nbt.has("Settings") ? String(nbt.getCompound("Settings").stringify()) : "";
        var zorunlu = nbt.has("ForcedSettings") ? (nbt.getBoolean("ForcedSettings") ? 1 : 0) : -1;

        st.setNumber(K_AKTIF, 1);

        c.setValue("ad", String(oyuncu.getName()));
        c.setValue("loop", Number(st.getNumber(K_LOOP)));
        c.setValue("ayar", ayar);
        c.setValue("zorunlu", zorunlu);
        c.setValue("sonMorph", String(nbt.stringify()));
        c.setValue("can", canOku(oyuncu));
        c.setValue("duzelt", 0);

        oyuncu.send("§aSabit ayarlı morph §lAÇIK§r§a. §7Artık morph değiştirsen de can/hız/yetenek ayarların bu morph'unkiyle aynı kalır.");

        c.scheduleScript("dongu", KONTROL_TICK);
    }
    catch (err) { hata(c, "main", err); }
}

// ---------------------------------------------------
//  DÖNGÜ: morph değişti mi? -> eski ayarları yeni morph'a giydir
// ---------------------------------------------------
function dongu(c)
{
    try
    {
        var o = c.getServer().getPlayer(String(c.getValue("ad")));

        if (o === null || o === undefined) return;

        var st = o.getStates();

        if (Number(st.getNumber(K_AKTIF)) !== 1 || Number(c.getValue("loop")) !== Number(st.getNumber(K_LOOP))) return;

        var can = Number(c.getValue("can"));
        var duzelt = Number(c.getValue("duzelt"));
        var morph = o.getMorph();

        if (morph)
        {
            var nbt = mappet.toNBT(morph);
            var tam = String(nbt.stringify());

            if (tam !== String(c.getValue("sonMorph")))
            {
                // Morph değişti. Canı değişimden ÖNCEKİ değere geri getireceğiz.
                var ayar = String(c.getValue("ayar"));
                var zorunlu = Number(c.getValue("zorunlu"));
                var mevcutAyar = nbt.has("Settings") ? String(nbt.getCompound("Settings").stringify()) : "";

                if (mevcutAyar !== ayar)
                {
                    if (ayar === "")
                    {
                        nbt.remove("Settings");
                    }
                    else
                    {
                        nbt.setNBT("Settings", ayar);
                    }

                    if (zorunlu >= 0) nbt.setByte("ForcedSettings", zorunlu);

                    o.setMorph(mappet.createMorph(String(nbt.stringify())));

                    // Yeni durumu "bilinen" olarak kaydet (tekrar tekrar uygulamasın)
                    var yeni = o.getMorph();

                    c.setValue("sonMorph", yeni ? String(mappet.toNBT(yeni).stringify()) : tam);
                }
                else
                {
                    c.setValue("sonMorph", tam);
                }

                duzelt = CAN_DUZELT_TICK;
            }
        }

        // Morph değişince can sıfırlanabilir: birkaç tick boyunca eski canı geri yaz
        if (duzelt > 0)
        {
            canYaz(o, can);
            duzelt -= KONTROL_TICK;
        }
        else
        {
            c.setValue("can", canOku(o));
        }

        c.setValue("duzelt", duzelt);
        c.scheduleScript("dongu", KONTROL_TICK);
    }
    catch (err) { hata(c, "dongu", err); }
}