const labels = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"];

const waterQualityData = {
  labels: labels,
  datasets: [
    { label: "pH", data: [7.2,7.1,7.0,6.9,7.0,7.3,7.1], borderColor: "#1e88e5", backgroundColor: "rgba(30,136,229,0.2)", fill: true, tension: 0.3 },
    { label: "Dissolved Oxygen (mg/L)", data: [6.0,5.8,5.6,5.0,4.9,4.8,4.7], borderColor: "#43a047", backgroundColor: "rgba(67,160,71,0.2)", fill: true, tension: 0.3 },
    { label: "Ammonia (mg/L)", data: [0.2,0.22,0.25,0.3,0.4,0.5,0.55], borderColor: "#e53935", backgroundColor: "rgba(229,57,53,0.2)", fill: true, tension: 0.3 }
  ]
};
new Chart(document.getElementById('waterQualityChart'), { type:"line", data: waterQualityData });

const fishCountData = {
  labels: ["Small (<10 cm)", "Medium (10-20 cm)", "Large (>20 cm)"],
  datasets: [{ label:"Number of Fish", data:[30,50,20], backgroundColor:["#42a5f5","#66bb6a","#ef5350"], hoverOffset:30 }]
};
new Chart(document.getElementById('fishCountChart'), { type:"doughnut", data: fishCountData, options:{ responsive:true, plugins:{ legend:{ position:'right' } } } });

const wqiData = {
  labels: labels,
  datasets: [{ label:"Water Quality Index", data:[85,83,80,75,70,65,60], backgroundColor:"#26a69a", borderColor:"#00796b", fill:true, tension:0.4 }]
};
new Chart(document.getElementById('wqiChart'), { type:"line", data: wqiData, options:{ responsive:true, scales:{ y:{ min:0, max:100, ticks:{ stepSize:10 } } } } });

const riskPredictionData = {
  labels: labels,
  datasets: [{ label:"Risk Probability (%)", data:[10,20,35,50,55,70,80], backgroundColor:"#ef5350", borderColor:"#d32f2f", type:"bar", borderWidth:1 }]
};
new Chart(document.getElementById('riskPredictionChart'), { type:"bar", data:riskPredictionData, options:{ responsive:true, scales:{ y:{ beginAtZero:true, max:100 } } } });
