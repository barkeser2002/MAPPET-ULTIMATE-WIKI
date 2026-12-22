# Örnek: Bakım modu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](bakim-modu-2.md)

Yetkili `!bakim ac 60` yazınca 60 saniyelik geri sayım başlar, süre dolunca yetkili olmayan herkes atılır. Geri sayım sürerken ya da bakım açıkken giren oyuncu yarım saniye sonra atılır. `!bakim kapat` hem geri sayımı hem bakımı bitirir. Süre yazmazsan 30 saniye sayılır.

## Kurulum

1. Mappet panelinde `bakim-modu` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `player_chat` tetikleyicisine script bloğu ekle: script `bakim-modu`, fonksiyon `main`.
3. `player_login` tetikleyicisine aynı scripti `giris` fonksiyonuyla ekle.
4. Kendini yetkili yap: `/mp state set <oyuncu> rp_yetkili 1`.

Denemek için `!bakim ac 10` yaz. İkinci bir hesabın varsa onun atıldığını ve tekrar giremediğini görürsün.

## Kod

İndir: [bakim-modu.js](../../raw/ornekler/sunucu-rp/bakim-modu.js)

```javascript
// bakim-modu.js: açıkken yalnız yetkililer girebilir; içeridekilere geri sayım
// Tetikleyiciler: player_chat -> main (!bakim ac [saniye], !bakim kapat), player_login -> giris

var ANAHTAR = "rp_bakim";
var MESAJ = "Sunucu bakımda, biraz sonra tekrar dene.";    // kick komutuna gider: kullanıcı metni koyma

function yetkili(p)
{
    return p.getStates().getNumber("rp_yetkili") === 1;
}
```
