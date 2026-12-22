# Örnek: Oyuncu şirketi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](sirket-2.md)

Oyuncular `!sirket` komutuyla şirket kurar, üye davet eder, ortak kasaya para koyar ve kasadan maaş dağıtır. Bütün komutlar `!sirket` yazınca listelenir.

## Kurulum

1. `sirket` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `player_chat` tetikleyicisine script bloğu ekle: script `sirket`, fonksiyon `main`.
3. [Cüzdan](cuzdan.md) scripti kurulu olsun, çünkü kurma bedeli ve maaşlar `rp_para` ile ödenir.

Denemek için kendine para ver ve sırayla yaz: `!sirket kur Usta`, `!sirket yatir 100`, `!sirket bilgi`. Maaşı denemek için ikinci bir hesabı davet et.

## Kod

İndir: [sirket.js](../../raw/ornekler/sunucu-rp/sirket.js)

```javascript
// sirket.js: oyuncu şirketi, ortak kasa, üyeler ve maaş dağıtma
// Tetikleyici: player_chat -> main   Komut: !sirket

var PARA = "rp_para", KAYIT = "rp_sirket.";
var KURMA_BEDELI = 5000, EN_COK_UYE = 10;

var YARDIM = [
    "§6§lŞirket komutları",
    "§f!sirket kur <ad> §7- " + KURMA_BEDELI + " TL",
    "§f!sirket davet <oyuncu> §7| §f!sirket katil §7| §f!sirket ayril",
    "§f!sirket yatir <tutar> §7| §f!sirket maas <tutar> §7(sahip, çevrimiçi her üyeye)",
    "§f!sirket bilgi §7| §f!sirket at <oyuncu> §7(sahip)"
];

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/);

    if (ek[0].toLowerCase() !== "!sirket") return;

    c.cancel();

    var isler = { kur: kur, davet: davet, katil: katil, ayril: ayril, yatir: yatir, maas: maas, bilgi: bilgi, at: at };
    var alt = String(ek[1] || "").toLowerCase();

    if (isler.hasOwnProperty(alt)) isler[alt](c, p, ek[2]);
    else YARDIM.forEach(function (s) { p.send(s); });
}
```
