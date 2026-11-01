# IScriptEntity.print

[← IScriptEntity](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](print.md) · [sonraki](print-3.md)

Â§7cubic_inoutÂ§r
Â§7exp_inÂ§r
Â§7exp_outÂ§r
Â§7exp_inoutÂ§r
Â§7back_inÂ§r
Â§7back_outÂ§r
Â§7back_inoutÂ§r
Â§7elastic_inÂ§r
Â§7elastic_outÂ§r
Â§7elastic_inoutÂ§r
Â§7bounce_inÂ§r
Â§7bounce_outÂ§r
Â§7bounce_inoutÂ§r
Â§7sine_inÂ§r
Â§7sine_outÂ§r
Â§7sine_inoutÂ§r
Â§7quart_inÂ§r
Â§7quart_outÂ§r
Â§7quart_inoutÂ§r
Â§7quint_inÂ§r
Â§7quint_outÂ§r

 var s = c.getSubject();
 var pos = s.getPosition();
 s.moveTo("quad_out", 30, pos.x, pos.y+2, pos.z, false);


Parameters:
interpolation - The interpolation type used for the movement.
durationTicks - The duration of the movement in ticks.
x - The target x-coordinate for the entity.
y - The target y-coordinate for the entity.
z - The target z-coordinate for the entity.

observe

void observe(IScriptEntity entity)

Makes the entity observe the given entity.

 c.getSubject().observe(null); //to stop observing


Parameters:
entity - The entity to observe

addEntityPatrol

void addEntityPatrol(double x,
 double y,
 double z,
 double speed,
 boolean shouldCirculate,
 java.lang.String executeCommandOnArrival)

Adds a patrol point to the entity

 var s = c.getSubject();
 s.addEntityPatrol(440, 117, 640, 1, true, "particle heart ~ ~1 ~ 0.2 0.2 0.2 1")
 s.addEntityPatrol(444, 117, 640, 1, true, "particle angryVillager ~ ~1 ~ 0.2 0.2 0.2 1")


Parameters:
x - x coordinate
y - y coordinate
z - z coordinate
speed - speed of the entity
shouldCirculate - should the entity patrol the points in a loop
executeCommandOnArrival - command to execute when the entity arrives at the point

clearEntityPatrols

void clearEntityPatrols()

