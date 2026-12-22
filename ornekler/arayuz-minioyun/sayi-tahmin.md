# Örnek: Sayı tahmin

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](sayi-tahmin-2.md)

**Düzey:** başlangıç · **Fonksiyon:** `main`

**Tam dosya:** [sayi-tahmin.js](../../raw/ornekler/arayuz-minioyun/sayi-tahmin.js) (86 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

1 ile 100 arasındaki sayıyı yedi hakta bul. Çubuk, sayının hâlâ olabileceği aralığı gösterir.

![Sayı tahmin taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/sayi-tahmin.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa ya da NPC'nin tıklama tetikleyicisine bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `UST` | Tutulan en büyük sayı |
| `HAK` | Tahmin hakkı |

## Nasıl çalışır

- Yazı kutusundan gelen değer sayı mı, tam sayı mı diye denetlenir. Hatalı yazı hak götürmez.
- Kutuyu temizlerken `data.setString` ile sunucudaki kopya da boşaltılır.

## Kod

```javascript
// SAYI TAHMİN - Yazı kutusu, ipucu ve her tahminde daralan çubuk.
// Kurulum: main fonksiyonunu bir tuşa ya da NPC'ye bağla.

var UST = 100;                               // 1 ile UST arasında sayı tutulur
var HAK = 7;                                 // 100 için 7 hak, ortadan bölerek her zaman yeter
var W = 250;                                 // çubuğun genişliği

function oku(p) { return JSON.parse(String(mappet.get("sayi." + p.getName()))); }

function yaz(p, s) { mappet.set("sayi." + p.getName(), JSON.stringify(s)); }
```
