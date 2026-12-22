# Örnek: Athena geri sayım

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](athena-geri-sayim-2.md)

**Düzey:** ileri · **Fonksiyon:** `main`, `iptal`, `bitince`

**Athena UI gerekir:** Mappet 1.3.18 ve üstü, oyuncuda athena-ui 1.6.0 ve üstü. Bkz. [Athena UI rehberi](../../rehberler/athena-arayuz/index.md).

**Tam dosya:** [athena-geri-sayim.js](../../raw/ornekler/arayuz-minioyun/athena-geri-sayim.js) (112 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Etkinlik başlarken bütün oyunculara büyük geri sayım gösterir. Athena UI olmayan ya da tuvali kapatan oyuncu aynı sayımı başlıkta görür.

![Athena geri sayım taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/athena-geri-sayim.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu yetkilinin tuşuna, `iptal` fonksiyonunu ikinci bir tuşa bağla.
- Sayım bitince olacakları `bitince` fonksiyonuna yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `SANIYE` | Kaçtan geriye sayılsın |
| `BASLIK` | Üstteki yazı |
| `YETKILILER` | Başlatabilenler (küçük harfle) |

## Nasıl çalışır

- Her oyuncu `try` içinde ele alınır; birindeki hata ötekileri durdurmaz.
- Tuval açıkken yürünmez. Esc'ye basan yürür, sayımı başlıktan izler.
- Yeni sayım jetonu değiştirir ve eskisini durdurur.
