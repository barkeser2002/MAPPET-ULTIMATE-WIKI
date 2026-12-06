# sessizbotgokuwhite.js — analiz

[← sessizbotgokuwhite.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_analiz.md) · [sonraki](_analiz-3.md)

## Veri
- Birlik oyuncu state'inde tek JSON nesnesidir ([readSquad()](readSquad.md), [saveSquad()](saveSquad.md)): `units` (asker kimlikleri ve son konumları), `mode`, `anchor`, `target`, `dim`, `speed`, `pick` (bekleyen emir), `stats`.
- Döngünün çalıştığı bilgisi geçici bellektedir ([sessionKey()](sessionKey.md)); sunucu yeniden başlayınca silinir, ilk kullanımda döngü yeniden kurulur.

## Çağırma
[spawnSquad()](spawnSquad.md) sahibin arkasında dört diziliş noktası hesaplar ([formation()](formation.md)), her biri için yürünebilir zemin arar ([ground()](ground.md)). Dört nokta bulunamazsa hiç asker çağrılmaz. Askerler `world.spawnNpc(sablon, x, y, z)` ile doğar; gezinme, etrafa bakma ve eşya toplama kapatılır, can ayarlanır. Biri bile üretilemezse üretilenler silinir.

## Döngü: [startSquad()](startSquad.md)
1. Bellekteki bayrak doluysa ikinci döngü başlamaz.
2. Her turda kayıt yeniden okunur; menü yalnızca kaydı değiştirir, emri döngü uygular.
3. Her asker kimliğinden bulunur. Bulunamayan asker, son konumu yüklü bir alandaysa ([areaLoaded()](areaLoaded.md)) 8 tur sonra listeden düşer; alan yüklü değilse beklenir.
4. Kipe göre asker yürütülür ([moveUnit()](moveUnit.md)) ya da dövüştürülür ([fightUnit()](fightUnit.md)). Koruma kipinde yakındaki düşman [findGuardTarget()](findGuardTarget.md) ile bulunur.
5. Hedef ölür, boyut değiştirir ya da takip mesafesinden çıkarsa kip "geri çekil" olur.
6. Kayıt yalnızca değiştiyse yazılır (turun başındaki JSON metniyle karşılaştırılır).
