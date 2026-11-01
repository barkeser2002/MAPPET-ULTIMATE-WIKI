function main(c)
{
    var s = c.getSubject().getStates();

    s.setString("power", "0");
    s.setString("power_max", "10");
    s.setString("kutu_aktif", "0");
    s.setString("kutu_x", "-1");
    s.setString("kutu_y", "-1");
    s.setString("kutu_sure", "0");
}