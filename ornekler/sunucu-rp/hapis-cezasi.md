# Örnek: Hapis cezası

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](hapis-cezasi-2.md)

`!hapis <oyuncu> <dakika> <sebep>` oyuncuyu hücreye koyar, süre bitince çıkış noktasına bırakır. `!tahliye <oyuncu>` erken salar. Komutları mesleği polis olanlar ve yetkililer kullanır. Kalan süre oyuncunun `rp_hapis` state'inde saniye olarak durur, bu yüzden oyundan çıkınca akmaz ve sunucu yeniden başlasa da kaybolmaz.

## Kurulum

1. Bir hücre ve bir çıkış noktası yap, koordinatlarını koddaki `HUCRE` ve `CIKIS` değişkenlerine yaz.
2. `hapis-cezasi` adlı script aç, aşağıdaki kodu yapıştır.
3. `player_chat` tetikleyicisine script bloğu ekle: script `hapis-cezasi`, fonksiyon `main`.
4. `server_tick` tetikleyicisine aynı scripti `say` fonksiyonuyla ekle, `Frequency` 20 olsun.
5. Kendini yetkili yap: `/mp state set <oyuncu> rp_yetkili 1`.

Denemek için kendine `!hapis <adın> 1 deneme` yaz, sonra hücreden çıkmayı dene. Bir saniye içinde geri dönmelisin.

## Kod

İndir: [hapis-cezasi.js](../../raw/ornekler/sunucu-rp/hapis-cezasi.js)

```javascript
// hapis-cezasi.js: süreli hapis; süre yalnız oyundayken işler, hücreden çıkan geri konur
// Tetikleyiciler: player_chat -> main, server_tick (Frequency 20) -> say
// Komutlar: !hapis <oyuncu> <dakika> <sebep>, !tahliye <oyuncu>

var HUCRE = { boyut: 0, x: 250.5, y: 60, z: 80.5, yaricap: 4 };
var CIKIS = { boyut: 0, x: 240.5, y: 64, z: 80.5 };
var EN_COK_DK = 60;

function yetkili(p)
{
    return p.getStates().getNumber("rp_yetkili") === 1;
}

// Hapisteki polis komut kullanamaz, yoksa kendini tahliye ederdi
function polis(p)
{
    return String(p.getStates().getString("rp_meslek")) === "polis" && p.getStates().getNumber("rp_hapis") <= 0;
}
```
