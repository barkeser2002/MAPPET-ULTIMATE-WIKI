# Örnek: Athena oyuncu listesi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](athena-oyuncu-listesi-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Athena UI gerekir:** Mappet 1.3.18 ve üstü, oyuncuda athena-ui 1.6.0 ve üstü. Bkz. [Athena UI rehberi](../../rehberler/athena-arayuz/index.md).

**Tam dosya:** [athena-oyuncu-listesi.js](../../raw/ornekler/arayuz-minioyun/athena-oyuncu-listesi.js) (129 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Solda çevrimiçi oyuncular, sağda seçilenin canı, seviyesi, oyun kipi ve uzaklığı. Yetkililer “Yanına git” düğmesini de görür.

![Athena oyuncu listesi taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/athena-oyuncu-listesi.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu bir tuşa bağla.
- `YETKILILER` listesine adları küçük harfle yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `SATIR` | Bir sayfadaki oyuncu sayısı |
| `YETKILILER` | Yanına gidebilenler |

## Nasıl çalışır

- Ekran bir kez çizilir. Sayfa değişince düğmelerin yalnızca yazısı değişir.
- Yetki basılınca yeniden denetlenir, başka boyuttaki oyuncunun yanına gidilmez.

## Kod

```javascript
// ATHENA OYUNCU LİSTESİ - Sayfalı liste, sağda seçilen oyuncunun bilgisi.
// Gerekir: Mappet 1.3.18+ ve oyuncuda athena-ui 1.6.0+. Kurulum: main fonksiyonunu bir tuşa bağla.

var SATIR = 7;                               // bir sayfadaki oyuncu sayısı
var YETKILILER = ["yetkili1"];               // "Yanına git" düğmesini kullanabilenler (küçük harfle)
var KIPLER = ["Hayatta kalma", "Yaratıcı", "Macera", "İzleyici"];

function yetkiliMi(p) { return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }
```
