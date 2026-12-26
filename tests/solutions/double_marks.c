#include <stdlib.h>

static int	expanded_length(const char *src)
{
	int	length;

	length = 0;
	while (*src)
	{
		length++;
		if (*src == '/')
			length++;
		src++;
	}
	return (length);
}

char	*double_marks(const char *src)
{
	char	*copy;
	int		index;
	int		next;

	copy = malloc(expanded_length(src) + 1);
	if (!copy)
		return (NULL);
	index = 0;
	next = 0;
	while (src[index])
	{
		copy[next] = src[index];
		next++;
		if (src[index] == '/')
		{
			copy[next] = '/';
			next++;
		}
		index++;
	}
	copy[next] = '\0';
	return (copy);
}
