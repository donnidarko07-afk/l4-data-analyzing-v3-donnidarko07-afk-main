export default (content) => {
  let users = typeof content === 'string' ? JSON.parse(content) : content;
  
  if (users && !Array.isArray(users)) {
    users = users.users || users.content || Object.values(users).find(Array.isArray) || [];
  }

  const allNames = users.map(user => user.name).join(', ');
  console.log(`Пользователи: ${allNames}`);

  const users18 = users
    .filter(user => user.age === 18)
    .map(user => user.name)
    .join(', ');
  console.log(`Пользователи 18 лет: ${users18}`);

  const getSubCount = (u) => u.subscribers ?? u.followers ?? u.friends ?? 0;

  const subscribersInfo = [...users]
    .sort((a, b) => getSubCount(a) - getSubCount(b))
    .map(user => `${user.name}: ${getSubCount(user)}`)
    .join(', ');
  console.log(`Подписчики и имя пользователя: ${subscribersInfo}`);

  const matchedEmails = users
    .filter(user => user.email && user.name && user.email.toLowerCase().includes(user.name.toLowerCase()))
    .map(user => `{ id: ${user.id}, email: ${user.name} }`)
    .join(', ');
  console.log(`Почта: ${matchedEmails}`);

  const parisMovies = users
    .filter(user => user.city === 'Paris')
    .flatMap(user => user.movies || []);
  const uniqueParisMovies = [...new Set(parisMovies)].sort().join(', ');
  console.log(`Уникальные названия фильмов: ${uniqueParisMovies}`);
};