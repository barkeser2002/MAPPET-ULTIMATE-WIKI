# Örnek: Kelime bul

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](kelime-bul-2.md)

**Düzey:** ileri · **Fonksiyon:** `main`

**Tam dosya:** [kelime-bul.js](../../raw/ornekler/arayuz-minioyun/kelime-bul.js) (146 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Wordle kurallı oyun. Yeşil doğru yerde, sarı başka yerde, gri kelimede yok demektir. Ekran klavyesi Türkçe harfleri içerir.

![Kelime bul taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/kelime-bul.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa ya da NPC'nin tıklama tetikleyicisine bağla.
- Herkese günde bir, aynı kelime için `GUNLUK` değerini `true` yap.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `KELIME` | Beş harfli, büyük harfli kelimeler |
| `GUNLUK` | Günün kelimesi kipi |
| `HAK` | Deneme sayısı |

## Nasıl çalışır

- Aynı harften iki tane varsa önce doğru yerdekiler, sonra kalanlar eşleşir.
- Yazılan kelimenin sözlükte olup olmadığına bakılmaz.
- Oyun oyuncu durumunda saklanır, sunucu yeniden başlasa da sürer.
