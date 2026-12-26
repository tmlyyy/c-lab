int	direction_step(int from, int to)
{
	if (from < to)
		return (from + 1);
	if (from > to)
		return (from - 1);
	return (from);
}
