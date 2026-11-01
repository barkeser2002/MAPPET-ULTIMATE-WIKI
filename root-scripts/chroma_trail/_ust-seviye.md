# chroma_trail.js — üst seviye kod

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  CHROMA IZ — ayak alti blok izi (Mappet 1.12.2)
// =====================================================================
//  Sag tik          : Izi ac / kapat
//  Egilerek sag tik : Ayar menusu (blok, meta, kaybolma suresi)
//
//  KURULUM (script adi: chroma_trail):
//    • Scripted item triggerlari, UCUNE de: Script chroma_trail, Entry main
//        - "Player: On air interaction"    (bosluga bakarken sag tik)
//        - "Player: On block interaction"  (bloga bakarken sag tik)
//        - "Player: On entity interaction" (mob/NPC'ye bakarken sag tik)
//    • (Onerilir) Global trigger "Player: logged in" -> chroma_trail / recover
//      Sunucu iz acikken kapanir ya da coker ise kalan bloklar giriste
//      geri konur. Baglamazsan item ilk kullanildiginda konur.
//    • (Survival varsa) Global trigger "Block: broken by a player" ->
//      chroma_trail / blockBreak. Iz bloklarinin kirilip esya olarak
//      toplanmasini engeller.
//
//  KURALLAR:
//    • Havadayken (isOnGround false) blok koymaz; ayak tam blok ustunde
//      degilse (soul sand gibi alcak bloklar) koymaz.
//    • Sadece hitbox'in bastigi tam/kati bloklari degistirir (isOpaque).
//      Slab, merdiven, cam, hali, sivi atlanir.
//    • Tile entity'li bloklar (sandik, firin), ustunde bir sey (cicek,
//      cimen, mesale, ray) olan bloklar ve piston/portal/observer yanindaki
//      bloklar atlanir.
//    • Her blok sure dolunca en eskisinden baslayarak aninda geri gelir.
//      Chunk yuklu degilse once yuklenir, yazilamazsa sonra tekrar denenir.
```
