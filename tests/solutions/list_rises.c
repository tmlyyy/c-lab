#include "log_entry.h"

int	list_rises(const struct log_entry *head)
{
	int	rises;

	rises = 0;
	while (head && head->next)
	{
		if (head->next->value > head->value)
			rises++;
		head = head->next;
	}
	return (rises);
}
