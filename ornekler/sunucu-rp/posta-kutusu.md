# Örnek: Posta kutusu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](posta-kutusu-2.md)

`!posta yaz <oyuncu> <mesaj>` mektup, `!posta para <oyuncu> <tutar> <mesaj>` para ekli mektup yollar. Alıcı o sırada oyunda olmasa da mektup kutusunda bekler. `!posta` kutuyu açar; oyuncu mektupları okur, ekli parayı alıp mektubu siler.

## Kurulum

1. Para eki için önce [Cüzdan](cuzdan.md) scriptini kur.
2. `posta-kutusu` adlı bir script aç, aşağıdaki kodu yapıştır.
3. `player_login` tetikleyicisine script bloğu ekle: script `posta-kutusu`, fonksiyon `giris`.
4. `player_chat` tetikleyicisine aynı scripti `main` fonksiyonuyla ekle.
5. Çık ve yeniden gir. Script oyuncuları giriş anında tanır.

Denemek için kendine `!posta yaz <adın> merhaba` yaz, sonra `!posta` ile kutunu aç.

## Kod

İndir: [posta-kutusu.js](../../raw/ornekler/sunucu-rp/posta-kutusu.js)

```javascript
// posta-kutusu.js: çevrimdışı oyuncuya da giden mektup; yanına para eklenebilir
// Tetikleyiciler: player_login -> giris, player_chat -> main
// Komutlar: !posta, !posta yaz <oyuncu> <mesaj>, !posta para <oyuncu> <tutar> <mesaj>

var PARA = "rp_para";
var KUTU_BOYU = 20, ARA_MS = 10000;

function kutu(c, uuid)
{
    try { return JSON.parse(String(c.getServer().getStates().getString("rp_posta." + uuid)) || "[]"); }
    catch (e) { return []; }
}

function kutuYaz(c, uuid, l)
{
    c.getServer().getStates().setString("rp_posta." + uuid, JSON.stringify(l));
}
```
