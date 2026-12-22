// =====================================================
//  PolatK1 / PolatK2 komut scripti
//  Giriş fonksiyonu: main
//
//  1. çalışışta  -> /mp event trigger <scripti çalıştıran oyuncu> PolatK1
//  2. çalışışta  -> /mp event trigger <scripti çalıştıran oyuncu> PolatK2
//  3. çalışışta  -> tekrar PolatK1, sonra PolatK2 ... (sırayla devam eder)
//
//  @s yerine scripti çalıştıran oyuncunun ADI otomatik yazılır.
//  Sayaç oyuncunun state'inde tutulur. Başa dönmesini istemiyorsan
//  alttaki TEKRAR değişkenini false yap (2. çalışmadan sonra hiçbir şey yapmaz).
// =====================================================

var TEKRAR = true;                 // true = K1, K2, K1, K2 ... / false = sadece K1 ve K2
var KEY_SAYAC = "polatk_sayac";    // Oyuncu state: kaç kez çalıştı

function main(c)
{
    var player = c.getSubject();
    var states = player.getStates();
    var ad = String(player.getName()); // scripti çalıştıran kişi
    var sayi = Number(states.getNumber(KEY_SAYAC));

    if (isNaN(sayi)) sayi = 0;

    var sira = TEKRAR ? (sayi % 2) : sayi; // 0 = ilk komut, 1 = ikinci komut
    var olay;

    if (sira === 0) olay = "PolatK1";
    else if (sira === 1) olay = "PolatK2";
    else return; // TEKRAR = false ve iki komut da çalıştı

    var komut = "/mp event trigger " + ad + " " + olay;

    // Sunucu olarak çalıştır; dönüş değeri 0 ise komut hata vermiştir
    var sonuc = c.executeCommand(komut);

    if (sonuc === 0)
    {
        player.send("§c[HATA] Komut çalışmadı: §7" + komut);

        return; // sayaç ilerlemesin, aynı komut tekrar denensin
    }

    states.setNumber(KEY_SAYAC, sayi + 1);
}