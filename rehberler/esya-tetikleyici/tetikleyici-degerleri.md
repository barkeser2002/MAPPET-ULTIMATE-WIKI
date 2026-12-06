# Rehber: Eşya tetikleyicilerinin scripte gönderdikleri

[← Scriptli eşyalar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tetikleyici-degerleri-2.md)

Eşyadaki bir script bloğu çalışınca script, sunucu tetikleyicilerindekiyle aynı olay nesnesini alır ([tetikleyiciler](../temeller/tetikleyiciler.md)). Kimin subject olduğu ve hangi değerlerin geldiği tetikleyiciye göre değişir. Liste Mappet kaynağındaki eşya olay işleyicisinden çıkarıldı.

| Tetikleyici | Subject | Object | `c.getValue` anahtarları |
|---|---|---|---|
| `InteractWithAir` | tıklayan | yok | `x`, `y`, `z`, `hand` |
| `InteractWithBlock` | tıklayan | yok | `block`, `meta`, `x`, `y`, `z`, `hand` |
| `InteractWithEntity` | tıklayan | tıklanan varlık | `hand` |
| `AttackEntity` | **vurulan** | **vuran** | `damage` |
| `HitBlock` | vuran | yok | `x`, `y`, `z`, `hand` |
| `BreakBlock` | kıran | yok | `block`, `meta`, `x`, `y`, `z` |
| `PlaceBlock` | koyan | yok | `block`, `meta`, `x`, `y`, `z`, `hand` |
| `OnHolderTick` | tutan | yok | `hand` |
| `StartedHolding`, `StoppedHolding` | tutan | yok | `item` |
| `Pickup`, `FirstPickup`, `Toss` | oyuncu | yok | `item`, `entityItem` |
| `UseStart`, `UseStop`, `OnUseTick`, `FinishedUsing` | kullanan | yok | `item`, `duration` |

Okurken dikkat edilecekler:

- `hand` değeri `"main"` ya da `"off"` dizgisidir.
- `item` bir eşya nesnesidir ([IScriptItemStack](../../api/IScriptItemStack/index.md)), `entityItem` yerdeki eşya varlığıdır.
- `x`, `y`, `z` blok tetikleyicilerinde bloğun, havaya tıklamada oyuncunun durduğu bloğun konumudur. Sayılar Java'dan gelir; hesaba sokmadan önce `Number(...)` ile çevir.
- `AttackEntity` diğerlerinin tersidir: subject eşyayı tutan değil, vurulan varlıktır. Ayrıntısı [vuruş tetikleyicisi](vurus.md) sayfasında.

Aynı scripti birden çok tetikleyiciye bağlayacaksan hangisinden geldiğini değerlerden anlayabilirsin:
