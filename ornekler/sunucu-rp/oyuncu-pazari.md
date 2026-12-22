# Örnek: Oyuncu pazarı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](oyuncu-pazari-2.md)

Elindeki eşyayı `!ilan 250` ile satışa koyarsın, eşya pazara geçer. `!pazar` menüsünde herkes ilanları görür ve satın alır. Satıcı kendi ilanını aynı menüden geri alabilir. Büyülü ve adlı eşyalar bütün verisiyle saklanır.

## Kurulum

1. [Cüzdan](cuzdan.md) scriptini `giris` fonksiyonuyla birlikte kur. Çevrimdışı satıcının parasını girişte o aktarır.
2. `oyuncu-pazari` adlı bir script aç, aşağıdaki kodu yapıştır.
3. `player_chat` tetikleyicisine script bloğu ekle: script `oyuncu-pazari`, fonksiyon `main`.

Denemek için eline bir eşya al, `!ilan 10` yaz, sonra ikinci bir hesapla `!pazar` menüsünden satın al.

## Kod

İndir: [oyuncu-pazari.js](../../raw/ornekler/sunucu-rp/oyuncu-pazari.js)

```javascript
// oyuncu-pazari.js: oyuncuların birbirine eşya sattığı ilan pazarı
// Tetikleyici: player_chat -> main   Komutlar: !ilan <fiyat>, !pazar

var PARA = "rp_para", KAYIT = "rp_ilanlar";
var EN_COK_ILAN = 5;               // kişi başı
var EN_COK_TOPLAM = 100;
var KOMISYON = 0.05;               // satıcıdan kesilen pay

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m === "!pazar") { c.cancel(); menuAc(c, p, "§7Bir ilan seç."); }
    else if (m === "!ilan" || m.indexOf("!ilan ") === 0) { c.cancel(); ilanVer(c, p, m.substring(6).trim()); }
}
```
