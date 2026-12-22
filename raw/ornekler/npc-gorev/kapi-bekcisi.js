/*
 * kapi-bekcisi.js
 * Koşullar sağlanınca oyuncuyu kapının öbür tarafına geçiren bekçi NPC.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "kapi-bekcisi", fonksiyon "main"
 */

var AD = "Kapı Muhafızı";
var DISARI = { x: 100.5, y: 64, z: 200.5 };         // kapının dış tarafı
var ICERI  = { x: 100.5, y: 64, z: 208.5 };         // kapının iç tarafı

// Hepsi sağlanmalı. İstemediğin satırı sil.
var KOSULLAR = [
    { tur: "gorev",  id: "sadakat_yemini", ret: "Önce komutana bağlılığını göster." },
    { tur: "puan",   id: "sehir", enAz: 300, ret: "Şehir halkı sana güvenmiyor." },
    { tur: "state",  anahtar: "aranma", enCok: 0, ret: "Sen aranıyorsun! Defol!" },
    { tur: "esya",   id: "minecraft:paper", ad: "§6Geçiş Belgesi", adet: 1, al: true, ret: "Geçiş belgen yok." }
];

function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    if (uzaklik(p, ICERI) < uzaklik(p, DISARI))     // içerideyse çıkış serbest
    {
        gecir(p, DISARI, "Yolun açık olsun.");
        return;
    }

    for (var i = 0; i < KOSULLAR.length; i++)
    {
        if (!saglanir(p, KOSULLAR[i]))
        {
            p.send("§c[" + AD + "] §f" + KOSULLAR[i].ret);
            p.playStaticSound("minecraft:entity.villager.no", 1, 0.8);
            return;
        }
    }

    for (var j = 0; j < KOSULLAR.length; j++)       // belge ancak bütün koşullar tamamsa alınır
    {
        if (KOSULLAR[j].tur === "esya" && KOSULLAR[j].al) esyaAl(p, KOSULLAR[j]);
    }

    gecir(p, ICERI, "Belgelerin tamam, geçebilirsin.");
}

function saglanir(p, k)
{
    var st = p.getStates();

    if (k.tur === "gorev") return st.getNumber("quests." + k.id) > 0;        // Mappet görevi bitirme sayısı
    if (k.tur === "puan") return st.getNumber("factions." + k.id) >= k.enAz; // fraksiyon puanı
    if (k.tur === "esya") return esyaSay(p, k) >= k.adet;

    var deger = st.getNumber(k.anahtar);

    if (k.enAz !== undefined && deger < k.enAz) return false;
    if (k.enCok !== undefined && deger > k.enCok) return false;

    return true;
}

function uyar(yigin, k)
{
    if (!yigin || yigin.isEmpty() || String(yigin.getItem().getId()) !== k.id) return false;

    return !k.ad || String(yigin.getDisplayName()) === k.ad;     // örste § yazılamaz, renkli ad taklit edilemez
}

function esyaSay(p, k)
{
    var env = p.getInventory(), toplam = 0;

    for (var i = 0; i < env.size(); i++)
    {
        if (uyar(env.getStack(i), k)) toplam += env.getStack(i).getCount();
    }

    return toplam;
}

function esyaAl(p, k)
{
    var env = p.getInventory(), kalan = k.adet;

    for (var i = 0; i < env.size() && kalan > 0; i++)
    {
        var yigin = env.getStack(i);

        if (!uyar(yigin, k)) continue;

        var dus = Math.min(kalan, yigin.getCount());

        if (dus === yigin.getCount()) env.removeStack(i);
        else yigin.setCount(yigin.getCount() - dus);

        kalan -= dus;
    }
}

function uzaklik(p, n)
{
    var y = p.getPosition(), dx = y.x - n.x, dy = y.y - n.y, dz = y.z - n.z;

    return dx * dx + dy * dy + dz * dz;
}

function gecir(p, n, soz)
{
    p.send("§a[" + AD + "] §f" + soz);

    if (p.getMount()) p.dismount();                 // binekteyken ışınlanan oyuncu geri çekilir

    p.setPosition(n.x, n.y, n.z);
    p.playStaticSound("minecraft:block.iron_door.open", 1, 1);
}
