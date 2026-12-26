int	decimal_prefix(const char *text)
{
	int	value;
	int	index;

	value = 0;
	index = 0;
	while (text[index] >= '0' && text[index] <= '9')
	{
		value = value * 10 + text[index] - '0';
		index++;
	}
	return (value);
}
