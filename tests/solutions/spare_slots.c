int	spare_slots(int capacity, int occupied)
{
	if (occupied >= capacity)
		return (0);
	return (capacity - occupied);
}
