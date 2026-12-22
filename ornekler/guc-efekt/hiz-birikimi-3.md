# Örnek: Hız birikimi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](hiz-birikimi-2.md) · [sonraki](hiz-birikimi-4.md)

```javascript
function carp(p, d, yx, yz)
{
    var w = p.getWorld(), pos = p.getPosition();
    var on = { x: pos.x + yx, y: pos.y + 1, z: pos.z + yz };
    var liste = canlilar(w, on, 1.4, p);

    if (liste.length === 0) return;

    for (var i = 0; i < liste.length; i++)
    {
        liste[i].damageAs(p, AYAR.hasar);
        liste[i].addMotion(yx * 1.3, 0.5, yz * 1.3);
    }

    d.k *= 0.5;
    fx(w, "explode", on, 15, 0.4, 0.1);
    ses(w, "entity.irongolem.attack", on, 1, 0.8);
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `tekTik`, `acKapa`, `acikOyuncu`, `uzaklik`, `hedefMi`, `canlilar`, `fx`, `toz`, `nokta`, `cizgi`, `ses`, `cubuk`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- Hız `getMotion()` ile değil iki tur arasındaki konum farkıyla ölçülür. Duvara dayanıp koşmaya çalışan oyuncu bu yüzden hız biriktiremez.
- `setWalkSpeed` oyuncunun kaydına yazılır ve çıkışta silinmez. `giris` işlevi ve `hizbirikimi_acik` işareti olmasa güç açıkken çıkan oyuncu hep hızlı kalırdı.
- Çarpma yönü bakıştan değil gidilen yoldan alınır; yana bakarak koşan oyuncu da doğru yöne savurur.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Suyun üstünde koşma: `k` yüksekken altındaki blok suysa dikey hızı 0 yap.
- Ani dönüşte hız kaybettir: önceki tur yönüyle iç çarpımı küçükse `k` değerini yarıla.
- Tam hızda [zincir şimşek](zincir-simsek.md) örneğindeki `simsek` çizimini iz olarak kullan.
