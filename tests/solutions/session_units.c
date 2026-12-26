int	session_units(int stations, int per_station, int setup)
{
	return (stations * per_station + setup);
}
