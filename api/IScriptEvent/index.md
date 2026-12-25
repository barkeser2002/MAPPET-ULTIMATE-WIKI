# IScriptEvent

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](index-2.md)

Script fonksiyonuna gelen tek argüman (`c`). Olayı başlatan varlığa, dünyaya, sunucuya ve olayın taşıdığı değerlere buradan ulaşılır.

- Nasıl alınır: `function main(c)` içindeki `c`.
- Ayrıca bak: [Kopya kâğıdı: olay nesnesi](../../kopya-kagidi/olay-nesnesi.md)
- Özgün İngilizce Javadoc: [ai/api/IScriptEvent.txt](../../ai/api/IScriptEvent.txt)

## Kim ve nerede

- [`getSubject`](getSubject.md): Olayın öznesini, yani olayı başlatan varlığı döndürür
- [`getObject`](getObject.md): Olayın ikinci varlığını döndürür; yoksa `null`
- [`getPlayer`](getPlayer.md): Özne ya da nesneden oyuncu olan ilk varlığı döndürür; ikisi de oyuncu değilse `null`
- [`getNPC`](getNPC.md): Olaydaki Mappet NPC'sini döndürür: özne NPC ise özneyi, değilse nesneyi
- [`getWorld`](getWorld.md): Olayın geçtiği dünyayı döndürür
- [`getServer`](getServer.md): Sunucuyu döndürür

## Olay değerleri

- [`getValues`](getValues.md): Olayın taşıdığı bütün ek değerleri Java `Map` olarak döndürür
- [`getValue`](getValue.md): Verilen addaki olay değerini döndürür; yoksa `null`
- [`setValue`](setValue.md): Olaya değer ekler ya da var olanı değiştirir
- [`getScript`](getScript.md): Çalışan scriptin kimliğini (dosya adını) döndürür
- [`getFunction`](getFunction.md): Çalışan fonksiyonun adını döndürür (çoğunlukla `main`)

## Akış

- [`cancel`](cancel.md): Olayı iptal eder; olayın normal sonucu gerçekleşmez
- [`scheduleScript`](scheduleScript.md): Bir fonksiyonu verilen tick kadar sonra çalıştırır (20 tick = 1 saniye)
- [`cancelScheduled`](cancelScheduled.md): Henüz çalışmamış zamanlanmış işi iptal eder (yeni sürüm)
