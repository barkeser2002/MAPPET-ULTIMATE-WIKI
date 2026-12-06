# SSS: Kayıt ve değer sorunları

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](veri-sorunlari-2.md)

## Kaydettiğim değer kayboluyor

Nereye yazdığına bak. Üç yer vardır ve ömürleri farklıdır:

| Nerede | Ömrü |
| --- | --- |
| State (`getStates()`) | Kalıcı; sunucu kapanıp açılsa da durur. |
| `mappet.set` / `mappet.get` | Sunucu kapanana kadar. |
| Dosyanın en üstündeki `var` | Script yeniden yüklenene ya da sunucu kapanana kadar. |

Kalıcı olması gereken her şey state'e yazılır ([state temelleri](../rehberler/veri-saklama/state-temelleri.md), [geçici bellek](../rehberler/veri-saklama/gecici-bellek.md)). State'e yazdığın halde kayboluyorsa oyunda `/mp state print @s` ile bak: çoğu zaman değer oradadır ama başka adla ya da başka kişinin state'ine yazılmıştır.

## Herkes aynı değeri görüyor

- Değer dosyanın en üstündeki `var` içinde tutuluyordur. O değişken bütün oyuncular için tektir ([hata avı H6](../calismalar/hata-avi/ortak-degisken.md)).
- Ya da oyuncunun değil sunucunun state'ine yazılıyordur: `c.getServer().getStates()` ortak, `p.getStates()` kişiseldir.

## Değer başka oyuncuya yazılıyor

Script hasar ya da vuruş tetikleyicisine bağlıysa subject vuran değil vurulandır; `c.getSubject().getStates()` kurbanın state'idir ([hata avı H13](../calismalar/hata-avi/kurban-ozne.md)).

## Sayı 5.0 diye görünüyor

State sayıları ondalıklıdır. Göstermeden önce `Math.floor(...)` ile tam sayıya çevir; ondalık gerekiyorsa `sayi.toFixed(1)` kullan.

## getNumber hep 0 veriyor

- Anahtar adı yazarken ve okurken aynı mı? Büyük ve küçük harf ayrıdır.
- Değer `setString` ile mi yazıldı? Dizgi olarak yazılan değer `getNumber` ile okunmaz; 0 döner.
- Doğru kişinin state'i mi? Oyuncu state'i ile sunucu state'i ayrı depolardır.
