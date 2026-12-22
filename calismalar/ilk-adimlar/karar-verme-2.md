# İlk adım A6: Karar verme: if ve else

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](karar-verme.md)

Bu satırı bundan sonraki bütün scriptlerine yaz.

## Kapıları sıraya dizmek

Koşulları iç içe gömmek yerine, olmayacak durumları tek tek kapıda çevir. Asıl iş en altta, girintisiz kalır:

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (p.getHp() >= p.getMaxHp())
    {
        p.send("§7Canın zaten tam.");
        return;
    }

    if (p.getXpLevel() < 1)
    {
        p.send("§cŞifa 1 seviye ister, senin hiç seviyen yok.");
        return;
    }

    p.setXp(p.getXpLevel() - 1, 0);
    p.setHp(p.getMaxHp());
    p.send("§aBir seviye karşılığında iyileştin.");
}
```

Sıraya dikkat: önce bütün denetimler, sonra ödeme, en son ödül. Ödemeyi yukarı alsaydık canı tam olan oyuncu da seviyesini kaybederdi.

## Kendini sına

1. Oyuncu eğiliyorsa (`p.isSneaking()`) "Gizli moddasın", koşuyorsa (`p.isSprinting()`) "Yavaş ol!", ikisi de değilse "Normal" yazsın.
2. Oyuncunun yüksekliği (`p.getPosition().y`) 60'tan azsa "Yer altındasın", 120'den fazlaysa "Çok yüksektesin" desin.
3. Şifa scriptine bir koşul daha ekle: oyuncu suyun içindeyse çalışmasın.
