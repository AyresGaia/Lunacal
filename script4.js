const tabs = document.querySelectorAll('.a');
const tabContainer = document.querySelector('.m2');

const indicator = document.createElement('div');
indicator.classList.add('indicator');
tabContainer.appendChild(indicator);

function moveIndicator(tab) {
  const tabRect = tab.getBoundingClientRect();
  const containerRect = tabContainer.getBoundingClientRect();

  indicator.style.width = `${tabRect.width}px`;
  indicator.style.left = `${tabRect.left - containerRect.left}px`;
}

moveIndicator(tabs[0]);
tabs[0].classList.add('active-tab');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active-tab'));
    tab.classList.add('active-tab');
    moveIndicator(tab);
  });
});
