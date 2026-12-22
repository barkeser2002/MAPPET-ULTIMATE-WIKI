// ehliyet-sinavi.js: çoktan seçmeli sınav menüsü, geçene ehliyet
// Tetikleyici: tetik bloğu ya da NPC tıklaması -> main

var UCRET = 250, GECME = 4;        // en az kaç doğru
var BEKLEME_MS = 30 * 60000;       // kalan kişi yarım saat sonra yeniden girer

// dogru: seçenek sırası (0'dan başlar). Doğru cevap istemciye hiç gönderilmez
var SORULAR = [
    { soru: "Kırmızı ışıkta ne yapılır?", secenek: ["Hızlanılır", "Durulur", "Korna çalınır"], dogru: 1 },
    { soru: "Şehir içinde hız sınırı kaçtır?", secenek: ["50", "90", "120"], dogru: 0 },
    { soru: "Ambulans arkadan geliyorsa?", secenek: ["Önü kesilir", "Yarışılır", "Yol verilir"], dogru: 2 },
    { soru: "Yaya geçidinde yaya varsa?", secenek: ["Durulur", "Selektör yapılır", "Devam edilir"], dogru: 0 },
    { soru: "Emniyet kemeri kime zorunludur?", secenek: ["Şoföre", "Öndekilere", "Herkese"], dogru: 2 }
];

function main(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var st = p.getStates(), kalan = st.getNumber("rp_sinav_an") + BEKLEME_MS - Date.now();

    if (st.getNumber("rp_ehliyet") === 1) { p.send("§7Zaten ehliyetin var."); return; }
    if (kalan > 0) { p.send("§cYeniden girmek için " + Math.ceil(kalan / 60000) + " dakika bekle."); return; }
    if (st.getNumber("rp_para") < UCRET) { p.send("§cSınav ücreti " + UCRET + " TL."); return; }

    st.setNumber("rp_para", st.getNumber("rp_para") - UCRET);
    st.setNumber("rp_sinav_an", Date.now());
    mappet.set("sinav." + p.getUniqueId(), JSON.stringify({ sira: 0, dogru: 0 }));
    soruAc(c, p, 0);
}

function soruAc(c, p, sira)
{
    var s = SORULAR[sira], ui = mappet.createUI(c, "handler").background();

    ui.label("§6Soru " + (sira + 1) + "/" + SORULAR.length).rx(0.5, -110).ry(0.5, -70).wh(220, 14);
    ui.label("§f" + s.soru).rx(0.5, -110).ry(0.5, -52).wh(220, 14);

    // Soru numarası kimlikte: çift tıklama sonraki soruya cevap sayılmaz
    for (var i = 0; i < s.secenek.length; i++)
    {
        ui.button(s.secenek[i]).id("s" + sira + "_" + i).rx(0.5, -110).ry(0.5, -30 + i * 24).wh(220, 20);
    }

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ham = mappet.get("sinav." + p.getUniqueId());

    if (!ctx || ctx.isClosed() || !ham) return;

    var d = JSON.parse(String(ham)), e = /^s(\d+)_(\d+)$/.exec(String(ctx.getLast() || ""));

    if (!e || parseInt(e[1], 10) !== d.sira) return;

    if (parseInt(e[2], 10) === SORULAR[d.sira].dogru) d.dogru++;

    d.sira++;

    if (d.sira < SORULAR.length)
    {
        mappet.set("sinav." + p.getUniqueId(), JSON.stringify(d));
        soruAc(c, p, d.sira);
        return;
    }

    mappet.set("sinav." + p.getUniqueId(), "");
    p.closeUI();
    bitir(p, d.dogru);
}

function bitir(p, dogru)
{
    var sonuc = dogru + "/" + SORULAR.length + " doğru";

    if (dogru < GECME) { p.send("§cKaldın: " + sonuc + ". En az " + GECME + " gerekiyordu."); return; }

    p.getStates().setNumber("rp_ehliyet", 1);
    p.send("§aTebrikler, ehliyetini aldın! §7(" + sonuc + ")");
    p.playStaticSound("minecraft:entity.player.levelup", 1, 1);
}
