# Örnek: Bayılma ve ilk yardım

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](bayilma-2.md)

Oyuncu ölecek kadar hasar alınca ölmez, 1 canla yere yığılır ve olduğu yere kilitlenir. Yakındakilere haber gider. Biri yanına gelip `!kaldir` yazar ve 5 saniye beklerse oyuncu kalkar. 60 saniyede kaldıran olmazsa ya da baygın oyuncu `!pes` yazarsa ölür.

## Kurulum

1. `bayilma` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `entity_damaged` tetikleyicisine script bloğu ekle: script `bayilma`, fonksiyon `main`. Hasarı iptal eden başka scriptlerin varsa bu blok en sonda dursun, yoksa onların engelleyeceği hasar da oyuncuyu bayıltır.
3. `server_tick` tetikleyicisine `say` fonksiyonuyla ekle, `Frequency` 20 olsun.
4. `player_chat` tetikleyicisine `komut` fonksiyonuyla ekle.

Denemek için hayatta kalma modunda yüksekten atla, sonra `!pes` yaz. Kaldırmayı denemek için ikinci bir oyuncu gerekir.

## Kod

İndir: [bayilma.js](../../raw/ornekler/sunucu-rp/bayilma.js)

```javascript
// bayilma.js: ölümcül hasarda ölmek yerine yere yığılma; başka oyuncu kaldırabilir
// Tetikleyiciler: entity_damaged -> main (en sona), server_tick (Frequency 20) -> say, player_chat -> komut (!kaldir, !pes)

var SURE_SN = 60;                  // bu süre içinde kaldırılmazsa ölür
var KALDIRMA_SN = 5;               // yardım eden bu kadar yakında beklemeli
var KALKINCA_CAN = 6;
var MENZIL = 3;

function baygin(p)
{
    return p.getStates().getNumber("rp_baygin") > 0;
}

// isEntityInRadius boyuta bakmaz
function yakin(a, b, uzaklik)
{
    return a.getDimension() === b.getDimension() && a.isEntityInRadius(b, uzaklik);
}
```
