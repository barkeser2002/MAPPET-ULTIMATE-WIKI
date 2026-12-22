// =====================================================
//  MORPH KAYIT + MORF SECICI (Mappet 1.12.2)  - TEK SCRIPT
//
//  GIRIS FONKSIYONLARI (Mappet tetikleyicileri):
//    main          -> Script calistirilinca "Kimin Morfuna Donusmek Istiyorsun?" GUI'si acilir
//    oyuncuGirdi   -> Player Login'e bagla   (oyuncunun morf kaydi baslar)
//    oyuncuCikti   -> Player Logout'a bagla  (oyuncunun kaydi durur)
//
//  Her oyuncunun morf degisimleri kaydedilir (mh_* state'leri, Morph Geri Al scripti okur).
//  Her oyuncunun SON morfu sunucu genelinde de tutulur: cevrimdisi olsa bile
//  GUI'de gosterilir ve "Don" ile senin karakterin o morfa doner.
// =====================================================

// =====================================================
//  MORPH KAYIT - Script 1/2 (Mappet 1.12.2)  [v5 - OYUNCU BASINA, GIRINCE ACILIR / CIKINCA DURUR]
//
//  * Bir oyuncu sunucuya GIRINCE sadece O oyuncunun morph degisimleri kaydedilmeye baslar.
//  * O oyuncu CIKINCA sadece onun kaydi durur (ve istersen gecmisi silinir).
//  * Mesaj yok, kimseye bildirim gitmez.
//  * Her oyuncunun kendi donguleri vardir; biri durunca digerleri etkilenmez.
//  * Gecmis oyuncunun kendi state'inde tutulur (mh_*); "Morph Geri Al" (Script 2) bunlari okur.
//
//  MAPPET'TE BAGLAMAN GEREKENLER (tetikleyici -> bu script):
//    Player Login   -> fonksiyon: oyuncuGirdi
//    Player Logout  -> fonksiyon: oyuncuCikti
//  (Tetikleyicide "subject" girip/cikan oyuncu olmali; Mappet'te oyle gelir.)
//  Istege bagli: scripti elle (main) calistiran kisinin kaydini baslatir.
// =====================================================

var KONTROL_TICK = 4;            // Kac tick'te bir kontrol (4 = saniyede 5)
var MAKS_GECMIS = 20;            // Bir oyuncu icin tutulacak en fazla kayit
var SILME_DAKIKA = 60;           // Her oyuncunun gecmisi bu kadar dakikada bir silinir (0 = kapali)
var CIKINCA_TEMIZLE = true;      // true: oyuncu cikinca gecmisi de silinir

var MORPH_YOK = "__yok__";       // Script 2 ile AYNI olmali

function sayi(st, anahtar)
{
    var n = Number(st.getNumber(anahtar));

    return isNaN(n) ? 0 : n;
}

function morphMetni(p)
{
    var m = p.getMorph();

    return m ? String(mappet.toNBT(m).stringify()) : MORPH_YOK;
}

function gecmisEkle(st, metin)
{
    var n = sayi(st, "mh_n");

    if (n >= MAKS_GECMIS)
    {
        for (var i = 0; i < n - 1; i++)
        {
            st.setString("mh_" + i, st.getString("mh_" + (i + 1)));
        }

        st.reset("mh_" + (n - 1));
        n = n - 1;
    }

    st.setString("mh_" + n, metin);
    st.setNumber("mh_n", n + 1);
    st.setString("mh_son", metin);
}

function gecmisiTemizle(st)
{
    var n = sayi(st, "mh_n");

    for (var i = 0; i < n; i++)
    {
        st.reset("mh_" + i);
    }

    st.reset("mh_n");
    st.reset("mh_son");
    st.reset("mh_geri");
    st.reset("mh_ax");
    st.reset("mh_ay");
    st.reset("mh_az");
    st.reset("mh_ab");
}

// ---------------------------------------------------
//  Bir oyuncu icin kaydi baslat (eski dongusu varsa yenisi onu bitirir)
// ---------------------------------------------------
function kayitBaslat(c, p)
{
    if (!p || !p.isPlayer()) return;

    var st = p.getStates();
    var kimlik = sayi(st, "mh_kimlik") + 1;

    st.setNumber("mh_kimlik", kimlik);
    st.setNumber("mh_aktif", 1);

    gecmisiTemizle(st);
    st.setNumber("mh_silme", Date.now());

    dongu(c, String(p.getName()), kimlik);
}

function kayitDurdur(p)
{
    if (!p) return;

    var st = p.getStates();

    st.setNumber("mh_aktif", 0);
    st.setNumber("mh_kimlik", sayi(st, "mh_kimlik") + 1);

    if (CIKINCA_TEMIZLE) gecmisiTemizle(st);
}

