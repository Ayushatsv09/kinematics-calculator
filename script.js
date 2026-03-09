// Helper function to get values safely
function getVal(id) {
    const val = document.getElementById(id).value;
    if (val === "") return null; // Check if user left it blank
    return parseFloat(val);
  }
  
  // 1st Equation: v = u + at
  function calculateEq1() {
    const u = getVal("eq1-u");
    const a = getVal("eq1-a");
    const t = getVal("eq1-t");
    const resBox = document.getElementById("res1");
  
    if (u === null || a === null || t === null) {
      resBox.innerHTML = "⚠️ Please fill in all 3 boxes.";
      resBox.className = "result error";
      return;
    }
  
    const v = u + (a * t);
    resBox.innerHTML = `Final Velocity (v) = ${v.toFixed(2)} m/s`;
    resBox.className = "result";
  }
  
  // 2nd Equation: s = ut + 0.5at^2
  function calculateEq2() {
    const u = getVal("eq2-u");
    const t = getVal("eq2-t");
    const a = getVal("eq2-a");
    const resBox = document.getElementById("res2");
  
    if (u === null || t === null || a === null) {
      resBox.innerHTML = "⚠️ Please fill in all 3 boxes.";
      resBox.className = "result error";
      return;
    }
  
    const s = (u * t) + (0.5 * a * Math.pow(t, 2));
    resBox.innerHTML = `Displacement (s) = ${s.toFixed(2)} meters`;
    resBox.className = "result";
  }
  
  // 3rd Equation: v^2 = u^2 + 2as
  function calculateEq3() {
    const u = getVal("eq3-u");
    const a = getVal("eq3-a");
    const s = getVal("eq3-s");
    const resBox = document.getElementById("res3");
  
    if (u === null || a === null || s === null) {
      resBox.innerHTML = "⚠️ Please fill in all 3 boxes.";
      resBox.className = "result error";
      return;
    }
  
    const vSquared = Math.pow(u, 2) + (2 * a * s);
    
    if (vSquared < 0) {
      resBox.innerHTML = "⚠️ Math Error: Negative velocity squared (unrealistic physics values).";
      resBox.className = "result error";
      return;
    }
  
    const v = Math.sqrt(vSquared);
    resBox.innerHTML = `Final Velocity (v) = ${v.toFixed(2)} m/s`;
    resBox.className = "result";
  }