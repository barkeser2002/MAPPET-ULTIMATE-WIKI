# Örnek: Can emen kılıç

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](can-emen-kilic-2.md)

## Nasıl çalışıyor

- `damage` değeri vuruşun zırhtan önceki hasarıdır. Zırhlı hedefte gerçek hasar daha düşük olur; emme yine bu sayıdan hesaplanır.
- `setHp` hasar değil can yazmadır, hiçbir tetikleyiciyi yeniden çalıştırmaz. Bu yüzden burada döngü koruması gerekmez.
- `tam - can` sınırı canın üst sınırı aşmasını, `ara` ise hızlı tıklamayla sınırsız can basmayı engeller.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Fazla gelen canı `absorption` iksir etkisine çevir; canı tam olan oyuncu sarı kalp kazansın.
- Yalnızca gece çalışsın: `c.getWorld().getTime() % 24000 > 13000`.
- Zombi ve iskeletten emerken can yerine zehir ver (`kurban.getEntityId()` ile ayır).

## İlgili sayfalar

- [Hasar verme ve iyileştirme](../../rehberler/hasar/hasar-verme.md)
- [Vuruş tetikleyicisi](../../rehberler/esya-tetikleyici/vurus.md)
- [Alev kılıcı](alev-kilici.md)
