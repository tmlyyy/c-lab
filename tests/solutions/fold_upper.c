void	fold_upper(char *text)
{
	int	index;

	index = 0;
	while (text[index])
	{
		if (text[index] >= 'A' && text[index] <= 'Z')
			text[index] += 'a' - 'A';
		index++;
	}
}
