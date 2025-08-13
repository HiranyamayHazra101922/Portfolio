 const navs = document.querySelectorAll('.nav-list li');
 const cube = document.querySelector('.box');
 const sections = document.querySelectorAll('.section');

 const portfolioList = document.querySelectorAll('.portfolio-list');
 const portfolioBoxs = document.querySelectorAll('portfolio-box');

 const resumeLists = document.querySelectorAll('.resume-list');
 const resumeBoxs = document.querySelectorAll('.resume-box');

 // navbar actions and all section actions along with tab rotation when navbar is clicked
 navs.forEach((nav, idx) => {
     nav.addEventListener('click', () => {
         document.querySelector('.nav-list li.active').classList.remove('active');
         nav.classList.add('active');

         cube.style.transform = `rotateY(${idx * -90}deg)`;

         document.querySelector('.section.active').classList.remove('active');
         sections[idx].classList.add('active');

         const array = Array.from(sections);
         const arrSecs = array.slice(1, -1);

         arrSecs.forEach(arrSecs => {
             if (arrSecs.classList.contains('active')) {
                 sections[4].classList.add('action-contact')
             }
         });
         if (sections[0].classList.contains('active')) {
             sections[4].classList.remove('action-contact')
         }
     });
 });


 // resume section when clicking tab-list
 resumeLists.forEach((list, idx) => {
     list.addEventListener('click', () => {
         document.querySelector('.resume-list.active').classList.remove('active');
         list.classList.add('active');

         document.querySelector('.resume-box.active').classList.remove('active');
         resumeBoxs[idx].classList.add('active');
     });
 });
 portfolio
 portfolioList.forEach((list, idx) => {
     list.addEventListener('click', () => {
         document.querySelector('.portfolio-list.active').classList.remove('active');
         list.classList.add('active');

         document.querySelector('.portfolio-box.active').classList.remove('active');
         portfolioBoxs[idx].classList.add('active');
     });
 });

 // break

 // Portfolio tab switching
 const portfolioTabs = document.querySelectorAll('.portfolio-list');
 const portfolioGrids = document.querySelectorAll('.portfolio-box');

 portfolioTabs.forEach((tab, index) => {
     tab.addEventListener('click', () => {
         // Remove active from all tabs
         portfolioTabs.forEach(t => t.classList.remove('active'));
         // Remove active from all grids
         portfolioGrids.forEach(g => g.classList.remove('active'));

         // Add active to clicked tab & matching grid
         tab.classList.add('active');
         portfolioGrids[index].classList.add('active');
     });
 });


 // visibility for contact section when reloading reloading animation