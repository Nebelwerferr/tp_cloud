document.getElementById('fetchButton').addEventListener('click', () => {
  const pre = document.getElementById('response');
  pre.textContent = 'Chargement...';
  

  const apiUrl = '/api/hello'; 
  
  fetch(apiUrl)
   .then(response => {
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      return response.json();
    })
   .then(data => {
      pre.textContent = JSON.stringify(data, null, 2);
    })
   .catch(error => {
      pre.textContent = `Erreur : ${error.message}\n\nOuvrez la console (F12) pour voir l'erreur CORS probable.`;
      console.error('Erreur lors du fetch:', error);
    });
});