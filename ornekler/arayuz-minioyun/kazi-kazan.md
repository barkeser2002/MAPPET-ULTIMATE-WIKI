# Örnek: Kazı kazan

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](kazi-kazan-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Tam dosya:** [kazi-kazan.js](../../raw/ornekler/arayuz-minioyun/kazi-kazan.js) (155 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Bilet eşyasıyla alınan kart. Kutulara tıkladıkça işaretler açılır. Kart yarım kalırsa bir dahaki açılışta bedelsiz sürer.

![Kazı kazan taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/kazi-kazan.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa, eşyaya ya da NPC'nin tıklama tetikleyicisine bağla.
- `BILET` eşyasını oyunculara ver ya da sat.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `BILET` | Harcanan eşya; `""` ise ücretsiz |
| `ODUL` | İşaret, eşya, adet ve 100 karttaki ortalama kazanma sayısı |

## Nasıl çalışır

- Sonuç kart alınırken bellidir. Kazımak yalnızca gösterir, menüyü kapatmak şansı değiştirmez.
- Kart “bitti” diye kaydedilir, ödül ondan sonra verilir; aynı kart iki kez ödemez.
- Denemede 4000 kartın dağılımı ayarlanan oranlara yakın çıktı.

## Kod

```javascript
// KAZI KAZAN - Dokuz kutuyu kazı; üç aynı işaret çıkarsa ödül verilir. Her kart bir eşya tüketir.
// Kurulum: main fonksiyonunu bilet eşyasına ya da NPC'ye bağla.

var BILET = "minecraft:paper";               // bir kart için harcanan eşya, "" ise ücretsiz
```
