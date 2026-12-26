void	copy_initial_word(char *dest, const char *src)
{
	int	index;

	index = 0;
	while (src[index] && src[index] != ' ')
	{
		dest[index] = src[index];
		index++;
	}
	dest[index] = 0;
}
