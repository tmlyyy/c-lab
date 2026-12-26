void	limit_reading(int *reading, int low, int high)
{
	if (!reading)
		return ;
	if (*reading < low)
		*reading = low;
	else if (*reading > high)
		*reading = high;
}
