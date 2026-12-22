# Örnek: Sohbet kanalları

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](sohbet-kanallari-2.md)

Normal yazılan mesajı yalnız 25 blok içindekiler duyar. `!b` bağırır, `!f` fısıldar, `!me` ve `!do` eylem anlatır, `!ooc` rol dışı mesajı herkese yollar. [Kimlik kartı](kimlik-karti.md) olan oyuncu rol adıyla, olmayan oyun adıyla görünür.

## Kurulum

1. Mappet panelinde `sohbet-kanallari` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `player_chat` tetikleyicisine script bloğu ekle: script `sohbet-kanallari`, fonksiyon `main`.
3. Bu bloğu listenin EN SONUNA taşı. Önerilen sıra: `susturma-uyari` (`main`), `afk-durumu`, `sohbet-filtresi`, bütün komut scriptleri, `susturma-uyari` (`son`), `sohbet-kanallari`.

Denemek için `!b yardım edin` yaz. Tek başınaysan ekranın altında "Seni kimse duymadı." yazar.

## Kod

İndir: [sohbet-kanallari.js](../../raw/ornekler/sunucu-rp/sohbet-kanallari.js)

```javascript
// sohbet-kanallari.js: mesafeli konuşma, bağırma, fısıltı, eylem ve rol dışı kanal
// Tetikleyici: player_chat -> main (sohbet zincirinde EN SONDA)

// yazi: {ad} ve {m} yerine konur. menzil -1: herkes
var KANALLAR = {
    "":      { menzil: 25, yazi: "§f{ad}: {m}" },
    "!b":    { menzil: 70, yazi: "§e{ad} bağırıyor: §l{m}" },
    "!f":    { menzil: 4,  yazi: "§8{ad} fısıldıyor: §o{m}" },
    "!me":   { menzil: 25, yazi: "§d* {ad} {m}" },
    "!do":   { menzil: 25, yazi: "§9* {m} §8({ad})" },
    "!ooc":  { menzil: -1, yazi: "§7[Rol dışı] {ad}: {m}" }
};

// Kimliği olan oyuncunun rol adı, yoksa oyun adı
function gorunenAd(p)
{
    var st = p.getStates(), ad = String(st.getString("rp_ad")), soyad = String(st.getString("rp_soyad"));

    return ad ? ad + " " + soyad : String(p.getName());
}
```
