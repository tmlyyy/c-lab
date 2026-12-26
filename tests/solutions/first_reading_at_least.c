int	first_reading_at_least(const int *values, int count, int threshold)
{
	int	start;
	int	end;
	int	middle;

	start = 0;
	end = count;
	while (start < end)
	{
		middle = start + (end - start) / 2;
		if (values[middle] < threshold)
			start = middle + 1;
		else
			end = middle;
	}
	if (start == count)
		return (-1);
	return (start);
}
