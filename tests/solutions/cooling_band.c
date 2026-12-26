int	cooling_band(int value, int low, int high)
{
	if (value < low)
		return (-1);
	if (value > high)
		return (1);
	return (0);
}
