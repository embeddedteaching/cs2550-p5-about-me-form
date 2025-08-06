/*
  Document changes:
  -New file that contains logic that switches what content is displayed on
  the main page. 
  -Refactored the naming of variables and functions to better fit their function
  -Added logic to switch section to form if clicking on profile button
*/

// Keep track of previous content should be displayed, use button map to know
// what content to display based on button
let prevSectButton;
const butIdToSectId = new Map([
  ["menu-but-home", "sec-home"],
  ["menu-but-doc-pro", "sec-doc-pro"],
  ["menu-but-about-me", "sec-about-me"],
  ["logform-but", "sec-logform"]
]);

function initPageDisplay() {
  let menuButtons = document.querySelectorAll("#menu-sect button");
  let formButton = document.getElementById("logform-but");
  let styleButton = document.getElementById("style-toggle-but");
  let mobileMenuButton = document.getElementById("menu-toggle-mobile-but");
  let mobileMediaView = window.matchMedia("screen and (max-width: 1750px)");

  // Add menu button and form button handlers to switch home page content
  prevSectButton = menuButtons[0];
  for (let menuButton_i = 0; menuButton_i < menuButtons.length; menuButton_i++) {
    menuButtons[menuButton_i].addEventListener("click", sectSwapButHandler);
  }
  formButton.addEventListener("click", sectSwapButHandler);

  // Setup toggle buttons
  styleButton.addEventListener("click", styleButHandler);
  mobileMenuButton.addEventListener("click", mobileMenuPopupHandler);

  // Handle screen changes to ensure menus act as appropriately when switching
  // between screen sizes
  mobileMediaView = addEventListener("change", viewChangeHandler);
}


function sectSwapButHandler(event) {

  let srcButton = event.srcElement;
  let mobileBut = document.getElementById("menu-toggle-mobile-but");
  let isMobile = window.getComputedStyle(mobileBut, null).getPropertyValue("display") != "none";

  if (isMobile) {
    mobileBut.innerText = "O";
    document.getElementById("menu-sect").style["display"] = "none";

    let layout = document.getElementById("layout-page")
    layout.classList.add("layout-main");
    layout.classList.remove("layout-menu");
    let mainSect = document.getElementsByTagName("main");
    mainSect[0].style["display"] = "block";
  }

  // If the button pressed is the same as content present, do nothing
  if (srcButton === prevSectButton) {
    return;
  }

  // Hide previously clicked element
  let sectChange = document.getElementById(butIdToSectId.get(prevSectButton.id));
  sectChange.style.setProperty("display", "none");

  // Show new clicked element
  sectChange = document.getElementById(butIdToSectId.get(srcButton.id));
  sectChange.style.setProperty("display", "block");
  prevSectButton = srcButton;
}

function styleButHandler() {
  // Check to see if the "new" style is already applied within head elements
  let newStyleApplied = false;
  let headElements = document.head.children;

  // If there is a head element that is a link and has href to the new style 
  // then the new style is already applied, remove and mark that it was applied
  for (let headElement_i = 0; headElement_i < headElements.length; headElement_i++) {
    if (((headElements[headElement_i].tagName == "LINK")) && (headElements[headElement_i].href.includes("/css/newlook.css"))) {
      headElements[headElement_i].parentElement.removeChild(headElements[headElement_i]);
      newStyleApplied = true;
      break;
    }
  }

  // The new style wasn't found in the head and needs to be applied; create 
  // link element to display new style
  if (!newStyleApplied) {
    let newStyleLink = document.createElement("link");
    newStyleLink.type = "text/css";
    newStyleLink.rel = "stylesheet";
    newStyleLink.href = "./css/newlook.css"
    document.head.appendChild(newStyleLink);
  }
}

function mobileMenuPopupHandler() {
  let but = document.getElementById("menu-toggle-mobile-but");
  let layout = document.getElementById("layout-page");
  let mainSect = document.getElementsByTagName("main");
  let mobileMenu = document.getElementById("menu-sect");
  
  if (but.innerText == "O") {
    but.innerText = "X";
    mainSect[0].style.setProperty("display", "none");
    layout.classList.add("layout-menu");
    layout.classList.remove("layout-main");
    mobileMenu.style.setProperty("display", "block");
  }
  else {
    but.innerText = "O";
    layout.classList.add("layout-main");
    layout.classList.remove("layout-menu");
    mobileMenu.style.setProperty("display", "none");
    mainSect[0].style.setProperty("display", "block");
  }

}

function viewChangeHandler(isMobile) {
  let menu = document.getElementById("menu-sect");
  let layout = document.getElementById("layout-page");

  if (isMobile.matches) {
    menu.style["display"] = "none";
  }
  else {
    menu.style["display"] = "block";

    if (layout.classList.contains("layout-menu")) {
      document.getElementById("menu-toggle-mobile-but").innerText = "O";
      layout.classList.remove("layout-menu");
      layout.classList.add("layout-main");
      document.getElementsByTagName("main")[0].style.display = "block";
    }
  }

}
