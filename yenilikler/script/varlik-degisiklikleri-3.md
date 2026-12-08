# Varlık, oyuncu ve NPC script API'si: Aralık 2026 değişiklikleri

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](varlik-degisiklikleri-2.md) · [sonraki](varlik-degisiklikleri-4.md)

- Serbest metin komutlarının (`say`, `tellraw`, `title` vb.) içeriği taranmaz. `tp`, `give`, `effect`, `summon`, `playsound` gibi komutlar serbesttir.
- Filtre kapalıysa ya da log modundaysa komut yine çalışır (aşağıda Ayarlar tablosu).

Örnek:

```js
// Engellenmez: normal RP komutu
function main(c) {
    c.getSubject().executeCommand("give @p minecraft:apple 1");
}

// Engellenir (filtre açıksa): yetki yükseltme, sessizce atlanır
function main(c) {
    c.getSubject().executeCommand("op Saldirgan");
}
```

### `getMinecraftEntity()`, `getMinecraftPlayer()`, `getMappetNpc()` — davranış değişmedi, ölçüm eklendi

- Dönüş değeri aynıdır. Her çağrıda `ScriptRawAccess.note(...)` çalışır. Script hapisteyken çağrıldığında sayaç artar. Yeni bir script ve metot çifti için konsola `[Mappet-Raw]` yazılır. Engellenmez.
- Konsol tablosu: `/mp security rawusage`.

### `moveTo(...)` ve `getSkin()` — düzeltme

- Büyük/küçük harf dönüşümleri `Locale.ROOT` ile yapılır. Türkçe ya da başka yerel ayarlı sunucuda `interpolation` ve oyuncu adı yanlış harflere dönüşmez. Kullanıcıya görünen bir değişiklik yoktur.
