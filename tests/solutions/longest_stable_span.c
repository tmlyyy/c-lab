int	longest_stable_span(const int *values, int count, int low, int high)
{
	int	current;
	int	longest;
	int	index;

	current = 0;
	longest = 0;
	index = 0;
	while (index < count)
	{
		if (values[index] >= low && values[index] <= high)
			current++;
		else
			current = 0;
		if (current > longest)
			longest = current;
		index++;
	}
	return (longest);
}
