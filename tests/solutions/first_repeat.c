int	first_repeat(const char *text)
{
	int	index;

	index = 0;
	while (text[index])
	{
		if (index > 0 && text[index] == text[index - 1])
			return (index);
		index++;
	}
	return (-1);
}
