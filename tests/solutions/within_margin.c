int	within_margin(int reading, int target, int margin)
{
	return (reading >= target - margin && reading <= target + margin);
}
