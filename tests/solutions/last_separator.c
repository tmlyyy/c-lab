int	last_separator(const char *text)
{
	int	last;
	int	index;

	last = -1;
	index = 0;
	while (text[index])
	{
		if (text[index] == '/')
			last = index;
		index++;
	}
	return (last);
}
