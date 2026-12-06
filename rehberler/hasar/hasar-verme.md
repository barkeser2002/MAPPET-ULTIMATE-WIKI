# Rehber: Hasar verme ve iyileştirme

[← Hasar, can ve ölüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](hasar-verme-2.md)

Hasar vermenin dört yolu var ve sonuçları farklıdır:

```javascript
hedef.damage(6);                    // 3 kalp, kaynağı belirsiz
hedef.damageAs(p, 6);               // 3 kalp, p vurmuş sayılır
hedef.damageWithItemsAs(p);         // p elindeki eşyayla vurmuş gibi
hedef.setHp(hedef.getHp() - 6);     // canı doğrudan yaz
```

- `damage(miktar)`: boşluk hasarı olarak uygulanır. Zırh bunu azaltmaz, yaratıcı moddaki oyuncuya bile işler. Öldürürse ölüm mesajında saldıran görünmez.
- `damageAs(saldiran, miktar)`: saldıranın vurduğu sayılır. Zırh hasarı azaltır, moblar saldırana düşman olur, ölüm mesajı ve skor ona yazılır. Güçlerin çoğunda doğru seçim budur.
- `damageWithItemsAs(oyuncu)`: oyuncunun elindeki silahın hasarı, büyüleri ve bekleme süresiyle gerçek bir vuruş yapar.
- `setHp`: hasar değil, can yazmadır. Hasar animasyonu, itme ve tetikleyiciler çalışmaz. Canı tam belirli bir değere getirmek ya da iyileştirmek için kullanılır.

Miktar yarım kalp cinsindendir: 2 bir kalp, 20 tam can.

İyileştirme ve can sınırı:

```javascript
p.setHp(Math.min(p.getMaxHp(), p.getHp() + 8));     // 4 kalp iyileştir
p.setHp(p.getMaxHp());                              // tam can

npc.setMaxHp(200);
npc.setHp(200);
```

Önce en yüksek canı, sonra canı yaz; ters sırada can eski sınırda kesilir.

Alan hasarı: çevredeki canlıları gez, kullananı atla.
