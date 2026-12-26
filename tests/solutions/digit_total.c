int	digit_total(const char *text)
{
	int	total;
	int	index;

	total = 0;
	index = 0;
	while (text[index])
	{
		if (text[index] >= '0' && text[index] <= '9')
			total += text[index] - '0';
		index++;
	}
	return (total);
}
