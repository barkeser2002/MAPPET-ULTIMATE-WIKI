# Rehber: Kalıcı HUD gösterme

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](hud-2.md)

- `Global` listenin içine değil, `Morphs` ile aynı düzeye yazılır: `{Global: true, Morphs: [...]}`.
- `Morphs` içindeki alan adları denetlenmez. `OrthoX` yerine `orthoX` yazarsan hata gelmez, değer 0 kalır.
- `Scale` yazılmazsa ya da 1 bırakılırsa morph görünmeyecek kadar küçük olur. HUD açıldı ama ekranda bir şey yoksa önce buna bak.
- `OrthoY` aşağıdan yukarı sayılır. Menülerdeki `ry` ise yukarıdan aşağı gider; ikisini karıştırma.
- `setupHUD` sahnenin o anki halini oyuncuya kopyalar. Sahneyi sonradan `set` ile değiştirirsen açık olan HUD değişmez; `setupHUD("boss")` çağrısını yinele.
- Sahne **HUD sahneleri** panelinde birinin önünde açıksa `set` hata verir.

Tek parçayı değiştirirken sahneyi yeniden kaydetme; `changeHUDMorph` yeter. Bu örnek yukarıdaki elması yazıya çevirir:

```javascript
function main(c)
{
    var p = c.getSubject();
    var yazi = mappet.createCompound();

    yazi.setString("Name", "label");
    yazi.setString("Label", "Can: " + Math.ceil(p.getHp()));
    yazi.setInt("Color", 0xff4040);

    p.changeHUDMorph("boss", 0, yazi);    // 0: listedeki ilk morph
}
```

Panelde hazırlanmış bir sahnenin bütün alanlarını görmek için `c.send(c.getServer().getHUDs().get("ad").stringify())` yaz. Kopyalama, taşıma ve silme bütün içeriklerde aynıdır: [scriptten event, arayüz ve tetik oluşturma](../../yenilikler/script/icerik-api.md).

HUD'u scriptle kaydetmek oyunda denendi; `label` örneği oyunda ayrıca çalıştırılmadı.

Kaynak scriptler: [`codemanskilltree.js`](../../root-scripts/codemanskilltree/index.md)
