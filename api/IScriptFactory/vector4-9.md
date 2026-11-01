# IScriptFactory.vector4

[← IScriptFactory](index.md) · [← Master](../../wiki.md)

Parça 9/11 · [önceki](vector4-8.md) · [sonraki](vector4-10.md)

 var s = c.getSubject();
 var minecraftPlayer = s.minecraftPlayer;
 var mappetPlayer = mappet.getMappetEntity(minecraftPlayer);
 c.send(mappetPlayer.name);



 }


vector

default ScriptVector vector(double x,
 double y,
 double z)

Create a ScriptVector.

vector2

default Vector2d vector2()

Create an empty (0, 0) 2D vector.

vector2

default Vector2d vector2(double x,
 double y)

Create a 2D vector.

 var a = mappet.vector2(1, 0);
 var b = mappet.vector2(-1, 1);

 a.normalize();
 b.normalize();

 c.send("Dot product of a and b is: " + a.dot(b));


vector2

default Vector2d vector2(Vector2d v)

Copy a 2D vector.

 var a = mappet.vector2(25, 17);
 var b = mappet.vector2(a);

 b.x += 40;
 b.y -= 5;

 var d = mappet.vector2(b);

 d.sub(a);

 c.send("Distance between a and b is: " + d.length());


vector3

default Vector3d vector3()

Create an empty (0, 0, 0) 3D vector.

vector3

default Vector3d vector3(double x,
 double y,
 double z)

Create a 3D vector.

 var look = c.getSubject().getLook();
 var a = mappet.vector3(look.x, look.y, look.z);
 var b = mappet.vector3(0, 0, 1);

 a.normalize();
 b.normalize();

 c.send("Dot product of entity's look vector and positive Z is: " + a.dot(b));


vector3

default Vector3d vector3(Vector3d v)

Copy a 3D vector.

 var pos = c.getSubject().getPosition();
 var a = mappet.vector3(pos.x, pos.y, pos.z);
 var b = mappet.vector3(10, 4, 50);

 var d = mappet.vector3(b);

 d.sub(a);

 c.send("Distance between you and point (10, 4, 50) is: " + d.length());





vector4

default Vector4d vector4()

Create a 4D vector.

vector4

default Vector4d vector4(double x,
 double y,
 double z,
 double w)

Create a 4D vector.

vector4

