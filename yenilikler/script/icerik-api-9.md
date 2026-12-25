# Script'ten event, arayüz ve tetik oluşturma

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 9/10 · [önceki](icerik-api-8.md) · [sonraki](icerik-api-10.md)

## Kurallar

- **İzin değişmedi.** Bu metotları her sunucu script'i kullanır. Script yazmak için gereken izin neyse o yeterlidir; yeni bir izin yoktur.
- **Denetim kaydı.** Script'in yaptığı değişiklikler `script:AD` adıyla **Güvenlik** panelindeki denetim kaydına yazılır. Aynı içeriği yeniden yazan `set` bir şey değiştirmediği için kayda da geçmez.
- **Satır içi kod yazılamaz.** Script, başka bir içeriğe kod metni ekleyemez; yalnız kayıtlı bir script'in adını verebilir. Panelde kod yazılmış bir içeriği okuyup koduna dokunmadan aynı ada geri kaydetmek olur.
- **Komut süzgeci aynıdır.** Script'ten çalıştırılması yasak olan komutlar tetikte ve event'te de yasaktır.
- **Açık panel korunur.** Bir içerik panelde birinin önünde açıksa script onu değiştiremez, taşıyamaz ve silemez; hata alırsın. Sunucu ayarları paneli açıkken eklenen adımlar ise panel kaydedilince silinmez.
- **Ana iş parçacığı.** Değişiklik yapan metotlar sunucunun ana iş parçacığında çalışır. Başka bir iş parçacığından gelen işi `c.scheduleScript` ile oraya taşı.

Script ve event adımına verdiğin `data` değerleri yalnız sayı, metin ya da doğru/yanlış olabilir. Doğru/yanlış script'e 1 ve 0 olarak gelir. Nesneyi `JSON.stringify` ile metne çevirip ver, okurken `JSON.parse` kullan.

Yanlış tetik ya da script adı, eksik alan ve bozuk içerik, neyin yanlış olduğunu yazan bir hata verir. Sık görülen yedisi ve çözümleri: [hata mesajları](../../sss/hata-mesajlari.md).
