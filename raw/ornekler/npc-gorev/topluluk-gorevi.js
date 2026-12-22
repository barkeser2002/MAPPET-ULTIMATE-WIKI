/*
 * topluluk-gorevi.js
 * Bütün sunucunun birlikte tamamladığı bağış görevi: ortak sayaç, katkı sırası ve kişisel ödül.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "topluluk-gorevi", fonksiyon "main"
 * Elde bağış eşyasıyla sağ tık bağışlar, başka her durumda pano açılır.
 */

var AD = "Usta Mimar";
var PROJE = "kopru";                                    // yeni proje başlatmak için değiştir
var BASLIK = "Köprünün onarımı";
var ESYA = "minecraft:stonebrick";
var ESYA_ADI = "taş tuğla";
var HEDEF = 2000;
var EN_AZ_KATKI = 64;                                   // ödül için gereken katkı
var ODUL = { esya: "minecraft:diamond", adet: 4 };

// Hedef dolunca bir kez, sırayla çalışır. clone için iki alan da o anda yüklü olmalı (yakınında oyuncu bulunmalı).
var BITIS_KOMUTLARI = [
    "clone 10 10 10 40 20 20 500 60 500",
    "playsound minecraft:ui.toast.challenge_complete master @a ~ ~ ~ 100000 1"
];

function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var st = c.getServer().getStates();
    var on = "topluluk." + PROJE;
    var el = p.getMainItem();

    if (st.getNumber(on + ".bitti") === 1) { odulVer(p, st, on); return; }

    if (!el || el.isEmpty() || String(el.getItem().getId()) !== ESYA) { pano(p, st, on); return; }

    var adet = Math.min(el.getCount(), HEDEF - st.getNumber(on + ".toplam"));

    if (adet === el.getCount()) p.setMainItem(mappet.createItem("minecraft:air"));
    else { el.setCount(el.getCount() - adet); p.setMainItem(el); }

    var toplam = st.add(on + ".toplam", adet);
    var benim = st.add(on + ".katki." + p.getName(), adet);

    p.send("§6[" + AD + "] §f" + adet + " " + ESYA_ADI + " aldım, sağ ol. §8(senin katkın: " + benim + ")");
    p.sendActionBar(cubuk(toplam) + " §f" + toplam + "/" + HEDEF);
    npc.swingArm();

    if (toplam >= HEDEF) tamamla(c, st, on);
}

function tamamla(c, st, on)
{
    st.setNumber(on + ".bitti", 1);
    c.send("§6§l" + BASLIK + " tamamlandı! §r§fEmeği geçenler ödülünü " + AD + " ile konuşup alabilir.");

    for (var i = 0; i < BITIS_KOMUTLARI.length; i++)
    {
        if (c.executeCommand(BITIS_KOMUTLARI[i]) === 0) c.getPlayer().send("§cÇalışmayan komut: " + BITIS_KOMUTLARI[i]);
    }
}

function odulVer(p, st, on)
{
    var katki = st.getNumber(on + ".katki." + p.getName());
    var alindi = on + ".odul." + p.getName();

    if (katki < EN_AZ_KATKI || st.getNumber(alindi) === 1)
    {
        p.send("§6[" + AD + "] §f" + (katki < EN_AZ_KATKI ? "Köprü bitti, bir dahakine senden de bekleriz." : "Köprü hâlâ sapasağlam!"));
        return;
    }

    st.setNumber(alindi, 1);
    p.giveItem(mappet.createItem(ODUL.esya, ODUL.adet), true, true);
    p.send("§6[" + AD + "] §f" + katki + " " + ESYA_ADI + " taşıdın. Bu senin hakkın.");
}

function pano(p, st, on)
{
    var toplam = st.getNumber(on + ".toplam");
    var ilk = siralama(st, on + ".katki.");
    var ui = mappet.createUI().background();          // buton yok, handler da gerekmez
    var g = ui.graphics();

    g.rx(0.5, -110).ry(0.5, -75).wh(220, 150);
    g.rect(0, 0, 220, 150, 0xe0141a22);
    g.text("§6" + BASLIK, 110, 14, 0xffffff, 0.5, 0.5);
    g.rect(10, 28, 200, 8, 0xff0a0d12);
    g.rect(10, 28, Math.floor(200 * Math.min(1, toplam / HEDEF)), 8, 0xffffa726);
    g.text(toplam + " / " + HEDEF + " " + ESYA_ADI, 110, 46, 0xcccccc, 0.5, 0.5);

    for (var i = 0; i < ilk.length && i < 5; i++)
    {
        g.text((i + 1) + ". " + ilk[i].ad, 14, 62 + i * 13, ilk[i].ad === String(p.getName()) ? 0xffee58 : 0xffffff);
        g.text(String(ilk[i].adet), 206, 62 + i * 13, 0xaaaaaa, 1, 0);
    }

    if (ilk.length === 0) g.text("Henüz kimse bağış yapmadı.", 110, 80, 0x888888, 0.5, 0.5);

    g.text("Elinde " + ESYA_ADI + " varken sağ tıkla", 110, 138, 0x888888, 0.5, 0.5);
    p.openUI(ui);
}

function siralama(st, on)
{
    var it = st.keys().iterator(), sonuc = [];

    while (it.hasNext())
    {
        var k = String(it.next());

        if (k.indexOf(on) === 0) sonuc.push({ ad: k.substring(on.length), adet: st.getNumber(k) });
    }

    sonuc.sort(function (a, b) { return b.adet - a.adet; });

    return sonuc;
}

function cubuk(toplam)
{
    var dolu = Math.floor(20 * toplam / HEDEF), s = "§6";

    for (var i = 0; i < 20; i++) s += (i === dolu ? "§8" : "") + "|";

    return s;
}
