# Örnek: Yapılacaklar listesi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](yapilacaklar-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Tam dosya:** [yapilacaklar.js](../../raw/ornekler/arayuz-minioyun/yapilacaklar.js) (94 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Her oyuncunun kendi yapılacaklar listesi. Notlar oyuncu durumunda saklanır, sunucu yeniden başlasa da kalır.

![Yapılacaklar listesi taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/yapilacaklar.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `EN_COK` | En çok not sayısı |
| `UZUNLUK` | Bir notun en çok harf sayısı |

## Nasıl çalışır

- Liste JSON olarak tek bir durumda durur. Bozuk ya da boş kayıtta boş liste açılır.
- Satıra sağ tıklayınca `context` menüsü çıkar; seçim `getContext` ile gelir.
- Değişiklikten sonra seçili satır da taşınır, art arda basmak aynı notu oynatır.

## Kod

```javascript
// YAPILACAKLAR LİSTESİ - Oyuncuya özel, kalıcı not listesi. Sağ tık menüsü ve düğmeler.
// Kurulum: main fonksiyonunu bir tuşa bağla.

var W = 260, H = 206;
var EN_COK = 9;                              // liste kutusuna sığan satır sayısı
var UZUNLUK = 34;                            // bir notun en çok harf sayısı

function oku(p)
{
    try { return JSON.parse(String(p.getStates().getString("yapilacaklar"))) || []; }
    catch (e) { return []; }                 // ilk açılışta state boştur
}

function yaz(p, liste) { p.getStates().setString("yapilacaklar", JSON.stringify(liste)); }
```
