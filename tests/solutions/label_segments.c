int	label_segments(const char *label)
{
	int	count;
	int	index;

	count = 0;
	index = 0;
	while (label[index] != '\0')
	{
		if (label[index] != '-' && (index == 0 || label[index - 1] == '-'))
			count++;
		index++;
	}
	return (count);
}
