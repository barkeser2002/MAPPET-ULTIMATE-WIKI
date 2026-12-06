# sessizbotgokuwhite.js — analiz

[← sessizbotgokuwhite.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_analiz-2.md)

## Ne yapar
Oyuncuya dört askerlik bir NPC birliği verir. Birlik menüden, eşyaya sağ tıkla ya da sohbet komutuyla yönetilir: takip, koru, dur, toplan, geri çekil, konuma git, devriye, hedefe saldır, geri çağır. Hız, can ve hasar menüden ayarlanır. 1018 satır, 46 işlev. Neredeyse aynı dosyanın ikinci hali: [npcherobrinewhitegoku.js](../npcherobrinewhitegoku/index.md).

## Giriş noktaları
- [main()](main.md): eşyanın sağ tık tetikleyicisi. Bekleyen bir emir varsa bakılan yere uygular, yoksa menüyü açar. Eğilerek tıklamak hızlı emir verir ya da bekleyen emri iptal eder.
- [squadMenu()](squadMenu.md): ana menünün işleyicisi.
- [targetHandler()](targetHandler.md), [quickHandler()](quickHandler.md), [statsHandler()](statsHandler.md): hedef seçme, hızlı emir yuvaları ve can/hasar panellerinin işleyicileri.
- [birlikSohbet()](birlikSohbet.md): `player_chat` tetikleyicisi. `!takip`, `!koru`, `!dur`, `!toplan`, `!cekil`, `!dagil` yazılınca emri verir ve mesajı iptal eder.

## Ayarlar: `CFG`
- `sablon`: çağrılacak Mappet NPC şablonunun adı. Şablon sunucuda tanımlı olmalıdır.
- `can` (32), `hasar` (4): askerlerin başlangıç değerleri; menüden 1 ile 200 ve 1 ile 40 arasında değiştirilir.
- `hizlar`: yürüyüş, hızlı ve depar için üç hız.
- `tik` (5): döngü aralığı, tick.
- `tarama` (12), `hedefMesafesi` (48), `takipMesafesi` (48): düşman arama ve takip menzilleri.
- `saldiriAraligi` (20), `hedefVurusAraligi` (12), `oyuncuVurusMesafesi` (2.8): vuruş zamanlaması.
- `modDusmanlari`: düşman sayılacak ek varlık kimlikleri. `VANILLA_HOSTILES` standart düşmanların listesidir.
