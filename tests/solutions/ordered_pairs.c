void	ordered_pairs(int *values, int count)
{
	int	saved;
	int	index;

	index = 0;
	while (index + 1 < count)
	{
		if (values[index] > values[index + 1])
		{
			saved = values[index];
			values[index] = values[index + 1];
			values[index + 1] = saved;
		}
		index += 2;
	}
}
