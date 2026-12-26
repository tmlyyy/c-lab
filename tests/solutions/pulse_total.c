int	pulse_total(int rounds)
{
	int	total;
	int	round;

	total = 0;
	round = 1;
	while (round <= rounds)
	{
		total += 2 * round;
		round++;
	}
	return (total);
}
