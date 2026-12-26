static int	swap_out_of_order(int *left, int *right)
{
	int	saved;

	if (*left * *left <= *right * *right)
		return (0);
	saved = *left;
	*left = *right;
	*right = saved;
	return (1);
}

void	sort_by_magnitude(int *values, int count)
{
	int	changed;
	int	index;

	changed = 1;
	while (changed)
	{
		changed = 0;
		index = 1;
		while (index < count)
		{
			if (swap_out_of_order(&values[index - 1], &values[index]))
				changed = 1;
			index++;
		}
	}
}
