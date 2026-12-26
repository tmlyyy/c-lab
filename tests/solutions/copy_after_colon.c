#include <stdlib.h>

char	*copy_after_colon(const char *src)
{
	int		length;
	char	*copy;
	int		index;

	while (*src && *src != ':')
		src++;
	if (*src)
		src++;
	length = 0;
	while (src[length])
		length++;
	copy = malloc(length + 1);
	if (!copy)
		return (NULL);
	index = 0;
	while (index <= length)
	{
		copy[index] = src[index];
		index++;
	}
	return (copy);
}
