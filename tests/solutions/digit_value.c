int	digit_value(char mark)
{
	if (mark < '0' || mark > '9')
		return (-1);
	return (mark - '0');
}
