# Örnek: Para cezası

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](para-cezasi-2.md)

Mesaideki polis `!cezayaz <oyuncu>` ile tarife menüsünü açar ve bir ceza seçer. Oyuncu `!cezalar` ile borçlarını görür ve tek tek öder. Üç gün içinde ödenmeyen ceza bir kez yüzde elli artar. Ödenen para sunucunun `rp_kasa` state'inde birikir.

## Kurulum

1. [Cüzdan](cuzdan.md) scriptini kur. Mesai işaretini [mesai ve maaş](mesai-maas.md) scripti verir.
2. `para-cezasi` adlı bir script aç, aşağıdaki kodu yapıştır.
3. `player_chat` tetikleyicisine script bloğu ekle: script `para-cezasi`, fonksiyon `main`.

Denemek için `/mp state set <oyuncu> rp_meslek polis` ve `/mp state set <oyuncu> rp_mesai 1` yaz, sonra başka bir oyuncuya `!cezayaz <oyuncu>` ile ceza kes. Kendine ceza yazamazsın.

## Kod

İndir: [para-cezasi.js](../../raw/ornekler/sunucu-rp/para-cezasi.js)

```javascript
// para-cezasi.js: polis menüden ceza yazar; ceza borç olarak durur, gecikince büyür
// Tetikleyici: player_chat -> main   Komutlar: !cezayaz <oyuncu> (polis), !cezalar

var PARA = "rp_para", KASA = "rp_kasa";     // ödenen ceza sunucu state'indeki kasaya gider
var GECIKME_GUN = 3, GECIKME_ORANI = 0.5;   // üç gün sonra bir kez yüzde elli artar

var EN_COK = 20;                            // bir oyuncunun ödenmemiş cezası bundan çok olamaz

var TARIFE = [
    { ad: "Hız sınırı",        tutar: 250 },
    { ad: "Hatalı park",       tutar: 100 },
    { ad: "Ehliyetsiz sürüş",  tutar: 500 },
    { ad: "Kamu malına zarar", tutar: 800 }
];

function polis(p)
{
    return String(p.getStates().getString("rp_meslek")) === "polis" && p.getStates().getNumber("rp_mesai") === 1;
}

function oku(p)
{
    try { return JSON.parse(String(p.getStates().getString("rp_cezalar")) || "[]"); }
    catch (e) { return []; }
}
```
