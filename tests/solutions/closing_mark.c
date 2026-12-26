int	closing_mark(char mark)
{
	if (mark == '(')
		return (')');
	if (mark == '[')
		return (']');
	if (mark == '{')
		return ('}');
	return (0);
}
