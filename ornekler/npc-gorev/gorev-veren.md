# Örnek: Görev veren NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](gorev-veren-2.md)

**Düzey:** Başlangıç · **Dosya:** [gorev-veren.js](../../raw/ornekler/npc-gorev/gorev-veren.js)

Mappet görevleriyle çalışan tam döngü: teklif penceresi, "ne âlemde?" sorusu, hedefler bitince ödül, sonra sıradaki görev. `gunluk` işaretli görev ertesi gün yeniden alınır.

> Oyunda denenmedi. Sözdizimi ve API çağrıları denetlendi, akış Mappet'i taklit eden bir ortamda çalıştırıldı.

## Kurulum

Adım adım anlatım: [NPC örneklerini kurma](kurulum.md). Script adı: `gorev-veren`.

| Nerede | Tetikleyici | Fonksiyon | Sıklık |
| --- | --- | --- | --- |
| NPC | NPC etkileşim | `main` | - |

- Panelde `GOREVLER` içindeki kimliklerle görevleri oluştur; hedef ve ödülleri orada ver.
- Görevde Anında kapalı olsun, teslimi NPC yapsın.

## Kod

```javascript
/*
 * gorev-veren.js
 * Panelde hazırladığın görevleri sırayla veren, takip eden ve teslim alan NPC.
 *
 * Bağlama: NPC etkileşim tetikleyicisi -> Script "gorev-veren", fonksiyon "main"
 */

var AD = "Muhtar Halil";

// Sırayla verilir. gunluk: true olan görev bittikten sonra ertesi gün yeniden alınabilir.
var GOREVLER = [
    { id: "odun_topla", baslik: "Kışlık Odun", teklif: "Kış kapıda, köyün odunu yok. 32 kütük getirir misin?",
      surerken: "Odunlar ne âlemde?", bitince: "Eline sağlık! Köy sana borçlu." },
    { id: "kurt_avi", baslik: "Sürüdeki Boşluk", teklif: "Kurtlar yine sürüye indi. Beş tanesini avlarsan içimiz rahatlar.",
      surerken: "Ormandan hâlâ uluma geliyor...", bitince: "Bu gece rahat uyuruz. Al, hakkındır." },
    { id: "gece_nobeti", baslik: "Gece Nöbeti", gunluk: true, teklif: "Bu geceki nöbeti tutar mısın?",
      surerken: "Nöbet daha bitmedi.", bitince: "Sabahı ettik. Yarın yine beklerim." }
];
```