// ---------------------------------------------------
//  TETIKLEYICILER
// ---------------------------------------------------
function oyuncuGirdi(c)
{
    try { kayitBaslat(c, c.getSubject()); } catch (e) {}
}

function oyuncuCikti(c)
{
    try { kayitDurdur(c.getSubject()); } catch (e) {}
}

// Elle calistirilirsa: calistiran kisinin kaydini (yeniden) baslatir

// ---------------------------------------------------
//  OYUNCU BASINA DONGU
// ---------------------------------------------------
// Sunucu state'ine: son_<isim> = en son morf, son_liste = bu scripte kayit olan isimler (JSON)
function sonMorfKaydet(c, isim, metin)
{
    try
    {
        var sv = c.getServer().getStates();

        sv.setString("son_" + isim, metin);

        var liste = [];
        var ham = String(sv.getString("son_liste"));

        if (ham !== "" && ham !== "null" && ham !== "undefined") liste = JSON.parse(ham);

        if (liste.indexOf(isim) < 0)
        {
            liste.push(isim);
            sv.setString("son_liste", JSON.stringify(liste));
        }
    }
    catch (e) {}
}

function dongu(c, isim, kimlik)
{
    var p = null;
    var st = null;

    // 1) Dongu hala gecerli mi? (degilse biter, yeniden planlanmaz)
    try
    {
        p = c.getServer().getPlayer(isim);

        if (!p) return;   // oyuncu cevrimdisi

        st = p.getStates();

        if (sayi(st, "mh_aktif") !== 1 || sayi(st, "mh_kimlik") !== kimlik) return;   // durduruldu / yeni dongu basladi
    }
    catch (e0)
    {
        return;
    }

    // 2) Sonraki turu ONCE planla: asagida hata olsa da dongu olmez
    try
    {
        c.scheduleScript(KONTROL_TICK, function (ctx)
        {
            dongu(ctx, isim, kimlik);
        });
    }
    catch (ep)
    {
        mappet.getLogger().error("morph_kayit planlama hatasi: " + ep);
    }

    // 3) Kayit
    try
    {
        if (SILME_DAKIKA > 0 && (Date.now() - sayi(st, "mh_silme")) >= SILME_DAKIKA * 60000)
        {
            gecmisiTemizle(st);
            st.setNumber("mh_silme", Date.now());
        }

        if (sayi(st, "mh_geri") === 1) return;   // Script 2 geri sariyor

        var simdi = morphMetni(p);

        if (!st.has("mh_son") || String(st.getString("mh_son")) !== simdi)
        {
            gecmisEkle(st, simdi);

            // Sunucu geneli son morf kaydi: oyuncu cevrimdisi olsa bile morf secici okuyabilsin
            sonMorfKaydet(c, isim, simdi);
        }
    }
    catch (err)
    {
        mappet.getLogger().error("morph_kayit hata: " + err);
    }
}

// ---------------------------------------------------
//  MORF SECICI (GUI)
// ---------------------------------------------------
var W = 300;
var H = 304;
var SAYFA = 4;            // sayfa basina kisi (2 x 2)
var KART_W = 132;
var KART_H = 96;
var SATIR_Y = [76, 180];  // iki satirin ust koordinatlari
var SUTUN_X = [14, 154];  // iki sutunun sol koordinatlari

function argb(a, rgb) { return (a * 16777216 + rgb) | 0; }

function yer(comp, x, y, w, h)
{
    comp.rx(0.5, Math.round(x - W / 2)).ry(0.5, Math.round(y - H / 2)).wh(Math.round(w), Math.round(h));

    return comp;
}

function durumOku(st, anahtar)
{
    try
    {
        var s = String(st.getString(anahtar));

        return (s === "null" || s === "undefined") ? "" : s;
    }
    catch (e) { return ""; }
}

// Listeyi okur: [{ad, morf, cevrimici}]
function kisileriOku(c)
{
    var sv = c.getServer().getStates();
    var ham = durumOku(sv, "son_liste");
    var isimler = [];

    try { if (ham !== "") isimler = JSON.parse(ham); } catch (e) { isimler = []; }

    var sonuc = [];

    for (var i = 0; i < isimler.length; i++)
    {
        var ad = String(isimler[i]);
        var morf = durumOku(sv, "son_" + ad);
        var cevrimici = false;

        try { cevrimici = c.getServer().getPlayer(ad) !== null; } catch (e) {}

        if (morf === "") continue;

        sonuc.push({ ad: ad, morf: morf, cevrimici: cevrimici });
    }

    sonuc.sort(function (a, b) { return a.ad.toLowerCase() < b.ad.toLowerCase() ? -1 : 1; });

    return sonuc;
}

