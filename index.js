const resumeBtn = document.querySelector('#downloadResume');

resumeBtn.addEventListener("click",function(){
  const link = document.createElement("a")
  link.href = "resume.pdf"
  link.download= "Disha_Kalgutkar_Resume.pdf";
  link.click();
})