# Rehber: Kalıcı HUD gösterme

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](hud-2.md)

Menü kapandıktan sonra da ekranda kalan gösterge için Mappet'in HUD sahneleri kullanılır. HUD sahnesi bir morph listesidir ve **HUD sahneleri** panelinde hazırlanır; script onu açar, kapatır ve tek bir parçasını değiştirir. Yeni sürümde sahneyi scriptle de kaydedebilirsin: [HUD'u scriptle kaydetme](hud-2.md). API: [IScriptPlayer](../../api/IScriptPlayer/index.md) içinde `setupHUD`, `changeHUDMorph`, `closeHUD`, `closeAllHUD`.

```javascript
var HUD = "yetenek_hud";   // paneldeki HUD sahnesinin adı

function hudAc(p)
{
    try { return p.setupHUD(HUD) !== false; }
    catch (e) { return false; }
}

function hudParca(p, index, snbt)
{
    try { p.changeHUDMorph(HUD, index, mappet.createCompound(snbt)); }
    catch (e) {}
}

function hudKapat(p)
{
    try { p.closeHUD(HUD); } catch (e) {}
}
```

- `setupHUD(ad)` sahneyi oyuncunun ekranına koyar; sahne yoksa `false` döner.
- `changeHUDMorph(ad, index, morph)` sahnedeki `index` numaralı morph'u değiştirir. Sayım 0'dan başlar: ilk morph 0, ikincisi 1. Morph olarak `AbstractMorph` ya da NBT verilebilir. Sahnenin tamamını yeniden göndermeden tek gösterge güncellenir.
- `closeHUD(ad)` tek sahneyi, `closeAllHUD()` hepsini kapatır.

[`codemanskilltree.js`](../../root-scripts/codemanskilltree/index.md) içindeki kullanım: yetenek ağacında bir güç açıkken ekranın köşesinde gösterge durur; bekleme süresi değiştikçe yalnızca o parça `changeHUDMorph` ile yenilenir. Script HUD'ı açıp açamadığını oyuncu başına önbellekte tutar ve kapatırken yalnızca açtıysa `closeHUD` çağırır.
