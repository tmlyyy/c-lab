#include "log_entry.h"
#include <stdlib.h>

struct log_entry	*append_log_entry(struct log_entry *head, int value)
{
	struct log_entry	*entry;
	struct log_entry	*tail;

	entry = malloc(sizeof(*entry));
	if (!entry)
		return (head);
	entry->value = value;
	entry->next = NULL;
	if (!head)
		return (entry);
	tail = head;
	while (tail->next)
		tail = tail->next;
	tail->next = entry;
	return (head);
}
