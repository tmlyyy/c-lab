void	reverse_prefix(char *text, int limit)
{
	int		left;
	int		right;
	char	saved;

	left = 0;
	right = 0;
	while (right < limit && text[right])
		right++;
	right--;
	while (left < right)
	{
		saved = text[left];
		text[left] = text[right];
		text[right] = saved;
		left++;
		right--;
	}
}
