# SSS: Hata mesajları ne diyor

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 5/8 · [önceki](hata-mesajlari-4.md) · [sonraki](hata-mesajlari-6.md)

## "An unknown error occurred while attempting to perform this command"

Bu cümle Mappet'in değil Minecraft'ındır ve neredeyse her zaman sonsuz çağrı demektir (`StackOverflowError`). Asıl hata sunucu günlüğündedir. Bakılacaklar:

- Kendini **zamanlamadan** çağıran fonksiyon: `dongu(c)` yerine `c.scheduleScript("dongu", 1)` olmalı.
- Birbirini `executeScript` ile çağıran iki script.
- Hasar tetikleyicisinde hasar vermek ([hata avı H17](../calismalar/hata-avi/kendini-tetikleyen-hasar.md)).

Aynı hata komuttan değil tetikleyiciden gelirse sunucuyu kapatabilir. Kendini çağıran kodu önce deneme dünyasında çalıştır.

## Mesaj yok ama döngü durdu

Zamanlanmış fonksiyonda çıkan hata sohbete yazılmaz; o tur kesilir ve fonksiyon kendini yeniden zamanlayamadığı için döngü sessizce biter. Döngü gövdesini `try/catch` içine alıp hatayı günlüğe yaz: [hata yakalama](../rehberler/temeller/hata-yakalama.md).
