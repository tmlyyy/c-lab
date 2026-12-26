#include "log_entry.h"

int	list_first_negative(const struct log_entry *head)
{
	int	index;

	index = 0;
	while (head)
	{
		if (head->value < 0)
			return (index);
		head = head->next;
		index++;
	}
	return (-1);
}
