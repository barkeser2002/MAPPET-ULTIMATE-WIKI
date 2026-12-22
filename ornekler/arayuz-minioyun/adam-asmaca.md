# Örnek: Adam asmaca

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](adam-asmaca-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Tam dosya:** [adam-asmaca.js](../../raw/ornekler/arayuz-minioyun/adam-asmaca.js) (115 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

İpucuna bakıp kelimeyi harf harf bul. Her yanlış harf çizime bir parça ekler, yedinci yanlışta oyun biter.

![Adam asmaca taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/adam-asmaca.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa ya da NPC'nin tıklama tetikleyicisine bağla.
- `KELIME` listesine büyük harfle kelime ve ipucu ekle.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `KELIME` | Kelime ve ipucu çiftleri |
| `PARCA` | Çizimin parçaları: x, y, en, boy |
| `HAK` | Yanlış hakkı; `PARCA` sayısı kadar olmalı |

## Nasıl çalışır

- Çizim `graphics` dikdörtgenleridir, resim dosyası gerekmez.
- Kullanılan harfin düğmesi `enabled(false)` ile kapanır.
