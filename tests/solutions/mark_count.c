int	mark_count(const char *text, char mark)
{
	int	count;
	int	index;

	count = 0;
	index = 0;
	while (text[index])
	{
		if (text[index] == mark)
			count++;
		index++;
	}
	return (count);
}
