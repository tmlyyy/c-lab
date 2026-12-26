void	running_totals(int *values, int count)
{
	int	sum;
	int	index;

	sum = 0;
	index = 0;
	while (index < count)
	{
		sum += values[index];
		values[index] = sum;
		index++;
	}
}
