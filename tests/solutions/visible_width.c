int	visible_width(const char *text)
{
	int	index;

	index = 0;
	while (text[index])
	{
		if (text[index] == '\n')
			break ;
		index++;
	}
	return (index);
}
