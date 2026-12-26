int	sample_label(char mark)
{
	if (mark >= 'A' && mark <= 'F')
		return (2);
	if (mark >= '0' && mark <= '9')
		return (1);
	return (0);
}
