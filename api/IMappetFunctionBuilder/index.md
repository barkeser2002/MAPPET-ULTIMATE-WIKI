# IMappetFunctionBuilder

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Paneldeki görsel fonksiyonları kuran nesne. [IMappetEventBuilder](../IMappetEventBuilder/index.md) içindeki bütün adımlar burada da vardır.

- Adımlar yazdığın sırayla çalışır; açıklama, girdi ve çıktı satırlarının yeri önemli değildir
- `getFunctions().set(ad, kurucu)` ile kaydet, `c.executeFunction(ad, veri)` ile çağır
- `executeFunction` veriyi metin olarak alır: `"{seviye: 4}"`
- Bu yolla çağrılan fonksiyondaki komutlar sunucu adına çalışır: `@s` oyuncuyu bulmaz, yerine `${player_name}` yaz

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu sınıf yoktur.

- Nasıl alınır: `mappet.createFunctionBuilder()`
- Üst sınıf: [IMappetEventBuilder](../IMappetEventBuilder/index.md); oradaki yöntemler burada da çağrılır
- [Tam örnek](_giris.md)
- Ayrıca bak: [Yeni sürüm: içerik API'si](../../yenilikler/script/icerik-api.md)

## Bilgi

- [`description`](description.md): Fonksiyonun açıklamasını yazar
- [`inputs`](inputs.md): Girdi adlarını virgülle ayırarak yazar
- [`outputs`](outputs.md): Çıktı adlarını virgülle ayırarak yazar
- [`pure`](pure.md): Fonksiyonu yalnız hesap yapan fonksiyon olarak işaretler

## Hesap

- [`setVariable`](setVariable.md): İfadeyi hesaplar ve sonucunu bir değişkene yazar
- [`returnValue`](returnValue.md): Fonksiyonu bitirir ve ifadenin sonucunu döndürür
