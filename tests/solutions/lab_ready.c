#include <unistd.h>

int	main(void)
{
	const char	message[] = "Lab bench ready\n";

	write(1, message, sizeof(message) - 1);
	return (0);
}
