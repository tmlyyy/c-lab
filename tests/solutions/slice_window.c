#include <stdlib.h>

char	*slice_window(const char *src, int start, int width)
{
	int		index;
	int		length;
	int		offset;
	char	*copy;

	index = 0;
	while (index < start && src[index])
		index++;
	length = 0;
	while (length < width && src[index + length])
		length++;
	copy = malloc(length + 1);
	if (!copy)
		return (NULL);
	offset = 0;
	while (offset < length)
	{
		copy[offset] = src[index + offset];
		offset++;
	}
	copy[length] = '\0';
	return (copy);
}
