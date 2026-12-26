int	shared_start(const char *left, const char *right)
{
	int	index;

	index = 0;
	while (left[index] && left[index] == right[index])
		index++;
	return (index);
}
