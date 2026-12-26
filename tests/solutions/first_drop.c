int	first_drop(const int *values, int count)
{
	int	index;

	index = 1;
	while (index < count)
	{
		if (values[index] < values[index - 1])
			return (index);
		index++;
	}
	return (-1);
}
