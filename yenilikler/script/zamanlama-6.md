# Zamanlanmış script çağrıları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](zamanlama-5.md)

### Arka plan: `ExecutableQueue`

- Her tick'te bekleyen işler sırayla çalışır. İşler çalışırken eklenen işe ilk kez sonraki tick'te bakılır; içeriden yazılan gecikme bu yüzden bir tick uzar.
- Çalışan iş `false` dönerse (bitmemiş) bir sonraki tick'e kalır; bitince (`true`) kuyruktan çıkar. Hata atan iş de kuyruktan çıkar.
- Kuyrukta her iş bir tutamaç (`getHandle`), bir sahip oyuncu (`getOwner`) ve bir grup (`getGroup`) taşır. Grup, scriptin adı ile oyuncunun birleşimidir (`owner#oyuncuUUID`); sınır bu gruba göre sayılır.
- Yeni iş eklenirken kuyruk dolu ise iş eklenmez ve `false` döner.
