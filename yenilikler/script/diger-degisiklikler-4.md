# Diğer script API değişiklikleri (Aralık 2026)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](diger-degisiklikler-3.md) · [sonraki](diger-degisiklikler-5.md)

### Ham Minecraft nesne getter'ları — `ScriptItem`, `ScriptItemStack`, `ScriptInventory`, `ScriptBlockState`, `ScriptTileEntity`

- `getMinecraftItem()`, `getMinecraftItemStack()`, `getMinecraftInventory()`, `getMinecraftBlockState()`, `getMinecraftTileEntity()`: dönüş değişmedi; her çağrı `ScriptRawAccess.note` ile sayılır.
- Bu getter'lar bir script'in Minecraft iç nesnesine ne sıklıkta eriştiğini ölçer. Kullanım engellemez.

### `IScriptItemStack.setCount(int)` — `ScriptItemStack` (değişti)

- Sayı artık `0..127` aralığına kırpılır (`Math.max(0, Math.min(count, 127))`). Sebep: stack boyutu diskte byte olarak saklanır; 127 üstü değerler yüklemede bozulurdu.
- Aynı kırpma `setCount`'un kullandığı artırma yolunda da uygulanır (`Math.min(newCount, 127)`).
- Örnek: `stack.setCount(200)` → stack boyutu 127 olur.

### `IScriptItemStack` lore metotları — `ScriptItemStack` (değişti)

- Lore okunurken artık NBT etiketi eklenmez. Okuma yan etkisiz olur.
- Lore değiştirilirken (`display`/`Lore` yoksa) boş etiketler eklenir.

## Sınırlar ve dikkat edilecekler

- `scheduleScript` artık `int` döner; eski kodda dönüş değeri kullanılmıyorsa etkisi yoktur. Kuyruk dolduğunda sessizce `0` döner ve iş zamanlanmaz. Sınır dolu olduğunda hata verir (yukarıdaki mesaj) ve bu durum `0` dönüşünden ayrıdır.
- `getStorage()` satır içi trigger kodunda ve REPL'de çalışmaz.
- `ReplOutput` (REPL) yalnızca `print` çıktısını tutar. Eskiden REPL motoru tüm script manager'a erişebiliyordu; artık yalnızca `__repl__` (ReplOutput) ve `mappet`, `c`, `s` globalleri verilir. Sonuç: REPL kodu script yöneticisinin metotlarını çağıramaz.
