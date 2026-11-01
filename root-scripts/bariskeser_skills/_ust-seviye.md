# bariskeser_skills.js — üst seviye kod

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/23 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  BARIŞ KESER — 20 YETENEK KASTERİ  (Mappet 1.12.2)
// =====================================================================
//  Gojo tarzı tıklanabilir menü, ama tamamen Barış Keser temalı.
//
//  KULLANIM:
//    • EĞİL + SAĞ TIK  -> "BARIŞ KESER" menüsü açılır (20 buton + avatar önizleme)
//    • Menüde bir yeteneğe TIKLA -> o yetenek SEÇİLİR (vurgulanır, menü açık kalır)
//    • DÜZ SAĞ TIK (eğilmeden) -> SEÇİLİ yeteneği kullanır
//
//  Görseller (kullanıcının verdiği NBT'ler):
//    1) Kafa görseli (billboard)  -> mermi / partikül / kabuk görseli
//       {RemoveParentSpace:1b,FacingMode:"lookat_xyz",Pose:{S:[4f,4f,4f]},
//        Billboard:1b,Texture:".../bariskafa.png",Name:"blockbuster.image",ForcedSettings:0b}
//    2) Avatar (blockbuster.eyes/fred) -> Barış Keser'in asıl karakteri
//       Klonlar, koruyucular ve Alan Hakimiyeti'nde GERÇEK avatarı belirir.
//
//  KURULUM (Mappet GUI):
//    • Bu dosyayı  "bariskeser_skills"  adıyla kaydet.
//    • Custom Item oluştur -> "On Right Click" -> Script: bariskeser_skills, Entry: main
//
//  Maliyet: sadece cooldown. cheats / run_command GEREKMEZ (menü Mappet UI).
// =====================================================================

var FACE_URL = "https://share.bariskeser.com/bariskafa.png";

// Avatar (asıl karakter) — kullanıcının verdiği NBT, birebir.
var AVATAR_NBT =
    '{Animation:{Animates:1b},Skin:"https://share.bariskeser.com/e696e267736bd413.png",'
```
