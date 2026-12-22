# Örnek: Çifte zıplama

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cifte-ziplama.md)

```javascript
function zipla(w, p)
{
    var yon = p.getLook(), m = p.getPosition();

    p.setMotion(yon.x * AYAR.ileri, AYAR.yukari, yon.z * AYAR.ileri);
    p.setFallDistance(0);

    halka(w, "cloud", m, 0.6, 12, 0);
    ses(w, "entity.bat.takeoff", m, 0.5, 1.4);
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `tekTik`, `acKapa`, `acikOyuncu`, `fx`, `toz`, `nokta`, `halka`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- Mappet'te "zıplama tuşuna basıldı" bilgisi yoktur. Eğilme durumu ise her tick okunabilir; önceki tick'teki değerle karşılaştırınca tuşa **yeni** basıldığı an bulunur.
- `d` nesnesi döngünün belleğidir: kapanışla bir sonraki tura taşınır, her oyuncunun kendi kopyası olur.
- Aç/kapa bilgisi bellekte tutulduğu için sunucu yeniden başlayınca kendiliğinden kapanır; "açık görünen ama çalışmayan" güç kalmaz.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Son zıplamadan sonra süzülme ekle: [süzülme pelerini](suzulme-pelerini.md) ile birleştir.
- Duvara yakınken zıplayınca duvardan ters yöne fırlat (`doluMu` ile dört yana bak).
- Her ek zıplamayı bir önceki kadar güçlü yapma: `AYAR.yukari * Math.pow(0.8, kullanilan)`.

## İlgili sayfalar

- [Aç/kapa döngüsü](../../rehberler/zamanlama/ac-kapa.md)
- [Sağ tıkın üç tetikleyicisi](../../rehberler/esya-tetikleyici/sag-tik.md)
- [Yere çakılma](yere-cakilma.md)
