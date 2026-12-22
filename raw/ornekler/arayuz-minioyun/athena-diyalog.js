// ATHENA DİYALOG - Harf harf yazılan konuşma ve dallanan seçenekler.
// Gerekir: Mappet 1.3.18+ ve oyuncuda athena-ui 1.6.0+. Kurulum: main fonksiyonunu NPC'nin tıklama tetikleyicisine bağla.

var KISI = "Demirci Hasan";
var HIZ = 3;                                 // 2 tick'te kaç harf yazılsın
var SATIR_BOYU = 46;                         // bir satırdaki en çok harf

// git: açılacak sahne, "" kapatır. yap: seçilince çalışan iş (isteğe bağlı).
var SAHNE = {
    giris: {
        yazi: "Hoş geldin yolcu! Ocağım bütün gün yanar, çekicim hiç susmaz. Sana nasıl yardım edebilirim?",
        secenek: [
            { yazi: "Bana iş ver", git: "is" },
            { yazi: "Bu kasaba neresi?", git: "kasaba" },
            { yazi: "Hoşça kal", git: "" }
        ]
    },
    kasaba: {
        yazi: "Burası Taşköprü. Köprüyü dedemin dedesi yapmış. Geceleri kuzey ormanına girme, oradan dönen az.",
        secenek: [{ yazi: "Başka bir şey soracağım", git: "giris" }, { yazi: "Teşekkürler", git: "" }]
    },
    is: {
        yazi: "Demirim bitti. Bana biraz demir getirirsen sana sağlam bir kılıç döverim. Anlaştık mı?",
        secenek: [
            { yazi: "Anlaştık", git: "kabul", yap: function (c, p) { p.getStates().setNumber("hasan_is", 1); } },
            { yazi: "Şimdi olmaz", git: "" }
        ]
    },
    kabul: { yazi: "Güzel! Madenler batı tepesinde. Yolun açık olsun.", secenek: [{ yazi: "Görüşürüz", git: "" }] }
};

function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;
    if (!p.hasAthenaUI()) { p.send("§6" + KISI + ": §f" + SAHNE.giris.yazi); return; }

    ac(c, p, "giris");
}

// Uzun yazıyı kelime bölmeden satırlara ayırır
function satirlaraBol(t)
{
    var kelime = t.split(" "), s = [""];

    for (var i = 0; i < kelime.length; i++)
    {
        var son = s[s.length - 1];

        if (son.length + kelime[i].length + 1 > SATIR_BOYU) s.push(kelime[i]);
        else s[s.length - 1] = son === "" ? kelime[i] : son + " " + kelime[i];
    }

    return s;
}

function ac(c, p, id)
{
    var sahne = SAHNE[id], satir = satirlaraBol(sahne.yazi), i;
    var ui = mappet.createAthenaUI(c, "handler").id("diyalog." + id).title(KISI).size(320, 72 + sahne.secenek.length * 22);

    for (i = 0; i < satir.length; i++) ui.label("m_" + i, "", 14, 10 + i * 13);

    for (i = 0; i < sahne.secenek.length; i++) ui.button("s_" + i, sahne.secenek[i].yazi, 14, 66 + i * 22, 292, 18);

    if (!p.openAthenaUI(ui)) return;

    var jeton = String(Math.random());

    mappet.set("diyalog." + p.getName(), JSON.stringify({ sahne: id, jeton: jeton }));
    yazdir(c, String(p.getName()), satir, 0, HIZ, jeton);
}

function durum(ad)
{
    var ham = mappet.get("diyalog." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yazdir(c, ad, satir, no, harf, jeton)
{
    var p = c.getServer().getPlayer(ad), d = durum(ad), ui = p ? p.getAthenaUI() : null;

    // Oyuncu seçim yapıp başka sahneye geçtiyse jeton değişmiştir
    if (!ui || ui.isClosed() || !d || d.jeton !== jeton) return;

    ui.text("m_" + no, satir[no].substring(0, harf));

    if (harf >= satir[no].length) { no++; harf = 0; }        // satır bitti, sonrakine geç
    if (no >= satir.length) return;
    if (harf % 9 === 0) p.playStaticSound("minecraft:block.note.hat", 0.15, 1.6);

    c.scheduleScript(1, function (x) { yazdir(x, ad, satir, no, harf + HIZ, jeton); });
}

function handler(c)
{
    if (String(c.getValue("kind")) !== "button") return;

    var p = c.getSubject(), d = durum(p.getName());

    if (!d || !SAHNE[d.sahne]) return;

    var s = SAHNE[d.sahne].secenek[Number(String(c.getValue("id")).substring(2))];

    if (!s) return;
    if (s.yap) s.yap(c, p);

    if (s.git === "") p.closeAthenaUI();
    else ac(c, p, s.git);
}
