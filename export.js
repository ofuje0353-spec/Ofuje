window.generateCertificate = function(user,score,total){
  const w=window.open();
  w.document.write(`
    <h1>Certificate of Achievement</h1>
    <p>${user}</p>
    <p>Score: ${score}/${total}</p>
    <p>${new Date().toDateString()}</p>
  `);
  w.print();
};