// Renkli, parlak arka plan: gradyan + neon cerceve + kose vurgulari
function panelCiz(ui)
{
    var g = ui.graphics();

    yer(g, 0, 0, W, H);

    g.shadow(0, 0, W, H, argb(0x77, 0xB040FF), argb(0, 0xB040FF), 10);
    g.gradient(0, 0, W, H, argb(0xF6, 0x12062A), argb(0xF6, 0x03040E));

    // Ust serit: mor -> camgobegi gecisli
    g.gradient(1, 1, W - 2, 34, argb(0xFF, 0x6A1FB8), argb(0xFF, 0x0E5F7A));
    g.rect(1, 35, W - 2, 1, argb(0xFF, 0x38E8FF));

    // Dis cerceve (neon)
    var cerceve = argb(0xFF, 0x9B4DFF);
    var cam = argb(0xFF, 0x38E8FF);

    g.rect(0, 0, W, 1, cerceve);
    g.rect(0, H - 1, W, 1, cerceve);
    g.rect(0, 0, 1, H, cerceve);
    g.rect(W - 1, 0, 1, H, cerceve);

    g.rect(0, 0, 18, 2, cam);
    g.rect(W - 18, 0, 18, 2, cam);
    g.rect(0, H - 2, 18, 2, cam);
    g.rect(W - 18, H - 2, 18, 2, cam);
}

// Tek kart: kart zemini + cerceve + ust serit (cevrimici ise yesil, degilse mor)
function kartCiz(ui, x, y, cevrimici)
{
    var g = ui.graphics();

    var mor = argb(0xFF, 0x9B4DFF);
    var yesil = argb(0xFF, 0x4DFF9B);

    g.shadow(x, y, KART_W, KART_H, argb(0x55, cevrimici ? 0x4DFF9B : 0x9B4DFF), argb(0, 0x9B4DFF), 6);
    g.gradient(x, y, KART_W, KART_H, argb(0xEE, 0x241048), argb(0xEE, 0x0A0A1E));

    var kn = cevrimici ? yesil : mor;

    g.rect(x, y, KART_W, 1, kn);
    g.rect(x, y + KART_H - 1, KART_W, 1, kn);
    g.rect(x, y, 1, KART_H, kn);
    g.rect(x + KART_W - 1, y, 1, KART_H, kn);
}

// Kart icindeki yazi/buton yerlestirme
function kartYazi(ui, ad, cevrimici, x, y)
{
    var etk = ui.label((cevrimici ? "● " : "○ ") + ad);

    yer(etk, x + 4, y + 4, KART_W - 8, 12);
    etk.color(cevrimici ? 0x7CFFB0 : 0xB9B0DD);
    etk.labelAnchor(0.5, 0.5);
}

function kartMorf(ui, morfNbt, x, y)
{
    if (morfNbt === "__yok__")
    {
        var yok = ui.label("Morf yok");

        yer(yok, x, y + 40, KART_W, 14);
        yok.color(0x8888AA);
        yok.labelAnchor(0.5, 0.5);

        return;
    }

    try
    {
        var m = mappet.createMorph(morfNbt);

        if (m)
        {
            var pv = ui.morph(m);

            pv.position(0, 0.9, 0).rotation(-5, 24).distance(3.2).fov(40);
            yer(pv, x + 4, y + 16, KART_W - 8, 50);
        }
    }
    catch (e)
    {
        var hata = ui.label("Önizleme yok");

        yer(hata, x, y + 40, KART_W, 14);
        hata.color(0x8888AA);
        hata.labelAnchor(0.5, 0.5);
    }
}

// Isimden morf bulur: oyuncu cevrimiciyse AKTIF morfu, degilse son kaydedilen morfu dondurur. Yoksa "".
function morfBul(c, ad)
{
    var sv = c.getServer().getStates();
    var temiz = String(ad).trim();

    if (temiz === "") return "";

    // 1) Oyuncu cevrimiciyse: su anki (aktif) morfu al
    try
    {
        var canli = c.getServer().getPlayer(temiz);

        if (canli)
        {
            var cm = canli.getMorph();

            return cm ? String(mappet.toNBT(cm).stringify()) : "__yok__";
        }
    }
    catch (e0) {}

    // 2) Cevrimdisiyse: son kaydedilen morf
    var m = durumOku(sv, "son_" + temiz);

    if (m !== "") return m;

    var liste = kisileriOku(c);

    for (var i = 0; i < liste.length; i++)
    {
        if (liste[i].ad.toLowerCase() === temiz.toLowerCase()) return liste[i].morf;
    }

    return "";
}

