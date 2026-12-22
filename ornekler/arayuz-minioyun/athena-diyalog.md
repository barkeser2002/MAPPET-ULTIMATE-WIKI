# Örnek: Athena diyalog

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](athena-diyalog-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Athena UI gerekir:** Mappet 1.3.18 ve üstü, oyuncuda athena-ui 1.6.0 ve üstü. Bkz. [Athena UI rehberi](../../rehberler/athena-arayuz/index.md).

**Tam dosya:** [athena-diyalog.js](../../raw/ornekler/arayuz-minioyun/athena-diyalog.js) (113 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

NPC konuşma ekranı. Yazı harf harf çıkar, seçenekler yeni sahne açar ya da iş yapar. Athena UI yoksa ilk söz sohbete yazılır.

![Athena diyalog taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/athena-diyalog.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu NPC'nin tıklama tetikleyicisine bağla.
- `SAHNE` içine kendi konuşmanı yaz. `git: ""` ekranı kapatır.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `KISI` | Konuşanın adı |
| `SAHNE` | Sahneler: `yazi`, `secenek` ve isteğe bağlı `yap` |
| `HIZ` | İki tick'te yazılan harf |
| `SATIR_BOYU` | Bir satırdaki en çok harf |

## Nasıl çalışır

- Uzun yazı kelime bölünmeden satırlara ayrılır, her satır ayrı etikettir.
- Her sahnenin kendi jetonu vardır. Yazı bitmeden seçim yapılırsa eski yazım durur.
- `yap` fonksiyonu seçilince çalışır; örnekte görev `hasan_is` durumuna yazılır.
