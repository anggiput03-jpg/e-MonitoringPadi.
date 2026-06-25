
const ctx=document.getElementById('chart');
new Chart(ctx,{
type:'line',
data:{
labels:['Sen','Sel','Rab','Kam','Jum','Sab','Min'],
datasets:[{label:'Kelembaban Tanah (%)',data:[65,70,75,80,78,82,79]}]
}
});
