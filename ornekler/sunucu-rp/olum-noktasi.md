# Örnek: Ölüm noktasına dönüş

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](olum-noktasi-2.md)

Oyuncu öldüğünde yerini kaydeder. Yeniden doğunca koordinatı ve ücreti yazar. Oyuncu beş dakika içinde `!geri` yazarsa 150 TL öder, öldüğü yere döner ve 5 saniye hasar almaz. Bir ölüm için bir kez dönülebilir.

## Kurulum

1. [Cüzdan](cuzdan.md) kurulu olsun, ücret `rp_para` state'inden kesilir.
2. `olum-noktasi` adlı bir script aç, aşağıdaki kodu yapıştır.
3. `player_death` tetikleyicisine script bloğu ekle: script `olum-noktasi`, fonksiyon `main`.
4. `player_respawn` tetikleyicisine aynı scripti `dogus` fonksiyonuyla ekle.
5. `player_chat` tetikleyicisine aynı scripti `geri` fonksiyonuyla ekle.

Denemek için `/kill` yaz, doğduktan sonra `!geri` yaz.

## Kod

İndir: [olum-noktasi.js](../../raw/ornekler/sunucu-rp/olum-noktasi.js)

```javascript
// olum-noktasi.js: ölünen yeri hatırlatır, süresi içinde ücretli geri dönüş verir
// Tetikleyiciler: player_death -> main, player_respawn -> dogus, player_chat -> geri (!geri)

var SURE_MS = 5 * 60000;           // ölümden sonra kaç süre geri dönülebilir
var UCRET = 150;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var pos = p.getPosition();

    p.getStates().setString("rp_olum", JSON.stringify({ x: pos.x, y: pos.y, z: pos.z, boyut: p.getDimension(), an: Date.now() }));
}

function olumOku(p)
{
    try { return JSON.parse(String(p.getStates().getString("rp_olum")) || "null"); }
    catch (e) { return null; }
}
```
