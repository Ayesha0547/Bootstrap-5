const ctx = document.getElementById('myChart');
if (ctx) {
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Web Projects', 'SaaS Products', 'UI/UX Designs'],
      datasets: [{
        label: 'Completed Projects',
        data: [15, 9, 13],
        backgroundColor: ['#4e8df5', '#76b947', '#ffa726'],
        borderRadius: 5
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'top'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 5
          }
        }
      }
    }
  });
}
