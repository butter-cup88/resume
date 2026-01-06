var i = 0;
var txt = 'Digital Forensic Professional seeking a senior role in digital forensics, leveraging 8 years of experience in examining digital media in a forensically sound manner to identify, preserve, recover, analyze, and present accurate data insights.';
var speed = 50;

function typeWriter() {
  if (i < txt.length) {
    document.getElementById("typew").innerHTML += txt.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}