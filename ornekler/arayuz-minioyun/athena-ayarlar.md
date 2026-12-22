# Örnek: Athena ayarlar menüsü

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](athena-ayarlar-2.md)

**Düzey:** ileri · **Fonksiyon:** `main`, `giris`

**Athena UI gerekir:** Mappet 1.3.18 ve üstü, oyuncuda athena-ui 1.6.0 ve üstü. Bkz. [Athena UI rehberi](../../rehberler/athena-arayuz/index.md).

**Tam dosya:** [athena-ayarlar.js](../../raw/ornekler/arayuz-minioyun/athena-ayarlar.js) (154 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Yürüme ve uçuş hızı, gece görüşü ve menü sesi ayarları. Athena UI olmayan oyuncuda aynı ayarlar `createUI` menüsüyle açılır.

![Athena ayarlar menüsü taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/athena-ayarlar.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla.
- `giris` fonksiyonunu `player_login` ve `player_respawn` tetikleyicilerine ekle; ölünce ve çıkınca hız sıfırlanır.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `AYAR` | Ayarlar: ad, tür (`sayi` ya da `acik`), sınırlar ve ilk değer |
| `uygula` | Her ayarın oyundaki etkisi |

## Nasıl çalışır

- İki arayüz de aynı `kaydet` fonksiyonunu çağırır, kural tek yerde durur.
- Gelen sayı sunucuda sınırlanır; değiştirilmiş istemci de sınırı aşamaz.
- Bu düzen her menüyü Athena olmadan da çalışır yapar.
