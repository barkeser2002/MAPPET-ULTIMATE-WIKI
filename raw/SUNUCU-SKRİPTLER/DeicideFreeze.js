function main(c)
{
    var s = c.getSubject();
    var sp = s.getPosition();
    s.lockPosition(sp.x, sp.y, sp.z)
}