function sayfaGoster(c, p, sayfa, ara, mesaj)
{
    var liste = kisileriOku(c);
    var toplam = Math.max(1, Math.ceil(liste.length / SAYFA));

    if (sayfa < 0) sayfa = 0;
    if (sayfa >= toplam) sayfa = toplam - 1;

    p.getStates().setNumber("ms_sayfa", sayfa);

    var ui = mappet.createUI(c, "mSecHandler").background().paused(false);

    panelCiz(ui);

    var baslik = ui.label(mesaj ? mesaj : "Kimin Morfuna Dönüşmek İstiyorsun?");

    yer(baslik, 0, 17, W, 14);
    baslik.color(mesaj ? 0xFF7A7A : 0xFFFFFF);
    baslik.labelAnchor(0.5, 0.5);

    // Isim kutusu: oyunda olmayan kisinin de son morfuna donulebilir
    var il = ui.label("İsim");

    yer(il, 14, 55, 36, 16);
    il.color(0xB9B0DD);
    il.labelAnchor(0, 0.5);

    var kutu = ui.textbox(String(ara || ""), 16).id("isim");

    yer(kutu, 52, 53, 186, 20);

    var idon = ui.button("Dön").id("isim_don");

    yer(idon, 244, 53, 42, 20);
    idon.background(argb(0xFF, 0xFF1E7A4A));


    var baslangic = sayfa * SAYFA;

    for (var k = 0; k < SAYFA; k++)
    {
        var no = baslangic + k;

        if (no >= liste.length) break;

        var kisi = liste[no];
        var sutun = k % 2;
        var satir = Math.floor(k / 2);
        var x = SUTUN_X[sutun];
        var y = SATIR_Y[satir];

        kartCiz(ui, x, y, kisi.cevrimici);
        kartYazi(ui, kisi.ad, kisi.cevrimici, x, y);
        kartMorf(ui, kisi.morf, x, y);

        var bd = ui.button("Dön").id("don_" + k);

        yer(bd, x + 8, y + KART_H - 24, KART_W - 16, 18);
        bd.background(argb(0xFF, kisi.cevrimici ? 0xFF1E7A4A : 0xFF5A2AA0));
    }

    if (liste.length === 0)
    {
        var bos = ui.label("Henüz morf kaydı yok. Önce morph_kayit çalışmalı.");

        yer(bos, 10, 120, W - 20, 14);
        bos.color(0xB9B0DD);
        bos.labelAnchor(0.5, 0.5);
    }

    var bp = ui.button("<").id("pg_prev");

    yer(bp, 14, 280, 40, 18);
    bp.background(argb(0xFF, sayfa > 0 ? 0xFF6A1FB8 : 0xFF1A1A2A));

    var sy = ui.label(liste.length + " kişi  •  " + (sayfa + 1) + " / " + toplam);

    yer(sy, 60, 280, W - 120, 18);
    sy.color(0xB9B0DD);
    sy.labelAnchor(0.5, 0.5);

    var bn = ui.button(">").id("pg_next");

    yer(bn, W - 54, 280, 40, 18);
    bn.background(argb(0xFF, sayfa < toplam - 1 ? 0xFF6A1FB8 : 0xFF1A1A2A));

    p.openUI(ui, true);
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    sayfaGoster(c, p, 0);
}

function mSecHandler(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ctx = p.getUIContext();

    if (ctx.isClosed()) return;

    var son = String(ctx.getLast());
    var st = p.getStates();
    var sayfa = Number(st.getNumber("ms_sayfa"));

    if (isNaN(sayfa)) sayfa = 0;

    var veri = ctx.getData();
    var yazilan = veri.has("isim") ? String(veri.getString("isim")) : "";

    if (son === "pg_prev" || son === "pg_next" || son === "yenile")
    {
        var yeni = son === "pg_prev" ? sayfa - 1 : (son === "pg_next" ? sayfa + 1 : sayfa);

        p.closeUI();
        sayfaGoster(c, p, yeni, yazilan, "");
        return;
    }

    if (son === "isim_don")
    {
        var morf = morfBul(c, yazilan);

        if (morf === "")
        {
            p.closeUI();
            sayfaGoster(c, p, sayfa, yazilan, "Bu isimde kayıtlı morf yok");
            return;
        }

        try
        {
            if (morf === "__yok__") p.setMorph(null);
            else p.setMorph(mappet.createMorph(morf));
        }
        catch (e)
        {
            mappet.getLogger().error("morf_secici isimden uygulanamadi: " + e);
        }

        p.closeUI();
        return;
    }

    if (son.indexOf("don_") === 0)
    {
        var k = parseInt(son.substring(4), 10);
        var liste = kisileriOku(c);
        var no = sayfa * SAYFA + k;

        if (isNaN(k) || no < 0 || no >= liste.length) return;

        var kisi = liste[no];

        try
        {
            if (kisi.morf === "__yok__") p.setMorph(null);
            else p.setMorph(mappet.createMorph(kisi.morf));
        }
        catch (e)
        {
            mappet.getLogger().error("morf_secici uygulanamadi: " + e);
        }

        p.closeUI();
    }
}