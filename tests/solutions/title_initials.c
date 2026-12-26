void	title_initials(char *text)
{
	int	index;

	index = 0;
	while (text[index])
	{
		if ((index == 0 || text[index - 1] == ' ') && text[index] >= 'a'
			&& text[index] <= 'z')
			text[index] -= 'a' - 'A';
		index++;
	}
}
