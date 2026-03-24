fetch('https://api.github.com/users/Abhijeetchattopadhyay/repos')
  .then(res => res.json())
  .then(data => {
    if (Array.isArray(data)) {
      console.log(data.map(r => r.name).join('\n'));
    } else {
      console.error('Error fetching repos', data);
    }
  })
  .catch(err => console.error(err));
