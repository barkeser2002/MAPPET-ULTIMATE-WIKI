# portalgunwhiteezoic.js — analiz

[← portalgunwhiteezoic.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Oyuncu baktığı iki zemin bloğunu sırayla seçer; A ve B noktaları arasında iki yönlü portal kurulur. Portalın içine giren oyuncu diğer uca ışınlanır. Portal yalnızca sahibine ya da herkese açık olabilir.

## Giriş noktaları
- [main()](main.md): eşyanın sağ tık tetikleyicisi. Duruma göre menüyü açar ya da nokta seçer; eğilerek tıklamak seçimi iptal edip menüye döner.
- [portalMenu()](portalMenu.md): menü işleyicisi (yerleştir, bağlantıyı kes, erişim, kapat).

## Ayarlar
- `PORTAL_REACH` (32): nokta seçme menzili.
- `PORTAL_TICK` (3): döngü aralığı, tick.
- `PORTAL_RADIUS` (0.95): portalın etki yarıçapı.
- `PORTAL_MIN_DISTANCE` (4): iki nokta arasındaki en az mesafe.
- `PORTAL_ACCESS`: erişim state'i (1 ise herkes geçer).

## Veri
- Portal çifti geçici bellekte JSON olarak durur ([portalData()](portalData.md), [savePortalData()](savePortalData.md)): `step` (0 menü, 1 A bekleniyor, 2 B bekleniyor), `pending`, `a`, `b`, `token`, `click`.
- Erişim seçimi oyuncu state'indedir; sunucu yeniden başlasa da kalır. Portalın kendisi bellekte olduğu için yeniden başlatmada kapanır.
