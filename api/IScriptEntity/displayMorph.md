# IScriptEntity.displayMorph

[← IScriptEntity](index.md) · [← Master](../../wiki.md)

displayMorph(AbstractMorph morph, int expiration, double x, double y, double z)

default void Display a world morph to all players that see this entity (including themselves).

---

displayMorph(AbstractMorph morph, int expiration, double x, double y, double z, boolean rotate)

default void Display a world morph to all players that see this entity (including themselves) with toggleable following rotation.

---

displayMorph(AbstractMorph morph, int expiration, double x, double y, double z, float yaw, float pitch, boolean rotate)

default void Display a world morph to all players that see this entity (including themselves) toggleable following rotation and rotation offsets.

---

displayMorph(AbstractMorph morph, int expiration, double x, double y, double z, float yaw, float pitch, boolean rotate, IScriptPlayer player)

void Display a world morph to given player that sees this entity toggleable following rotation and rotation offsets.
