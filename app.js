
function renderAttackList(){
  const container = document.getElementById('attackList');

  ATTACK_DATA.forEach(item => {
    const div = document.createElement('div');
    div.className = 'attack-item';

    div.innerHTML = `
      <strong>${item.type}</strong>
      <p>${item.incidents} incidents detected</p>
    `;

    container.appendChild(div);
  });
}
