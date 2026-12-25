# Örnek: Tek scriptle sunucu kurulumu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](tek-scriptle-kurulum-2.md)

Tek bir script, sunucunun küçük bir düzenini baştan kurar: giren oyuncuyu karşılayan bir event, seviyeye göre puan veren bir fonksiyon, `!market` yazınca açılan bir menü ve ölüm sayacı. Event, menü ve tetikler panelde elle hazırlanmaz; hepsini script oluşturur.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

## Kurulum

1. Mappet panelinde `kurulum` adlı bir script aç, aşağıdaki kodu yapıştır. Ad değişirse kod çalışmaz, çünkü script kendini bu adla çağırır.
2. **Sunucu ayarları** panelinde **Sunucu: yüklendi** (`server_load`) tetiğine script adımı ekle: script `kurulum`, fonksiyon `main`.
3. Sunucuyu yeniden başlatmadan denemek için bir kez elle çalıştır: `/mp script exec @s kurulum`.

Denemek için çıkıp gir, sonra sohbete `!market` yaz. Ödül kolunu görmek için girmeden önce seviyeni ayarla: `/mp state set @s seviye 5`.

## Kod

İndir: [tek-scriptle-kurulum.js](../../raw/ornekler/sunucu-rp/tek-scriptle-kurulum.js)

```javascript
// tek-scriptle-kurulum.js: karşılama event'i, puan fonksiyonu, market menüsü ve üç tetiği tek seferde kurar
// Tetikleyiciler: server_load -> main (ötekileri script kendisi bağlar). Scriptin adı "kurulum" olmalı
// Mappet 1.3.38 ve üstü gerekir
```
