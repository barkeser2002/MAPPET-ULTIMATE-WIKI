# Örnek: Gece dönüşümü

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](gece-donusumu-2.md) · [sonraki](gece-donusumu-4.md)

```javascript
function insanOl(p, halsiz)
{
    var st = p.getStates(), eski = st.getString("lanet_eski");

    if (!st.has("lanet_eski")) return;

    morphTak(p, eski === "yok" ? "" : eski);

    if (eski === "yok" && p.getMorph()) return;     // dar yerde morph çıkmaz; sonraki turda yeniden denenir

    st.reset("lanet_eski");
    duman(p);

    for (var i = 0; i < AYAR.gucler.length; i++) p.removePotion(mappet.getPotion(AYAR.gucler[i][0]));

    if (halsiz) p.applyPotion(mappet.getPotion("weakness"), AYAR.halsizlik * 20, 1, true);
}

function duman(p)
{
    fx(p.getWorld(), "largesmoke", govde(p), 30, 0.4, 0.05);
    fx(p.getWorld(), "witchMagic", govde(p), 20, 0.5, 0.1);
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `tekTik`, `acKapa`, `acikOyuncu`, `govde`, `fx`, `ses`, `morphMetni`, `morphTak`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- "Şu an kurt mu" sorusunun cevabı ayrı bir bayrak değil, eski morph'un saklı olup olmadığıdır. İki bilgi birbirinden kopamaz: kayıt varsa geri verilecek bir morph vardır.
- Morph'u olmayan oyuncu için `"yok"` yazılır. Böylece geri verilecek bir morph olmadığı açıkça bellidir.
- Etkiler uzun değil kısa verilip tazelenir. Script durursa oyuncu en çok 15 saniye güçlü kalır.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Yalnızca dolunayda çalışsın: `Math.floor(getTime() / 24000) % 8 === 0` dolunay günüdür.
- Gündüz güneşte yanan bir vampir yap: saat gündüzse ve üstünde blok yoksa `setBurning(2)`.
- Kurtken yiyecek yerine vuruşla doy: `AttackEntity` içinde `setHunger` ile artır.
