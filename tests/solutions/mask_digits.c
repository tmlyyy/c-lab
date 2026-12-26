void	mask_digits(char *text)
{
	int	index;

	index = 0;
	while (text[index])
	{
		if (text[index] >= '0' && text[index] <= '9')
			text[index] = '#';
		index++;
	}
}
