# Örnek: Karşılayan NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](karsilayan-npc-2.md)

**Düzey:** Başlangıç · **Dosya:** [karsilayan-npc.js](../../raw/ornekler/npc-gorev/karsilayan-npc.js)

Sağ tıklanınca "Günaydın, yabancı" diye başlar; aynı oyuncu geldikçe sözleri samimileşir, uzun süre gelmeyeni "merak ettik" diye karşılar.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `karsilayan-npc`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| NPC | NPC etkileşim | `main` | - |

## Kod

```javascript
/*
 * karsilayan-npc.js
 * Oyuncuyu günün saatine ve ne kadar tanıdığına göre selamlayan NPC.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "karsilayan-npc", fonksiyon "main"
 */

var AD = "Hancı Rıza";
var UZUN_ARA_GUN = 3;          // bu kadar gün gelmeyen oyuncuya özel söz söylenir

function main(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var st = p.getStates();
    var anahtar = "tanisma." + npc.getNpcId();
    var kacinci = Math.floor(st.add(anahtar + ".sayi", 1));
    var sonGelis = st.getNumber(anahtar + ".son");
    var gun = Math.floor((Date.now() - sonGelis) / 86400000);

    st.setNumber(anahtar + ".son", Date.now());

    var soz = selam(c.getWorld()) + ", ";

    if (kacinci === 1) soz += "yabancı. Bana " + AD + " derler, sen kimsin?";
    else if (gun >= UZUN_ARA_GUN) soz += p.getName() + "! " + gun + " gündür yoktun, merak ettik.";
    else if (kacinci < 5) soz += p.getName() + ". Yine mi sen?";
    else soz += p.getName() + " dostum! Masan her zamanki yerinde.";

    p.send("§6[" + AD + "] §f" + soz);
    npc.swingArm();
}
```
