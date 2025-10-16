//link to data
const apiURL = 'https://dan-collins-dev.github.io/dummy-data-fetching-repo/data/users.json';
//links the elements
const userContainer = document.getElementById('userContainer');
const showAllBtn = document.getElementById('allButton');
const showFilteredBtn = document.getElementById('filterButton');
const clearBtn = document.getElementById('clear');

//fetches the data
async function fetchUserData() {
  const response = await fetch(apiURL);
  const data = await response.json();
  return data;
}

function displayUsers(users) {
  userContainer.innerHTML = ''; //this clears the cards - also to use to add html styling to the info
  users.forEach(user => {
    const card = document.createElement('div');
    card.classList.add('user-card');
    card.innerHTML = 
    `
      <h3>${user.firstName} ${user.lastName}</h3>
      <p>Email: ${user.email}</p>
      <p>Company:${user.companyName}</p>
      <p>Years at Company: ${user.yearsEmployed}</p>
    `;
    userContainer.appendChild(card);
  });
}

showAllBtn.addEventListener('click', async () => {
  const users = await fetchUserData();
  displayUsers(users);
});

showFilteredBtn.addEventListener('click', async () => {
  const users = await fetchUserData();
  const filtered = users.filter(user => user.yearsEmployed < 10);
  displayUsers(filtered);
});

clearBtn.addEventListener('click', () => {
  userContainer.innerHTML = ''; 
});
