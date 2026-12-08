# Script sandbox (hangi sınıflara erişilir, dosya hapishanesi, komut koruması)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/9 · [önceki](sandbox-4.md) · [sonraki](sandbox-6.md)

- `ScriptUtils`, `Mappet`, `Forge` sunucu nesnesi ve `log4j` yasaktır.

Pratik sonuç: Mappet'in kendi `c`, `mappet` ve `s` nesneleri etkilenmez. Yani normal bir script `Java.type` kullanmadan da çalışır. `Java.type` kullanan script'ler yalnızca yukarıdaki listeye girebilir.

## Ham Minecraft nesneleri ve ölçüm (`ScriptRawAccess`, `/mp security rawusage`)

Mappet API'sinde bazı nesneler Minecraft'ın kendi nesnesini döndürür. Bunları çağırmak Mappet'in sağladığı güvenli yüzeyin dışına çıkmaktır. Bu çağrılar **engellenmez**, yalnızca sayılır.

| Metot (sınıf) | Döndürdüğü tip |
|---|---|
| `getMinecraftServer()` (`ScriptServer`) | `MinecraftServer` |
| `getMinecraftWorld()` (`ScriptWorld`) | `World` |
| `getMinecraftPlayer()` (`ScriptPlayer`) | `EntityPlayerMP` |
| `getMinecraftEntity()` (`ScriptEntity`) | `Entity` |
| `getMappetNpc()` (`ScriptNpc`) | `EntityNpc` |
| `getMinecraftTileEntity()` (`ScriptTileEntity`) | `TileEntity` |
| `getMinecraftBlockState()` (`ScriptBlockState`) | `IBlockState` |
| `getMinecraftInventory()` (`ScriptInventory`) | `IInventory` |
| `getMinecraftItem()` (`ScriptItem`) | `Item` |
| `getMinecraftItemStack()` (`ScriptItemStack`) | `ItemStack` |
| `getMinecraftRayTraceResult()` (`ScriptRayTrace`) | `RayTraceResult` |

Ölçüm kuralları:
