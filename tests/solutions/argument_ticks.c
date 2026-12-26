#include <unistd.h>

int	main(int ac, char **av)
{
	int	index;

	index = 1;
	(void)av;
	while (index < ac)
	{
		write(1, "+", 1);
		index++;
	}
	write(1, "\n", 1);
	return (0);
}
