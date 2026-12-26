int	word_starts(const char *text)
{
	int	count;
	int	index;

	count = 0;
	index = 0;
	while (text[index])
	{
		if (text[index] != ' ' && (index == 0 || text[index - 1] == ' '))
			count++;
		index++;
	}
	return (count);
}
