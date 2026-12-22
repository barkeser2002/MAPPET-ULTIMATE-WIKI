# Örnek: Kelime bul

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](kelime-bul.md) · [sonraki](kelime-bul-3.md)

## Kod

```javascript
// KELİME BUL - Beş harfli Türkçe kelimeyi altı denemede bul. İstersen herkese her gün aynı kelime.
// Kurulum: main fonksiyonunu bir tuşa ya da NPC'ye bağla.

var GUNLUK = false;                          // true: herkese günde bir, aynı kelime
var KELIME = ("ELMAS KAZMA KILIÇ BALTA SEPET KAPAK FIRIN TAVUK KOYUN BALIK BÖCEK ORMAN TOPAÇ KÖPRÜ SARAY BAHÇE GÜNEŞ YILAN " +
    "ZEMİN DUMAN ŞEKER ÇİÇEK ÇAKIL SANAT DENİZ LİMAN KAYIK FENER KÖMÜR BAKIR ALTIN TOPUZ ÇELİK DEMİR YÜZÜK KOLYE KİTAP MASAL " +
    "BULUT PERDE KASAP NEHİR DOLAP KANAT GÖZCÜ ASKER").split(" ");
var SATIR = ["ERTYUIOPĞÜ", "ASDFGHJKLŞİ", "ZCVBNMÖÇ"];
var HAK = 6, BOY = 5;
var W = 260, H = 226;
var RENK = [0x3a3f4b, 0xc79a2b, 0x2f8f5b];   // yok, başka yerde, doğru yerde

// Oyuncu durumunda saklanır: sunucu yeniden başlasa da kalır
function oku(p)
{
    var ham = String(p.getStates().getString("kelime_oyun") || "");

    return ham === "" ? null : JSON.parse(ham);
}

function yaz(p, s) { p.getStates().setString("kelime_oyun", JSON.stringify(s)); }

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function gun() { return Math.floor((Date.now() + 3 * 3600000) / 86400000); }     // Türkiye saatine göre gün
```
