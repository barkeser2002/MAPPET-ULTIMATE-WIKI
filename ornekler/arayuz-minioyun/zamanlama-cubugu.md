# Örnek: Zamanlama çubuğu

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](zamanlama-cubugu-2.md)

**Düzey:** orta · **Fonksiyon:** `kilit`, `balik`

**Tam dosya:** [zamanlama-cubugu.js](../../raw/ornekler/arayuz-minioyun/zamanlama-cubugu.js) (109 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Gidip gelen imleci yeşil alanda durdurma oyunu. Kendi başına oyun olmaktan çok, başka scriptlere beceri denemesi eklemek için yazıldı.

![Zamanlama çubuğu taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/zamanlama-cubugu.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `kilit` ve `balik` fonksiyonlarını ayrı bloklara ya da eşyalara bağla.
- Yeni iş için `OYUN` tablosuna satır ve `basla(c, "ad")` çağıran bir fonksiyon ekle.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `tur` | Kaç kez tutturmak gerekir |
| `bolge` | Yeşil alanın genişliği (yüzde) |
| `sure` | İmlecin bir gidiş süresi (ms) |
| `hak` | Hata hakkı |
| `kazan`, `kaybet` | Sonuçta çalışan işler |

## Nasıl çalışır

- İmlecin yeri yalnızca geçen süreden hesaplanır. Çizim ve denetim aynı formülü kullanır.
- Karar sunucudadır; gecikmesi yüksek oyuncuda `bolge` değerini büyüt.
- Esc ile kaçmak da kayıp sayılır.
