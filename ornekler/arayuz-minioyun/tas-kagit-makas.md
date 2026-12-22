# Örnek: Taş kağıt makas

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](tas-kagit-makas-2.md)

**Düzey:** başlangıç · **Fonksiyon:** `main`

**Tam dosya:** [tas-kagit-makas.js](../../raw/ornekler/arayuz-minioyun/tas-kagit-makas.js) (57 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Bir menünün en az kaç satırla oyuna dönüştüğünü gösterir. Üç düğme, bir sonuç satırı ve kalıcı skor.

![Taş kağıt makas taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/tas-kagit-makas.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa, eşyaya ya da NPC'nin tıklama tetikleyicisine bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `AD`, `RENK` | Düğmelerin yazısı ve rengi |

## Nasıl çalışır

- Kazananı `(ben - rakip + 3) % 3` bulur: 0 berabere, 1 sen, 2 rakip.
- Menü yeniden açılmaz, yalnızca iki etiketin yazısı değişir.

## Kod

```javascript
// TAŞ KAĞIT MAKAS - Bilgisayara karşı en kısa oyun menüsü. Skor oyuncuda kalıcıdır.
// Kurulum: main fonksiyonunu bir tuşa, eşyaya ya da NPC'ye bağla.

var AD = ["Taş", "Kağıt", "Makas"];
var RENK = [0x7a7f8a, 0x2f8f5b, 0xb3473f];
```
