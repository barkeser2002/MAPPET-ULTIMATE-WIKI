# Örnek: Sunucu menüsü

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](sunucu-menusu-2.md)

**Düzey:** başlangıç · **Fonksiyon:** `main`

**Tam dosya:** [sunucu-menusu.js](../../raw/ornekler/arayuz-minioyun/sunucu-menusu.js) (99 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Oyuncunun her yerden açacağı ana menü. Düğmeler `MENU` tablosundan üretilir: satır ekleyince düğme de, pencerenin boyu da kendiliğinden ayarlanır.

![Sunucu menüsü taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/sunucu-menusu.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla.
- `MENU` içindeki komutları ve `oyunlar` script adını kendi sunucuna göre değiştir.
- `YETKILILER` listesine oyuncu adlarını küçük harfle yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `MENU` | Düğmeler: yazı, ipucu, renk, tür ve değer |
| `tur` | `komut` oyuncunun, `sunucu` sunucunun yetkisiyle çalışır; `mesaj` sohbete yazar, `script` başka script açar |
| `birKez` | Kayıt adı; bu düğmeyi her oyuncu bir kez kullanır |
| `SUTUN` | Yan yana düğme sayısı |

## Nasıl çalışır

- Yetki hem düğme çizilirken hem basılınca denetlenir. Soluk düğme tek başına koruma değildir.
- `{ad}` yerine oyuncunun adı yazılır.

## Kod

```javascript
// SUNUCU MENÜSÜ - Tek listeden kurulan ana menü: komut, mesaj, script ya da bağlantı satırı.
// Kurulum: main fonksiyonunu bir tuşa ya da ".menu" sohbet komutuna bağla.

var BASLIK = "SUNUCU MENÜSÜ";
```
