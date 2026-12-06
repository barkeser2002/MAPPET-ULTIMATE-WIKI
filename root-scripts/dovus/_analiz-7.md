# dovus.js — analiz

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 7/10 · [önceki](_analiz-6.md) · [sonraki](_analiz-8.md)

## Gözlemler
Kod okumasından çıkarıldı; oyunda denenmedi.

- Kullanılmayan tanımlar: [nowMs()](nowMs.md), [gs()](gs.md), [yawAl()](yawAl.md), [pitchAl()](pitchAl.md), [yonE()](yonE.md), `CONFIG.yerPozAy` ve `KEY_E(faint)` parametresi.
- `setVelocity` ve `setRotation` adları wikideki `IScriptEntity` Javadoc'unda yok; `typeof` ve try/catch koruması yüzünden sessizce atlanır. Belgeli karşılıkları [`IScriptEntity.setMotion`](../../api/IScriptEntity/setMotion.md) ve [`IScriptEntity.setRotations`](../../api/IScriptEntity/setRotations.md).
- Morph'u olmayan oyuncuya poz uygulanmaz; yalnızca ışınlanır ve döndürülür.
- `MOD.tumble` ve `MOD.tumble2` takla açısını sabit tick'lerden (228 ve 349) hesaplar; anahtar karelerin zamanı değişirse bu sayılar da güncellenmeli.
- Sarsıntı yalnızca iki dövüşçünün kamerasını etkiler; izleyenler görmez.
- [iptal()](iptal.md) 40 blok içindeki tüm oyuncuların jetonunu sıfırlar; yakındaki başka dövüşler de biter.
- Başlatan `TE + 1`'de serbest kalır ama hedef baygınken eski döngü sürer. Başlatan bu sırada yeni bir dövüş açarsa `dv_tok` değişir; eski döngü bunu iptal sayıp [dovusBitir()](dovusBitir.md) çağırır ve başlatanın yeni dövüşteki `dv_aktif` ile `resistance` değerlerini de siler.
- Hedefin onayı alınmaz ve sahne boyunca hareket edemez; `sahip` boş bırakılırsa herkes herkese başlatabilir.
