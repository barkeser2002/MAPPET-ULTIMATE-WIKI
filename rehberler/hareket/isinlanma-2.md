# Rehber: Işınlanma

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](isinlanma.md)

```javascript
function kaydet(p)
{
    var pos = p.getPosition(), st = p.getStates();

    st.setNumber("donus_x", pos.x);
    st.setNumber("donus_y", pos.y);
    st.setNumber("donus_z", pos.z);
    st.setNumber("donus_boyut", p.getDimension());
}

function don(p)
{
    var st = p.getStates();

    if (!st.has("donus_x")) return false;

    var boyut = st.getNumber("donus_boyut");

    if (p.getDimension() !== boyut) p.setDimension(boyut);

    p.setPosition(st.getNumber("donus_x"), st.getNumber("donus_y"), st.getNumber("donus_z"));
    p.setMotion(0, 0, 0);
    p.setFallDistance(0);

    return true;
}
```

Dikkat edilecekler:

- Koordinatlardan biri sayı değilse (`NaN`) `setPosition` hata fırlatır. State'ten okuduğun değeri `has` ile sına.
- Başka boyuta geçişte önce `setDimension`, sonra `setPosition` çağır. Portal scriptleri boyutu değiştirdikten sonra birkaç tick bekleyip konumu öyle verir; boyut yüklenirken verilen konum kaybolabildiği için bu daha güvenlidir.
- `setDimension` yalnızca -1 (Nether), 0 (normal dünya) ve 1 (End) kabul eder; başka değer hata fırlatır. Kendi açtığın boyut için `teleportToDimension` kullan (yeni sürüm): [yeni boyut](../bloklar/yeni-boyut.md).
- Blok koordinatına ışınlıyorsan x ve z'ye 0.5 ekle, yoksa oyuncu bloğun köşesine düşer.
- Işınlanmayı göstermek için eski ve yeni noktada parçacık ve ses çal, bkz. [efekt rehberleri](../efektler/index.md).
- Yumuşak taşıma gerekiyorsa `varlik.moveTo("quad_out", 30, x, y, z, false)` varlığı verilen tick sayısında kaydırarak götürür.

Kaynak scriptler: `arkayatp.js`, [`codemandeath.js`](../../root-scripts/codemandeath/index.md), `KaranlikPortalPolat.js`, `PortalOlusturPolat.js`, [`TP.js`](../../scripts/TP/index.md)
