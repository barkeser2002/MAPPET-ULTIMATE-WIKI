# Zamanlanmış script çağrıları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](zamanlama-4.md)

### Arka plan: `ExecutableQueue`

- Her tick'te bekleyen işler sırayla çalışır. Tick sırasında eklenenler bir sonraki tick'ten itibaren çalışır.
- Çalışan iş `false` dönerse (bitmemiş) bir sonraki tick'e kalır; bitince (`true`) kuyruktan çıkar. Hata atan iş de kuyruktan çıkar.
- Kuyrukta her iş bir tutamaç (`getHandle`), bir sahip oyuncu (`getOwner`) ve bir grup (`getGroup`) taşır. Grup, scriptin adı ile oyuncunun birleşimidir (`owner#oyuncuUUID`); sınır bu gruba göre sayılır.
- Yeni iş eklenirken kuyruk dolu ise iş eklenmez ve `false` döner.
