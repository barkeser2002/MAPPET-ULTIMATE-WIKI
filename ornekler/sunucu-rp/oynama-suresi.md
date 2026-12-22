# Örnek: Oynama süresi ödülleri

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](oynama-suresi-2.md)

Çevrimiçi her oyuncunun süresini dakika dakika `rp_sure` state'ine ekler. Oyuncu `ESIKLER` listesindeki süreye ulaşınca ödül bir kez verilir ve ekranında başlık çıkar. `!sure` oynanan süreyi ve sıradaki ödülü gösterir.

## Kurulum

1. Mappet panelinde `oynama-suresi` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `server_tick` tetikleyicisine script bloğu ekle: script `oynama-suresi`, fonksiyon `main`, `Frequency` 1200.
3. `player_chat` tetikleyicisine aynı scripti `komut` fonksiyonuyla ekle.

Denemek için `/mp state set <oyuncu> rp_sure 59` yaz ve bir dakika bekle: 250 TL gelir.

## Kod

İndir: [oynama-suresi.js](../../raw/ornekler/sunucu-rp/oynama-suresi.js)

```javascript
// oynama-suresi.js: oynanan dakikayı sayar, belirli sürelerde ödül verir
// Tetikleyiciler: server_tick (Frequency 1200) -> main, player_chat -> komut (!sure)

var PARA = "rp_para";

// Toplam dakikaya ulaşınca bir kez verilen ödüller
var ESIKLER = [
    { dakika: 60,   para: 250,  ad: "Çaylak" },
    { dakika: 600,  para: 2000, ad: "Sakin" },
    { dakika: 3000, para: 9000, ad: "Eski toprak" }
];

// Frequency 1200 = dakikada bir çalışır
function main(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), st = p.getStates();

        if (st.getNumber("rp_afk") === 1) continue;         // afk-durumu.js yazıyor

        st.add("rp_sure", 1);
        odulBak(p, st);
    }
}
```
