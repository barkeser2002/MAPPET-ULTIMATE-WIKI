# Örnek: Rehber kitabı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](rehber-kitabi-2.md)

**Düzey:** başlangıç · **Fonksiyon:** `main`

**Tam dosya:** [rehber-kitabi.js](../../raw/ornekler/arayuz-minioyun/rehber-kitabi.js) (101 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Sunucu kurallarını ve rehber yazılarını oyunda gösterir. Arama kutusu hem başlıklarda hem metinlerde arar.

![Rehber kitabı taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/rehber-kitabi.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa, eşyaya ya da NPC'nin tıklama tetikleyicisine bağla.
- `SAYFALAR` listesine kendi konularını yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `SAYFALAR` | Konular: `baslik` ve satır satır `metin` |
| `W`, `H` | Pencerenin boyutu |

## Nasıl çalışır

- Arama Türkçe harfleri sadeleştirir; “ciftci” yazınca “Çiftçi” de bulunur.
- `updateDelay(200)` yazmayı bırakınca bir kez arar, her harfte paket göndermez.
- `openUI(ui, true)` ilk seçimin veride hazır olmasını sağlar.

## Kod

```javascript
// REHBER KİTABI - Solda konu listesi ve arama, sağda seçilen konunun metni.
// Kurulum: main fonksiyonunu bir kitaba (eşya tetikleyicisi), tuşa ya da NPC'ye bağla.

var W = 380, H = 210;                        // panel boyutu
```
