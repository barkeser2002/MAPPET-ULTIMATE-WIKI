# Örnek: AFK durumu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](afk-durumu-2.md)

Beş dakika boyunca bakış yönü değişmeyen ve sohbete yazmayan oyuncunun `rp_afk` state'ini 1 yapar ve herkese "uzakta" diye duyurur. Oyuncu `!afk` yazarak bunu kendisi de açabilir. [Mesai ve maaş](mesai-maas.md), [oynama süresi](oynama-suresi.md) ve [susuzluk](susuzluk.md) scriptleri `rp_afk` değerine bakıp AFK oyuncuyu atlar.

## Kurulum

1. Mappet panelinde `afk-durumu` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `server_tick` tetikleyicisine script bloğu ekle: script `afk-durumu`, fonksiyon `main`, Frequency 100.
3. `player_chat` tetikleyicisine aynı scripti `sohbet` fonksiyonuyla ekle. [Susturma](susturma-uyari.md) kuruluysa onun hemen altına, diğer komutların üstüne koy.
4. `player_login` tetikleyicisine aynı scripti `giris` fonksiyonuyla ekle.

Denemek için `!afk` yaz ve fareyi oynatma. Başını çevirdiğinde en geç beş saniye içinde "geri döndü" yazısı çıkar.

## Kod

İndir: [afk-durumu.js](../../raw/ornekler/sunucu-rp/afk-durumu.js)

```javascript
// afk-durumu.js: hareketsiz oyuncuyu AFK sayar, diğer scriptler için rp_afk yazar
// Tetikleyiciler: server_tick (Frequency 100) -> main, player_chat -> sohbet (!afk), player_login -> giris

var SURE_DK = 5;
var AT_DK = 0;                     // 0: atma. Örneğin 30: yarım saat AFK kalan atılır

function duyur(c, yazi)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++) hepsi.get(i).send(yazi);
}

function ayarla(c, p, afk)
{
    var st = p.getStates();

    if ((st.getNumber("rp_afk") === 1) === afk) return;

    st.setNumber("rp_afk", afk ? 1 : 0);
    duyur(c, "§8" + p.getName() + (afk ? " uzakta." : " geri döndü."));
}
```
