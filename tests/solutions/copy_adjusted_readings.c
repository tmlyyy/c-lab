#include <stdlib.h>

int	*copy_adjusted_readings(const int *values, int count, int offset)
{
	int	*copy;
	int	index;

	index = 0;
	if (count == 0)
		return (NULL);
	copy = malloc(count * sizeof(*copy));
	if (!copy)
		return (NULL);
	while (index < count)
	{
		copy[index] = values[index] + offset;
		index++;
	}
	return (copy);
}
