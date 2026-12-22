# Örnek: Onay penceresi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](onay-penceresi-2.md)

**Düzey:** başlangıç · **Fonksiyon:** `main`, `envanter`

**Tam dosya:** [onay-penceresi.js](../../raw/ornekler/arayuz-minioyun/onay-penceresi.js) (73 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Geri alınamayan işlerden önce açılan küçük pencere. Hazır iki örnek var: `main` seviyeyi sıfırlamadan, `envanter` envanteri temizlemeden önce sorar.

![Onay penceresi taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/onay-penceresi.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` ya da `envanter` fonksiyonunu bir tuşa bağla.
- Kendi işin için `ISLEMLER` tablosuna bir satır ve onu açan tek satırlık bir fonksiyon ekle.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `ISLEMLER` | Her işin başlığı, sorusu ve Evet denince çalışan `evet` fonksiyonu |
| `W`, `H` | Pencerenin boyutu |

## Nasıl çalışır

- Hangi işin sorulduğu `mappet.set` ile saklanır, `handler` işi oradan bulur.
- İş yapılmadan önce kayıt silinir. Bu yüzden çift tıklama işi iki kez yapmaz.
- Enter tuşu `getHotkey` ile, düğme `getLast` ile gelir; ikisi de aynı adı kullanır.

## Kod

```javascript
// ONAY PENCERESİ - "Emin misin?" sorusu sorup yalnızca Evet denirse işi yapar.
// Kurulum: main fonksiyonunu bir tuşa ya da eşyaya bağla (XP sıfırlama örneği).
// envanter fonksiyonu ikinci örnektir; kendi işini ISLEMLER tablosuna ekle.

var W = 220, H = 100;                       // pencere boyutu
```
