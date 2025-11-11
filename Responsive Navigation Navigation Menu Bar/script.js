const body = document.querySelector("body"),
      nav = document.querySelector("nav"),
      modeToggle = document.querySelector(".dark-light"),
  searchToggle = document.querySelector(".searchToggle"),
      sidebarOpen = document.querySelector(".sidebarOpen"),
      siderbarClose = document.querySelector(".siderbarClose");

// search input and nav links for simple client-side search
const searchInput = document.querySelector('.search-field input');
const navLinks = document.querySelectorAll('.nav-links li');

      let getMode = localStorage.getItem("mode");
          if(getMode && getMode === "dark-mode"){
            body.classList.add("dark");
          }

// js code to toggle dark and light mode
      modeToggle.addEventListener("click" , () =>{
        modeToggle.classList.toggle("active");
        body.classList.toggle("dark");

        // js code to keep user selected mode even page refresh or file reopen
        if(!body.classList.contains("dark")){
            localStorage.setItem("mode" , "light-mode");
        }else{
            localStorage.setItem("mode" , "dark-mode");
        }
      });

// js code to toggle search box
searchToggle.addEventListener("click" , () =>{
  searchToggle.classList.toggle("active");

  // when opening, focus the input after the open animation
  if(searchToggle.classList.contains('active')){
    // small delay to allow CSS animation to position the field
    setTimeout(() => {
      if(searchInput) searchInput.focus();
    }, 150);
  }else{
    // when closing, clear input and reset link visibility
    if(searchInput) searchInput.value = '';
    navLinks.forEach(li => li.style.display = '');
  }
});

// live filter nav links based on search input
if(searchInput){
  searchInput.addEventListener('input', (e) =>{
    const q = e.target.value.trim().toLowerCase();
    if(!q){
      navLinks.forEach(li => li.style.display = '');
      return;
    }

    navLinks.forEach(li => {
      const txt = li.textContent.trim().toLowerCase();
      li.style.display = txt.includes(q) ? '' : 'none';
    });
  });
}
 
      
//   js code to toggle sidebar
sidebarOpen.addEventListener("click" , () =>{
    nav.classList.add("active");
});

body.addEventListener("click" , e =>{
    let clickedElm = e.target;

    if(!clickedElm.classList.contains("sidebarOpen") && !clickedElm.classList.contains("menu")){
        nav.classList.remove("active");
    }
});


