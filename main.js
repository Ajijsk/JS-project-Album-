
// The querySelectorAll() method returns all elements that matches a CSS selector(s).
// The querySelectorAll() method returns a NodeList.
// A NodeList object is a list (collection) of nodes extracted from a document.
const panels = document.querySelectorAll('.panel');
// console.log(panels[1]);

// we will loop through the Nodelist.
// The forEach() method calls a function for each element in an array/nodelist.
panels.forEach(function(panel){
  // console.log(panel);
  // We will have an event listner to each one of the panels.
  panel.addEventListener('click', function(){
    // console.log('A panel was clicked');
    // remove the other active classes.
    removeActiveClasses();
    // whenever we will click on a panel, we will be adding an active class.
    panel.classList.add('active');
  });
});

function removeActiveClasses(){
  panels.forEach(function(panel){
    panel.classList.remove('active');
  });
}
