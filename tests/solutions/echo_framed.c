#include <unistd.h>

int	main(int ac, char **av)
{
	int	index;

	index = 0;
	write(1, "[", 1);
	while (ac > 1 && av[1][index])
	{
		write(1, &av[1][index], 1);
		index++;
	}
	write(1, "]\n", 2);
	return (0);
}
