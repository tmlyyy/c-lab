void	split_minutes(int total, int *hours, int *minutes)
{
	*hours = total / 60;
	*minutes = total % 60;
}
