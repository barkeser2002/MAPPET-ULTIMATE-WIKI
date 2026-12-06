# Çalışma İ3: Canlı güncellenen menü: kronometre

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](canli-menu-2.md)

**Düzey:** ileri · **Süre:** 50 dk · **Önce oku:** [canlı güncelleme](../../rehberler/arayuz/canli-guncelleme.md), [gerçek zamanlı döngü](../../rehberler/oyunlar/gercek-zamanli-dongu.md), [geçici bellek](../../rehberler/veri-saklama/gecici-bellek.md)

## Görev

Ekranda kendi kendine ilerleyen bir kronometre menüsü yap:

- "Başlat/Durdur" ve "Sıfırla" butonları, onda bir saniye duyarlıkla süre yazısı, 10 saniyede bir dolan çubuk.
- Süre, oyuncu hiçbir şeye basmadan da ekranda aksın.
- Menü kapanınca döngü dursun. Menü kapalıyken kronometre saymaya devam etsin; yeniden açıldığında doğru süre görünsün.
- Menü art arda iki kez açılırsa iki döngü dönmesin.

## İpuçları

- Süreyi tick sayarak ölçme. Başlangıç anını sakla; geçen süre `Date.now() - başlangıç`.
- Durdurunca o ana kadarki süreyi "birikmiş" olarak yaz; yeniden başlatınca yeni bir başlangıç anı al.
- `handler` içinde yapılan değişiklik kendiliğinden gönderilir. Döngüden yapılan değişiklik için `ctx.sendToPlayer()` gerekir.

## Çözüm

```javascript
var ARALIK = 2;

function oku(ad)
{
    var ham = mappet.get("kron." + ad);

    if (ham) { try { return JSON.parse(String(ham)); } catch (e) {} }

    return { calisiyor: false, baslangic: 0, birikmis: 0, jeton: 0 };
}

function yaz(ad, d) { mappet.set("kron." + ad, JSON.stringify(d)); }

function gecen(d) { return d.birikmis + (d.calisiyor ? Date.now() - d.baslangic : 0); }

function ciz(yazi, cubuk, d)
{
    var ms = gecen(d);

    yazi.label((Math.floor(ms / 100) / 10).toFixed(1) + " sn");
    cubuk.removeAll();
    cubuk.rect(0, 0, 120, 6, 0xff222222);
    cubuk.rect(0, 0, Math.floor(ms % 10000 / 10000 * 120), 6, 0xff55ccff);
}
```
