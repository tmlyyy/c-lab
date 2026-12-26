#include <unistd.h>

int	main(int ac, char **av)
{
	int	index;

	index = 0;
	while (ac == 2 && av[1][index])
	{
		if (index % 2 == 0)
			write(1, &av[1][index], 1);
		index++;
	}
	write(1, "\n", 1);
	return (0);
}
