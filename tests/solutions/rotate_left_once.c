void	rotate_left_once(int *values, int count)
{
	int	first;
	int	index;

	if (count == 0)
		return ;
	first = values[0];
	index = 1;
	while (index < count)
	{
		values[index - 1] = values[index];
		index++;
	}
	values[count - 1] = first;
}
