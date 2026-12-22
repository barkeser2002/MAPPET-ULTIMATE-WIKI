# dovus.js — analiz

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 1/10 · [sonraki](_analiz-2.md)

## Ne yapar
İki oyuncu arasında önceden yazılmış, 440 adımlık sinematik bir dövüş oynatır; ardından kaybeden `bayilmaTick` adım baygın kalır. Döngü kendini `1` ile zamanladığı için bir adım 2 tick sürer: sahne kod başlığındaki 22 değil, yaklaşık 44 saniyedir ([neden](../../ornekler/guc-efekt/dongu-suresi.md)). Oyuncular her adımda script tarafından ışınlanır ve döndürülür, morph'larındaki `CustomPose` yeniden yazılarak poz verilir. Varsayılan ayarda gerçek hasar yoktur; parçacık, ses, başlık ve sohbet replikleri sahneyi tamamlar.

## Giriş noktaları
- [main()](main.md): başlatan kişi bir oyuncuya bakarken çalıştırılır ya da item'in "Interact With Entity" olayına bağlanır (hedef o zaman `c.getObject()` ile gelir).
- [iptal()](iptal.md): çalıştıranın ve 40 blok içindeki oyuncuların jetonunu sıfırlar; döngü sonraki tick'te sahneyi toparlar.

## CONFIG ([üst seviye](_ust-seviye.md))
| Anahtar | Varsayılan | Anlamı |
|---|---|---|
| `sahip` | `"Ezoic"` | Yalnızca bu oyuncu başlatabilir; `""` = herkes |
| `menzil` | 12 | Hedef arama menzili (blok) |
| `bayilmaTick` | 200 | Baygınlık süresi (adım); en az 40 uygulanır |
| `gercekHasar` | 0 | Her vuruşta `damage()` ile verilen hasar |
| `sesCarpani` | 1.0 | Seslerin ses düzeyi çarpanı |
| `sarsinti` | true | Vuruşlarda ekran sarsıntısı |
| `konusma` | true | Sohbet replikleri |
| `gerekliAlan` | 0.45 | Boş alan oranı bunun altındaysa başlamaz |
| `yerPozAy` | -13.5 | Tanımlı ama kodda okunmuyor |

`TE = 440`: başlatanın serbest kaldığı adım.
