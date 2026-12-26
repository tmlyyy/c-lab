int	middle_of_three(int a, int b, int c)
{
	if ((b <= a && a <= c) || (c <= a && a <= b))
		return (a);
	if ((a <= b && b <= c) || (c <= b && b <= a))
		return (b);
	return (c);
}
