int	distinct_sorted(const int *values, int count)
{
	int	groups;
	int	index;

	groups = 0;
	index = 0;
	while (index < count)
	{
		if (index == 0 || values[index] != values[index - 1])
			groups++;
		index++;
	}
	return (groups);
}
