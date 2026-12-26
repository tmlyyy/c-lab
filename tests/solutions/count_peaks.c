int	count_peaks(const int *values, int count)
{
	int	peaks;
	int	index;

	peaks = 0;
	index = 1;
	while (index + 1 < count)
	{
		if (values[index] > values[index - 1]
			&& values[index] > values[index + 1])
			peaks++;
		index++;
	}
	return (peaks);
}
