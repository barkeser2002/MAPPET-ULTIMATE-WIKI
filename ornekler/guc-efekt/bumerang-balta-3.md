# Örnek: Bumerang balta

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](bumerang-balta-2.md) · [sonraki](bumerang-balta-4.md)

```javascript
// Dönen iki uçlu bıçak: karşılıklı iki kol, açı tick'le artar
function ciz(w, m, b)
{
    var renk = b.donuyor ? KIZIL : CELIK;

    for (var kol = 0; kol < 2; kol++)
    {
        var a = b.tick * 0.9 + kol * Math.PI;

        for (var r = 0.2; r <= 0.8; r += 0.2)
        {
            toz(w, { x: m.x + Math.cos(a) * r, y: m.y, z: m.z + Math.sin(a) * r }, renk);
        }
    }

    if (b.tick % 4 === 0) ses(w, "entity.player.attack.sweep", m, 0.3, 1.6);
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `goz`, `govde`, `ileri`, `uzaklik`, `hedefMi`, `canlilar`, `yoldakiler`, `doluMu`, `engel`, `fx`, `toz`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- Dönüş hedefi her tick yeniden okunur; balta sen koşarken de seni bulur.
- `b.vurulan` kimlikle tutulan bir kümedir. Olmasaydı balta içinden geçtiği canlıya her tick vururdu.
- Dönüş noktasına çok yakın canlı yalnızca bir kez hasar alır: Minecraft vurulan canlıyı yarım saniye korur.
- `HAVADA` kaydı üç yerde silinir: yakalanınca, sahibi çıkınca, süre dolunca. Birini unutursan oyuncu sunucu kapanana kadar yeniden atamaz.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Eğilerek atınca iki balta çıksın: yönü sağa ve sola 12 derece döndürüp iki kez `uc` çağır.
- Balta yolda yerdeki eşyaları da toplasın: `isItem()` olanları `hizVer` ile sürükle.
- Toz yerine kendi balta modelini göster: `world.displayMorph` ile 3 tick'lik morph çiz, bkz. hologram rehberi.
