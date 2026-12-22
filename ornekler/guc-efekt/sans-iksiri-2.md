# Örnek: Şans iksiri

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](sans-iksiri.md) · [sonraki](sans-iksiri-3.md)

```javascript
function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var s = sec();

    if (s.etki === "") p.setHp(p.getMaxHp());
    else p.applyPotion(mappet.getPotion(s.etki), s.sure * 20, s.seviye, true);

    p.sendTitleDurations(5, 30, 10);
    p.sendTitle(s.ad);
    p.sendSubtitle(s.sure > 0 ? "§7" + s.sure + " saniye" : "§7Hemen etkili");

    var m = govde(p);

    fx(c.getWorld(), s.tur, m, 30, 0.5, 0.05);
    ses(c.getWorld(), "entity.experience_orb.pickup", m, 1, 0.8);
}

// Ağırlığa göre seçim: 0 ile toplam arasında bir sayı tut, payları sırayla düş
function sec()
{
    var toplam = 0, i;

    for (i = 0; i < SONUCLAR.length; i++) toplam += SONUCLAR[i].agirlik;

    var kalan = Math.random() * toplam;

    for (i = 0; i < SONUCLAR.length; i++)
    {
        kalan -= SONUCLAR[i].agirlik;

        if (kalan < 0) return SONUCLAR[i];
    }

    return SONUCLAR[0];
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `govde`, `fx`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- `FinishedUsing`, eşya sonuna kadar kullanılınca çalışır. Yarıda bırakılan içme `UseStop` tetikleyicisine düşer.
- `sendTitleDurations` başlıktan önce çağrılır; sonra çağrılırsa ekrandaki başlığın süresi yeni değerlerle baştan başlar.
- Yeni sonuç eklemek için tabloya bir satır yaz, kodun geri kalanı değişmez.

## Genişletme fikirleri

- Tabloya `isle: function (c, p) { ... }` alanı ekle; ışınlanma ya da eşya verme gibi özel sonuçlar yaz.
- Art arda aynı sonuç çıkmasın: son sonucu state'e yaz, eşitse yeniden seç.
- `CustomData` ile `sans: 2` gönder; iki kez seçip daha seyrek olanı ver.
