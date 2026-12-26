#include <stdlib.h>

int	nearest_zero(const int *values, int count)
{
	int	best;
	int	index;

	if (count == 0)
		return (0);
	best = values[0];
	index = 1;
	while (index < count)
	{
		if (abs(values[index]) < abs(best))
			best = values[index];
		index++;
	}
	return (best);
}
