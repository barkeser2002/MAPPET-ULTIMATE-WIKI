# phaseherobrinewhitegoku.js — analiz

[← phaseherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_analiz.md) · [sonraki](_analiz-3.md)

## Nasıl çalışır
1. [activate()](activate.md) yalnızca Survival kipinde çalışır. Phase morph'unu giydirir ([buildPhaseMorph()](buildPhaseMorph.md)), state'i yazar ve `java.util.UUID.randomUUID()` ile bir oturum jetonu üretip geçici belleğe koyar.
2. [phaseTick()](phaseTick.md) her tick jetonu karşılaştırır; uymuyorsa kendini bırakır. Eğilmenin yalnızca başladığı anı yakalar: önceki tick'te eğilmiyordu, şimdi eğiliyor.
3. [passThroughWall()](passThroughWall.md) bakış yönünde 0.125 blokluk adımlarla ilerler. Her adımda oyuncunun çarpışma kutusunu o noktaya taşıyıp dünyada bir şeye çarpıp çarpmadığına bakar.
4. İlk çarpışma duvarın başlangıcıdır; sonraki ilk boş nokta çıkıştır ve oyuncu oraya ışınlanır.
5. Düz çıkış yoksa yarım blok sağ ve sol ile bir blok yukarı ve aşağı kaydırılmış noktalar denenir. Hiçbiri olmazsa "yeterli boşluk yok" yazılır.
6. [deactivate()](deactivate.md) normal morph'u geri giydirir, jetonu siler, state'i sıfırlar.

## Minecraft iç adları
Çarpışma denetimi Mappet API'sinde olmadığı için script oyuncunun ve dünyanın Minecraft nesnelerine iner ve karışık (SRG) adları çağırır: `func_174813_aQ` (çarpışma kutusu), `func_72317_d` (kutuyu kaydır), `func_184144_a` (kutuyla çakışan çarpışma kutuları), `func_175706_a` (alan yüklü mü), `func_175723_af` (dünya sınırı). Bu adlar yalnızca 1.12.2'de geçerlidir.
